import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, ShieldCheck, Siren, Wrench, Package,
  Fingerprint, Car, Bike, Truck, Users, LifeBuoy, CheckCircle2,
  MapPin, Clock3, ClipboardCheck, Star, Zap, BadgeCheck
} from "lucide-react";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Brand from "@/components/Brand";
import InstallButton from "@/components/InstallButton";
import { SITE, WA_LINK } from "@/data/site";

const features = [
  { icon: Siren, title: "Roadside emergency help", desc: "Request help for a breakdown, puncture, battery issue or fuel need and share your location.", href: "/emergency" },
  { icon: Wrench, title: "Vehicle servicing", desc: "Compare provider rate cards and choose garage, pickup or doorstep service where available.", href: "/book" },
  { icon: Fingerprint, title: "Digital Vehicle Passport", desc: "Keep service records, parts, invoices and important vehicle documents together.", href: "/passport" },
  { icon: Package, title: "Clear service records", desc: "See who worked on your vehicle and keep the job details in one convenient place.", href: "/dashboard" },
];

const steps = [
  { n: "01", title: "Choose what you need", desc: "Select a service or tell us what happened on the road." },
  { n: "02", title: "Compare local providers", desc: "Review available rate cards and choose the provider that suits you." },
  { n: "03", title: "Get it done. Keep the record.", desc: "Coordinate directly with your provider and save the service history." },
];

