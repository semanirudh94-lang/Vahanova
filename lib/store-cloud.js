import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  onSnapshot,
  query,
  runTransaction,
  setDoc,
  writeBatch,
  where,
} from "firebase/firestore";
import { firestore, signedInUser } from "./firebase";
import { signOutAuth } from "./auth";
import { isPoint, jobPoint, providerPoint } from "./geo";
import { roadRoute } from "./route";
import { averagesByProvider, matchOffers } from "./providers";

const nowISO = () => new Date().toISOString();
const shortId = (p) => `${p}${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
// Coordinates are stored as plain [lat, lng] numbers, or null when nobody shared a pin.
const pointOf = (p) => (isPoint(p) ? [Number(p[0]), Number(p[1])] : null);

const col = (fs, name) => collection(fs, name);
const ref = (fs, name, id) => doc(fs, name, id);

async function list(fs, name) {
  const snap = await getDocs(col(fs, name));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function find(fs, name, field, value) {
  const snap = await getDocs(query(col(fs, name), where(field, "==", value)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function currentUser() {
  const fu = await signedInUser();
  if (!fu) return null;
  const snap = await getDoc(ref(await firestore(), "users", fu.uid));
  if (snap.exists()) return { id: snap.id, ...snap.data() };
  // Authenticated in Firebase but the profile doc never landed (a sign-in that
  // finished in another window) — treat it as an account that still needs a name.
  return {
    id: fu.uid,
    name: fu.displayName || "",
    email: (fu.email || "").toLowerCase(),
    phone: "",
    role: "customer",
    area: "",
    jobs: 0,
    createdAt: nowISO(),
  };
}

export async function login({ name, email, phone, role }) {
  const fs = await firestore();
  const fu = await signedInUser();
  if (!fu) throw new Error("Please sign in with Google or your email and password first.");
  const id = fu.uid;
  const existing = (await getDoc(ref(fs, "users", id))).data() || {};
  const user = {
    id,
    name: name || existing.name || fu.displayName || "",
    email: (fu.email || email || existing.email || "").toLowerCase(),
    phone: phone || existing.phone || "",
    // Provider sign-up creates an application only. The operator alone can
    // change role to mechanic after checking the applicant.
    role: existing.role || "customer",
    ...(existing.providerStatus ? { providerStatus: existing.providerStatus } : {}),
    ...(existing.providerRequestedAt ? { providerRequestedAt: existing.providerRequestedAt } : {}),
    ...(role === "mechanic" && existing.role !== "mechanic" ? {
      providerStatus: "pending",
      providerRequestedAt: existing.providerRequestedAt || nowISO(),
    } : {}),
    area: existing.area || "",
    jobs: existing.jobs || 0,
    createdAt: existing.createdAt || nowISO(),
  };
  await setDoc(ref(fs, "users", id), user, { merge: true });
  return user;
}

export async function logout() {
  await signOutAuth();
}

export async function updateProfile({ name, phone }) {
  const fu = await signedInUser();
  if (!fu) return null;
  const fs = await firestore();
  await setDoc(ref(fs, "users", fu.uid), { name: (name || "").trim(), phone: (phone || "").trim() }, { merge: true });
  const snap = await getDoc(ref(fs, "users", fu.uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function mechanics() {
  const fs = await firestore();
  const [profiles, records] = await Promise.all([list(fs, "publicProviders"), list(fs, "records")]);
  const completedByMechanic = records.reduce((counts, record) => {
    if (record.mechanicId) counts[record.mechanicId] = (counts[record.mechanicId] || 0) + 1;
    return counts;
  }, {});
  return profiles
    .filter((p) => p.active !== false)
    .map((p) => ({ id: p.id, role: "mechanic", ...p, jobs: completedByMechanic[p.id] || 0 }))
    .sort((a, b) => (b.jobs || 0) - (a.jobs || 0));
}

export async function providerApplications() {
  const fu = await signedInUser();
  if ((fu?.email || "").toLowerCase() !== "semanirudh94@gmail.com") {
    throw new Error("Only the VAHANOVA operator can review provider applications.");
  }
  return (await list(await firestore(), "users"))
    .filter((user) => user.providerStatus === "pending" && user.role !== "mechanic")
    .sort((a, b) => (b.providerRequestedAt || "").localeCompare(a.providerRequestedAt || ""));
}

export async function reviewProviderApplication(userId, approved) {
  const fu = await signedInUser();
  if ((fu?.email || "").toLowerCase() !== "semanirudh94@gmail.com") {
    throw new Error("Only the VAHANOVA operator can review provider applications.");
  }
  const fs = await firestore();
  const userRef = ref(fs, "users", userId);
  const snap = await getDoc(userRef);
  if (!snap.exists()) throw new Error("This applicant account no longer exists.");
  const applicant = snap.data();
  if (applicant.role === "mechanic") return applicant;
  await setDoc(userRef, {
    role: approved ? "mechanic" : "customer",
    providerStatus: approved ? "approved" : "rejected",
    providerReviewedAt: nowISO(),
  }, { merge: true });
  const updated = await getDoc(userRef);
  return { id: updated.id, ...updated.data() };
}

export async function providerProfile(ownerId) {
  const fs = await firestore();
  const fu = await signedInUser();
  const id = ownerId || fu?.uid;
  if (!id) return null;
  const publicSnap = await getDoc(ref(fs, "publicProviders", id));
  let publicProfile = publicSnap.exists() ? publicSnap.data() : null;

  // Existing providers can still load their own legacy profile once and republish it.
  if (!publicProfile && fu?.uid === id) {
    const legacy = await getDoc(ref(fs, "providers", id));
    if (legacy.exists()) publicProfile = legacy.data();
  }
  if (!publicProfile) return null;

  const profile = { ownerId: id, ...publicProfile };
  const canReadPrivate = fu?.uid === id || (fu?.email || "").toLowerCase() === "semanirudh94@gmail.com";
  if (!canReadPrivate) return profile;

  const privateSnap = await getDoc(ref(fs, "providerPrivate", id));
  const privateData = privateSnap.exists() ? privateSnap.data() : {};
  return { ...profile, ...privateData };
}

export async function saveProviderProfile(input) {
  const u = await currentUser();
  if (!u) return null;
  const fs = await firestore();
  const profile = {
    name: input.name || u.name,
    area: input.area || "",
    vehicleTypes: input.vehicleTypes || [],
    services: (input.services || []).filter((s) => s.key && Number(s.price) > 0).map((s) => ({ key: s.key, price: Number(s.price), mode: s.mode })),
    active: input.active !== false,
    updatedAt: nowISO(),
  };
  const privateProfile = {
    phone: (input.phone || u.phone || "").trim(),
    coord: pointOf(input.coord),
    upi: (input.upi || "").trim(),
    updatedAt: profile.updatedAt,
  };
  const batch = writeBatch(fs);
  batch.set(ref(fs, "publicProviders", u.id), profile, { merge: true });
  batch.set(ref(fs, "providerPrivate", u.id), privateProfile, { merge: true });
  // Keep rate-card publishing independent from optional user-profile fields.
  // Older provider accounts may not have every field required by the users rule.
  await batch.commit();
  return { ownerId: u.id, ...profile, ...privateProfile };
}

export async function providerOffers(opts = {}) {
  const fs = await firestore();
  const ratings = Object.fromEntries(averagesByProvider(await list(fs, "publicRatings")));
  const profiles = (await list(fs, "publicProviders")).filter((p) => p.active !== false).map((p) => ({
    ...p,
    ownerId: p.id,
    jobs: p.jobs || 0,
    rating: ratings[p.id] || { avg: 0, count: 0 },
  }));
  return matchOffers(profiles, opts);
}

// One rating per completed job: the document id is the booking id, so a second
// submission for the same job replaces nothing silently — it is rejected by rules.
export async function rateBooking({ bookingId, stars, comment }) {
  const u = await currentUser();
  if (!u) return null;
  const fs = await firestore();
  const b = await bookingById(bookingId);
  if (!b || b.customerId !== u.id || b.status !== "completed") return null;
  const rating = {
    bookingId,
    bookingCode: b.code,
    providerId: b.mechanicId || null,
    providerName: b.mechanicName || "Service partner",
    customerId: u.id,
    customerName: u.name || "",
    vehicleId: b.vehicleId || null,
    vehicleNumber: b.vehicleNumber || "",
    service: b.service || b.problem || "Service",
    stars: Math.min(5, Math.max(1, Number(stars) || 0)),
    comment: (comment || "").trim().slice(0, 200),
    createdAt: nowISO(),
  };
  const publicRating = {
    bookingId,
    providerId: rating.providerId,
    providerName: rating.providerName,
    service: rating.service,
    stars: rating.stars,
    comment: rating.comment,
    createdAt: rating.createdAt,
  };
  const batch = writeBatch(fs);
  batch.set(ref(fs, "ratings", bookingId), rating);
  batch.set(ref(fs, "publicRatings", bookingId), publicRating);
  await batch.commit();
  return rating;
}

export async function ratingsForCustomer(customerId) {
  return find(await firestore(), "ratings", "customerId", customerId);
}

export async function ratingsForProvider(providerId) {
  return find(await firestore(), "publicRatings", "providerId", providerId);
}

export async function migrateLegacyPublicRatings() {
  const fu = await signedInUser();
  if ((fu?.email || "").toLowerCase() !== "semanirudh94@gmail.com") {
    throw new Error("Only the VAHANOVA operator can migrate legacy reviews.");
  }
  const fs = await firestore();
  const [legacy, bookings] = await Promise.all([list(fs, "ratings"), list(fs, "bookings")]);
  const bookingById = new Map(bookings.map((booking) => [booking.id, booking]));
  const eligible = legacy.map((rating) => {
    const bookingId = rating.bookingId || rating.id;
    const booking = bookingById.get(bookingId);
    const stars = Number(rating.stars);
    if (!booking || booking.status !== "completed" || booking.mechanicId !== rating.providerId
      || !Number.isFinite(stars) || stars < 1 || stars > 5) return null;
    return {
      id: bookingId,
      data: {
        bookingId,
        providerId: rating.providerId,
        providerName: String(rating.providerName || booking.mechanicName || "Service partner").slice(0, 100),
        service: String(rating.service || booking.service || "Service").slice(0, 100),
        stars,
        comment: String(rating.comment || "").trim().slice(0, 200),
        createdAt: rating.createdAt || nowISO(),
      },
    };
  }).filter(Boolean);
  for (let i = 0; i < eligible.length; i += 400) {
    const batch = writeBatch(fs);
    for (const item of eligible.slice(i, i + 400)) {
      batch.set(ref(fs, "publicRatings", item.id), item.data, { merge: true });
    }
    await batch.commit();
  }
  return eligible.length;
}

export async function userById(id) {
  if (!id) return null;
  const snap = await getDoc(ref(await firestore(), "users", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function myVehicles() {
  const u = await currentUser();
  return u ? await find(await firestore(), "vehicles", "ownerId", u.id) : [];
}

export async function vehicleById(id) {
  if (!id) return null;
  const snap = await getDoc(ref(await firestore(), "vehicles", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function addVehicle({ number, brand, model, year, type }) {
  const u = await currentUser();
  if (!u) return null;
  const fs = await firestore();
  const v = {
    ownerId: u.id,
    number: number.toUpperCase().replace(/\s/g, ""),
    brand,
    model,
    year,
    type: type || "",
    createdAt: nowISO(),
  };
  const added = await addDoc(col(fs, "vehicles"), v);
  return { id: added.id, ...v };
}

async function nextCode(fs) {
  const counter = ref(fs, "meta", "seq");
  return runTransaction(fs, async (tx) => {
    const snap = await tx.get(counter);
    const n = (snap.exists() ? snap.data().n : 1000) + 1;
    tx.set(counter, { n }, { merge: true });
    return `VP${n}`;
  });
}

export async function createBooking(input) {
  const u = await currentUser();
  if (!u) return null;
  const fs = await firestore();
  const selectedMechanic = input.mechanicId ? await providerProfile(input.mechanicId) : null;
  if (input.mechanicId && !selectedMechanic) {
    throw new Error("That service provider is no longer available. Please choose another provider.");
  }
  const code = await nextCode(fs);
  const b = {
    code,
    customerId: u.id,
    customerName: input.customerName || u.name,
    customerPhone: input.customerPhone || u.phone || "",
    vehicleId: input.vehicleId || null,
    vehicleNumber: input.vehicleNumber || "",
    vehicleType: input.vehicleType || "",
    kind: input.kind,
    service: input.service || "",
    serviceKey: input.serviceKey || "",
    problem: input.problem || "",
    address: input.address || "",
    // null means the customer shared no GPS fix — screens must say that, not guess a street.
    coord: pointOf(input.coord),
    locAccuracy: input.accuracy ?? null,
    date: input.date || nowISO().slice(0, 10),
    slot: input.slot || "",
    amount: input.amount || 0,
    status: input.mechanicId ? "assigned" : "pending",
    mechanicId: input.mechanicId || null,
    ...(selectedMechanic ? {
      mechanicName: selectedMechanic.name || "",
      mechanicArea: selectedMechanic.area || "",
      mechanicJobs: selectedMechanic.jobs || 0,
    } : {}),
    etaMin: input.etaMin ?? null,
    createdAt: nowISO(),
    history: [{ s: "placed", t: nowISO() }],
  };
  const bookingRef = doc(col(fs, "bookings"));
  const id = bookingRef.id;
  if (b.status === "pending") {
    const publicRequest = {
      bookingId: id,
      code: b.code,
      service: b.service || b.problem || "Emergency assistance",
      kind: b.kind || "",
      date: b.date,
      slot: b.slot || "",
      createdAt: b.createdAt,
      status: "pending",
    };
    const batch = writeBatch(fs);
    batch.set(bookingRef, b);
    batch.set(ref(fs, "openRequests", id), publicRequest);
    await batch.commit();
  } else {
    await setDoc(bookingRef, b);
  }
  return { id, ...b };
}

export async function updateBooking(id, patch, historyStep) {
  const fs = await firestore();
  const bookingRef = ref(fs, "bookings", id);
  return runTransaction(fs, async (tx) => {
    const snap = await tx.get(bookingRef);
    if (!snap.exists()) return null;
    const prev = { id: snap.id, ...snap.data() };
    const next = { ...patch };
    if (historyStep) next.history = [...(prev.history || []), { s: historyStep, t: nowISO() }];
    tx.update(bookingRef, next);
    if (patch.status === "cancelled" && prev.status === "pending") tx.delete(ref(fs, "openRequests", id));
    return { ...prev, ...next };
  });
}

async function roadEta(m, b) {
  const route = await roadRoute(providerPoint(m), jobPoint(b).point);
  return route ? route.min : null;
}

export async function acceptBooking(id, mechanicId) {
  const fs = await firestore();
  const m = await providerProfile(mechanicId);
  if (!m || m.active === false) return null;
  const bookingRef = ref(fs, "bookings", id);
  const requestRef = ref(fs, "openRequests", id);

  // Read the sanitized request inside the transaction. Competing providers
  // contend on this same document: only the first transaction can consume it.
  // Mechanics must not read the private pending booking just to accept it.
  const accepted = await runTransaction(fs, async (tx) => {
    const requestSnap = await tx.get(requestRef);
    if (!requestSnap.exists() || requestSnap.data().status !== "pending") return false;

    tx.update(bookingRef, {
      status: "assigned",
      mechanicId,
      etaMin: null,
      ...contactOf(m),
      history: arrayUnion({ s: "assigned", t: nowISO() }),
    });
    tx.delete(requestRef);
    return true;
  });

  if (!accepted) return null;
  // The full customer contact and location become readable only after assignment.
  return bookingById(id);
}

export async function assignBooking(id, mechanicId) {
  const fs = await firestore();
  const [m, current] = await Promise.all([providerProfile(mechanicId), bookingById(id)]);
  if (!m || !current || ["completed", "cancelled"].includes(current.status)) return null;
  const eta = await roadEta(m, current);
  const bookingRef = ref(fs, "bookings", id);
  return runTransaction(fs, async (tx) => {
    const snap = await tx.get(bookingRef);
    if (!snap.exists()) return null;
    const b = { id: snap.id, ...snap.data() };
    if (["completed", "cancelled"].includes(b.status)) return null;
    const patch = {
      status: "assigned", mechanicId, etaMin: eta, ...contactOf(m),
      history: [...(b.history || []), { s: "assigned", t: nowISO() }],
    };
    tx.update(bookingRef, patch);
    tx.delete(ref(fs, "openRequests", id));
    return { ...b, ...patch };
  });
}

// The provider's own details travel with the job, so the customer's screens never
// have to read another person's account document.
function contactOf(m) {
  return {
    mechanicName: m?.name || "",
    mechanicPhone: m?.phone || "",
    mechanicArea: m?.area || "",
    mechanicJobs: m?.jobs || 0,
    mechanicUpi: m?.upi || "",
    mechanicCoord: pointOf(m?.coord),
  };
}

export async function syncProviderContactsForMechanic(mechanicId) {
  const profile = await providerProfile(mechanicId);
  if (!profile) return;
  const jobs = await bookingsForMechanic(mechanicId);
  const contact = contactOf(profile);
  const fields = ["mechanicName", "mechanicPhone", "mechanicArea", "mechanicJobs", "mechanicUpi", "mechanicCoord"];
  for (const job of jobs) {
    if (!["assigned", "on_way", "in_progress"].includes(job.status)) continue;
    const changed = fields.some((key) => JSON.stringify(job[key] ?? null) !== JSON.stringify(contact[key] ?? null));
    if (changed) await updateBooking(job.id, contact);
  }
}

export async function bookingById(id) {
  if (!id) return null;
  const snap = await getDoc(ref(await firestore(), "bookings", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function bookingByCode(code, customerId) {
  if (!code || !customerId) return null;
  const fs = await firestore();
  const snap = await getDocs(query(
    col(fs, "bookings"),
    where("code", "==", code),
    where("customerId", "==", customerId),
    limit(1)
  ));
  const hit = snap.docs[0];
  return hit ? { id: hit.id, ...hit.data() } : null;
}

const byNewest = (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "");

export async function bookingsForCustomer(id) {
  return (await find(await firestore(), "bookings", "customerId", id)).sort(byNewest);
}

export async function bookingsForMechanic(id) {
  return (await find(await firestore(), "bookings", "mechanicId", id)).sort(byNewest);
}

export async function openRequestsForMechanic(id) {
  const fs = await firestore();
  const [mineSnap, poolSnap] = await Promise.all([
    getDocs(query(col(fs, "bookings"), where("mechanicId", "==", id))),
    getDocs(query(col(fs, "openRequests"), where("status", "==", "pending"))),
  ]);
  const byId = new Map();
  for (const d of mineSnap.docs) byId.set(d.id, { id: d.id, ...d.data() });
  for (const d of poolSnap.docs) byId.set(d.id, { id: d.id, ...d.data(), isOpenRequest: true });
  return [...byId.values()].sort(byNewest);
}

// The openRequests collection contains only fields safe to show before acceptance.
export async function subscribeOpenRequestsForMechanic(id, onNext, onError = () => {}) {
  const fs = await firestore();
  let mine = [];
  let pool = [];
  const emit = () => {
    const byId = new Map();
    for (const b of mine) byId.set(b.id, b);
    for (const b of pool) byId.set(b.id, b);
    onNext([...byId.values()].sort(byNewest));
  };
  const mineQuery = query(col(fs, "bookings"), where("mechanicId", "==", id));
  const stopMine = onSnapshot(mineQuery, (snap) => {
    mine = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    emit();
  }, onError);
  const stopPool = onSnapshot(query(col(fs, "openRequests"), where("status", "==", "pending")), (snap) => {
    pool = snap.docs.map((d) => ({ id: d.id, ...d.data(), isOpenRequest: true }));
    emit();
  }, onError);
  return () => {
    stopMine();
    stopPool();
  };
}

export async function allBookings() {
  const fs = await firestore();
  const snap = await getDocs(query(col(fs, "bookings"), orderBy("createdAt", "desc"), limit(200)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function completeBooking(id, { parts, labour, warrantyDays, note, paymentMode }) {
  const fs = await firestore();
  const bookingRef = ref(fs, "bookings", id);
  const recordRef = ref(fs, "records", id);
  const partsList = (parts || []).map((p) => ({
    name: String(p.name || "").slice(0, 100),
    qty: Math.max(0, Number(p.qty) || 0),
    price: Math.max(0, Number(p.price) || 0),
  }));
  const partsCost = partsList.reduce((sum, p) => sum + p.qty * p.price, 0);
  const total = Math.max(0, Number(labour) || 0) + partsCost;
  const paid = paymentMode === "cash" || paymentMode === "upi";
  return runTransaction(fs, async (tx) => {
    const [bookingSnap, recordSnap] = await Promise.all([tx.get(bookingRef), tx.get(recordRef)]);
    if (!bookingSnap.exists()) return null;
    const b = { id: bookingSnap.id, ...bookingSnap.data() };
    if (recordSnap.exists()) {
      if (b.status === "completed") {
        return { booking: b, total: recordSnap.data().total, recordId: recordSnap.id };
      }
      throw new Error("A service record already exists for this booking. Please contact support.");
    }
    if (b.status !== "in_progress" || !b.mechanicId) {
      throw new Error("Only the assigned provider can complete a job that is in progress.");
    }
    const createdAt = nowISO();
    const record = {
      bookingId: id,
      customerId: b.customerId,
      vehicleId: b.vehicleId || null,
      vehicleNumber: b.vehicleNumber || "",
      bookingCode: b.code,
      date: createdAt.slice(0, 10),
      service: b.service || b.problem || "Service",
      mechanicId: b.mechanicId,
      mechanicName: b.mechanicName || "Service partner",
      mechanicPhone: b.mechanicPhone || "",
      mechanicUpi: b.mechanicUpi || "",
      quotedAmount: Math.max(0, Number(b.amount) || 0),
      parts: partsList,
      labour: Math.max(0, Number(labour) || 0),
      total,
      warrantyDays: Math.max(0, Number(warrantyDays) || 0),
      note: String(note || "").slice(0, 1000),
      paymentMode: paymentMode || "unpaid",
      paidAt: paid ? createdAt : null,
      createdAt,
    };
    tx.update(bookingRef, {
      status: "completed",
      amount: total,
      history: [...(b.history || []), { s: "completed", t: createdAt }],
    });
    tx.set(recordRef, record);
    return { booking: { ...b, status: "completed", amount: total }, total, recordId: id };
  });
}

export async function recordsForVehicle(vehicleId) {
  const fs = await firestore();
  const v = await getDoc(ref(fs, "vehicles", vehicleId));
  const ownerId = v.exists() ? v.data().ownerId : null;
  if (!ownerId) return [];
  // Filter on customerId (a field on the record itself) so the list rule is
  // provable; a vehicleId-only query relies on a cross-document get() that
  // Firestore cannot verify for list queries and would deny.
  const snap = await getDocs(
    query(col(fs, "records"), where("customerId", "==", ownerId), where("vehicleId", "==", vehicleId))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export async function recordsForCustomer(customerId) {
  const hits = await find(await firestore(), "records", "customerId", customerId);
  return hits.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export async function stats() {
  const fs = await firestore();
  const [bookings, users, records] = await Promise.all([list(fs, "bookings"), list(fs, "users"), list(fs, "records")]);
  return {
    bookings: bookings.length,
    open: bookings.filter((b) => !["completed", "cancelled"].includes(b.status)).length,
    mechanics: users.filter((u) => u.role === "mechanic").length,
    customers: users.filter((u) => u.role === "customer").length,
    billed: records.reduce((s, r) => s + (r.total || 0), 0),
    commission: 0,
  };
}