const vehicleTypes = [
  { icon: Car, label: "Cars" }, { icon: Bike, label: "Bikes" },
  { icon: Bike, label: "Scooters" }, { icon: Truck, label: "Commercial vehicles" },
  { icon: Users, label: "Fleets" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-[#F7F8F6] text-[#172B3A]">
        {/* Hero */}
        <section className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_20%,rgba(42,151,145,0.13),transparent_32%),linear-gradient(135deg,#F8FAF8_0%,#F1F6F4_55%,#F8F7F1_100%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-24">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D7E8E4] bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#247C77] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#2D9B8F]" />
                VEHICLE CARE, MADE SIMPLER
              </div>
              <h1 className="max-w-2xl text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#142B3B] sm:text-6xl lg:text-[4.35rem]">
                Every journey deserves
                <span className="mt-1 block text-[#27877F]">better care.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#5B6B73] sm:text-lg">
                From roadside assistance to everyday servicing, find vehicle help, compare provider rates and keep your service history together with VAHANOVA.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/book" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#176E70] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#176E70]/20 transition hover:-translate-y-0.5 hover:bg-[#125D60]">
                  <Wrench className="h-4 w-4" /> Explore services <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/emergency" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-[#D5E2DF] bg-white px-6 py-4 text-sm font-bold text-[#234453] shadow-sm transition hover:border-[#E4B96C] hover:bg-[#FFFDF7]">
                  <Siren className="h-4 w-4 text-[#D28A28]" /> Get roadside help
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#52666D]">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#27877F]" /> Provider-set rates</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#27877F]" /> Service history</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#27877F]" /> Choice of provider</span>
              </div>
              <div className="mt-10 flex items-center gap-3 border-t border-[#DCE6E2] pt-6">
                <div className="flex -space-x-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F5F8F5] bg-[#DCEBE6] text-[#276C69]"><Car className="h-4 w-4" /></span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F5F8F5] bg-[#F6E8D0] text-[#986A2E]"><Bike className="h-4 w-4" /></span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F5F8F5] bg-[#E3E8F4] text-[#536A9A]"><Truck className="h-4 w-4" /></span>
                </div>
                <p className="text-xs leading-5 text-[#718087]">For cars, two-wheelers and<br className="sm:hidden" /> commercial vehicles</p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute -right-6 -top-8 h-40 w-40 rounded-full bg-[#DCECE5] blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border-[7px] border-white bg-white shadow-[0_28px_80px_rgba(27,57,62,0.16)]">
                <div className="relative h-[330px] sm:h-[470px]">
                  <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=85" alt="Mechanic carefully inspecting a vehicle engine" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102D37]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">YOUR VEHICLE, YOUR CHOICE</span>
                    <p className="mt-3 max-w-md text-2xl font-bold leading-tight sm:text-3xl">The right help for every mile.</p>
                    <p className="mt-2 text-sm text-white/80">Service discovery, roadside support and records in one place.</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 -left-3 flex max-w-[245px] items-center gap-3 rounded-2xl border border-[#E3EBE7] bg-white p-4 shadow-xl sm:-left-8">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F2ED] text-[#247B72]"><ShieldCheck className="h-6 w-6" /></span>
                <span><strong className="block text-sm text-[#203A46]">Vehicle Passport</strong><span className="mt-0.5 block text-xs text-[#718087]">Your service story, organised</span></span>
              </div>
              <div className="absolute -right-2 top-8 hidden items-center gap-2 rounded-xl border border-[#343434] bg-[#050505] px-4 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.38)] sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#111111]"><Zap className="h-4 w-4" /></span>
                <span className="rounded-md bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#050505]">Roadside assistance</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-[#E4EBE7] bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-4 py-6 sm:px-6">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A9898]">One platform</p><p className="mt-1 text-sm font-semibold text-[#28434D]">For the whole vehicle journey</p></div>
            {vehicleTypes.map((v) => <div key={v.label} className="flex items-center gap-2 text-xs font-semibold text-[#65767A]"><v.icon className="h-5 w-5 text-[#39877F]" />{v.label}</div>)}
          </div>
        </section>

        {/* Features */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#27877F]">What you can do</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#193442] sm:text-4xl">Vehicle care, all in one place.</h2>
            <p className="mt-4 text-base leading-7 text-[#718087]">Useful tools for everyday servicing and the unexpected moments on the road.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => <Link href={f.href} key={f.title} className="group block rounded-2xl border border-[#E2EAE6] bg-white p-6 shadow-[0_5px_24px_rgba(30,58,58,0.035)] transition hover:-translate-y-1 hover:border-[#B9D8D0] hover:shadow-[0_18px_40px_rgba(30,78,72,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27877F]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4F0] text-[#247B72] transition group-hover:bg-[#DCEFE8]"><f.icon className="h-6 w-6" /></span>
              <h3 className="mt-5 text-base font-bold text-[#203A46]">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#748187]">{f.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#27877F]">Explore <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </Link>)}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-[#EAF2EE] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#27877F]">Simple by design</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#193442] sm:text-4xl">A smoother way to get moving.</h2><p className="mt-4 max-w-md text-sm leading-7 text-[#6A7B7D]">Find the service you need, make an informed choice and keep the details for next time.</p></div>
              <div className="grid gap-4 sm:grid-cols-3">
                {steps.map((s) => <div key={s.n} className="rounded-2xl border border-white bg-white/80 p-6"><span className="text-sm font-extrabold tracking-widest text-[#C28A3D]">{s.n}</span><h3 className="mt-5 text-base font-bold text-[#203A46]">{s.title}</h3><p className="mt-2 text-sm leading-6 text-[#748187]">{s.desc}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        {/* Passport */}
        <section id="passport" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="relative overflow-hidden rounded-[1.75rem]">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85" alt="Modern car on the road" className="h-[330px] w-full object-cover sm:h-[430px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102D37]/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/90 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-wider text-[#27877F]">Digital Vehicle Passport</span><Fingerprint className="h-5 w-5 text-[#27877F]" /></div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center"><div><ClipboardCheck className="mx-auto h-5 w-5 text-[#27877F]" /><p className="mt-2 text-[11px] font-semibold text-[#40555D]">Service logs</p></div><div><Package className="mx-auto h-5 w-5 text-[#27877F]" /><p className="mt-2 text-[11px] font-semibold text-[#40555D]">Parts & bills</p></div><div><Clock3 className="mx-auto h-5 w-5 text-[#27877F]" /><p className="mt-2 text-[11px] font-semibold text-[#40555D]">Reminders</p></div></div>
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F2ED] px-3 py-1.5 text-xs font-bold text-[#27877F]"><BadgeCheck className="h-4 w-4" /> A VAHANOVA feature</span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#193442] sm:text-4xl">Your vehicle has a story. Keep every chapter.</h2>
            <p className="mt-5 text-base leading-8 text-[#718087]">Build a convenient record of completed services, provider details, parts and documents. Your vehicle history stays organised in one place.</p>
            <ul className="mt-7 space-y-4 text-sm font-medium text-[#50636B]">
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#27877F]" /> Keep a record of service jobs and providers</li>
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#27877F]" /> Store parts and invoice details with the job</li>
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#27877F]" /> Keep important vehicle documents and dates together</li>
            </ul>
            <Link href="/passport" className="mt-8 inline-flex items-center gap-2 font-bold text-[#217B75] hover:text-[#145D5A]">Explore Vehicle Passport <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        {/* Emergency feature */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[#173D48] text-white">
            <div className="absolute inset-0 opacity-10"><img src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80" alt="" className="h-full w-full object-cover" /></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#102F3A]/98 via-[#123944]/96 to-[#153C47]/90" />
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
              <div className="max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-[#F2D7A8]/40 bg-[#F2D7A8]/10 px-3.5 py-2 text-xs font-bold tracking-[0.14em] text-[#FFE2B1]"><LifeBuoy className="h-4 w-4" /> WHEN THE UNEXPECTED HAPPENS</span><h2 className="mt-5 max-w-xl text-[2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[2.65rem]">Stranded on the road? Start with a request.</h2><p className="mt-4 max-w-xl text-base leading-8 text-[#F1F6F5]">Share your issue and location so available service providers in your area can review the request. Availability depends on local provider coverage.</p><Link href="/emergency" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#F5CB83] px-6 py-3.5 text-sm font-extrabold text-[#18353B] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#FFDA9D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#123944]">Request emergency help <ArrowRight className="h-4 w-4" /></Link></div>
              <div className="grid grid-cols-2 gap-3 sm:min-w-[260px]"><div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><Siren className="h-6 w-6 text-[#F0C477]" /><p className="mt-4 text-sm font-bold text-[#050505]">Roadside requests</p><p className="mt-1 text-xs font-semibold text-[#176E70]">Share the issue</p></div><div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><MapPin className="h-6 w-6 text-[#F0C477]" /><p className="mt-4 text-sm font-bold text-[#050505]">Location sharing</p><p className="mt-1 text-xs font-semibold text-[#176E70]">Help providers find you</p></div></div>
            </div>
          </div>
        </section>

        {/* Fleets + providers */}
        <section id="fleets" className="bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border border-[#E3EAE6] bg-[#F8FAF8]">
              <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80" alt="Commercial delivery vehicles" className="h-52 w-full object-cover" />
              <div className="p-7 sm:p-8"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#27877F]">For businesses</span><h2 className="mt-3 text-2xl font-extrabold text-[#193442]">Fleet & business support</h2><p className="mt-3 text-sm leading-7 text-[#718087]">Explore vehicle servicing support for delivery hubs, rental fleets and business vehicles. Discuss service requirements and scheduling with our team.</p><a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-[#217B75]">Discuss your fleet <ArrowUpRight className="h-4 w-4" /></a></div>
            </article>
            <article id="mechanics" className="overflow-hidden rounded-2xl border border-[#E3EAE6] bg-[#F8FAF8]">
              <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85" alt="Vehicle service professional working in a workshop" className="h-52 w-full object-cover" />
              <div className="p-7 sm:p-8"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#27877F]">For service providers</span><h2 className="mt-3 text-2xl font-extrabold text-[#193442]">Grow your service business</h2><p className="mt-3 text-sm leading-7 text-[#718087]">Create a provider profile, publish your own rate card and connect with customers looking for vehicle services in your area.</p><ul className="mt-4 space-y-2 text-xs font-medium text-[#5E7075]"><li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[#27877F]" /> You set your service prices</li><li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[#27877F]" /> Choose the services you offer</li></ul><Link href="/signup?role=mechanic" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#176E70] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#125D60]">Join as a provider <ArrowRight className="h-4 w-4" /></Link></div>
            </article>
          </div>
        </section>

        {/* Pricing transparency */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="rounded-2xl border border-[#E2EAE6] bg-white p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
              <div><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#27877F]">Straightforward pricing</span><h2 className="mt-3 text-2xl font-extrabold text-[#193442] sm:text-3xl">Know who sets the price.</h2><p className="mt-3 text-sm leading-7 text-[#718087]">Providers publish their own rates and discuss any additional work with you before it begins.</p></div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F4F8F5] p-5"><Star className="h-5 w-5 text-[#C28A3D]" /><p className="mt-3 text-sm font-bold text-[#29434E]">Provider-set rates</p><p className="mt-1 text-xs leading-5 text-[#78868A]">Compare the prices listed by providers.</p></div>
                <div className="rounded-xl bg-[#F4F8F5] p-5"><ClipboardCheck className="h-5 w-5 text-[#27877F]" /><p className="mt-3 text-sm font-bold text-[#29434E]">Clear job details</p><p className="mt-1 text-xs leading-5 text-[#78868A]">Review parts and labour with your provider.</p></div>
                <div className="rounded-xl bg-[#F4F8F5] p-5"><ShieldCheck className="h-5 w-5 text-[#536A9A]" /><p className="mt-3 text-sm font-bold text-[#29434E]">Direct settlement</p><p className="mt-1 text-xs leading-5 text-[#78868A]">Payment arrangements are made with the provider.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center rounded-[1.75rem] bg-[#E4F0EB] px-6 py-12 text-center sm:py-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#27877F]">Get started with VAHANOVA</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-[#193442] sm:text-4xl">Make your next vehicle service a little simpler.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#6E7E7E]">Explore available services, find a provider or create an account to manage your vehicle records.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row"><Link href="/book" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176E70] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#176E70]/15 hover:bg-[#125D60]">Find a service <ArrowRight className="h-4 w-4" /></Link><Link href="/signup" className="inline-flex items-center justify-center rounded-xl border border-[#C7DAD2] bg-white px-6 py-3.5 text-sm font-bold text-[#29434E] hover:bg-[#F8FBF9]">Create account</Link></div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4EBE7] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
          <Brand markClass="h-6 w-auto" textClass="text-base" />
          <p className="text-sm text-[#718087]">{SITE.tagline} · Made in {SITE.city}</p>
          <p className="text-xs text-[#8A9898]">{SITE.phoneDisplay} · {SITE.email}</p>
          <div className="flex flex-wrap justify-center gap-5 text-xs font-semibold text-[#61747A]"><Link href="/login" className="hover:text-[#217B75]">Sign in</Link><Link href="/signup" className="hover:text-[#217B75]">Create account</Link><Link href="/emergency" className="hover:text-[#217B75]">Emergency help</Link></div>
          <InstallButton className="mt-1 inline-flex items-center gap-2 rounded-lg border border-[#DCE6E2] px-4 py-2 text-xs font-semibold text-[#42616A] hover:bg-[#F4F8F5]" />
        </div>
      </footer>
      <WhatsAppFloat />
    </>
  );
}
