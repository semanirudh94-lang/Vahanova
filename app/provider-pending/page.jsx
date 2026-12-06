"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { currentUser } from "@/lib/db";
import Brand from "@/components/Brand";

export default function ProviderPending() {
  const [status, setStatus] = useState("pending");
  useEffect(() => {
    currentUser().then((user) => {
      if (user?.role === "mechanic") window.location.replace("/mechanic");
      else setStatus(user?.providerStatus || "pending");
    }).catch(() => {});
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-navy-border bg-navy-light p-8 text-center">
        <Brand markClass="mx-auto h-10 w-auto" textClass="text-2xl" />
        <div className="mx-auto mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-brand-amber/10 text-2xl">✓</div>
        <h1 className="mt-5 text-2xl font-bold">Provider application received</h1>
        <p className="mt-3 text-sm leading-6 text-gray-400">
          Your account is safe as a customer while VAHANOVA reviews your provider request. Once approved, sign in again to open the provider dashboard and publish your rate card.
        </p>
        {status === "rejected" && <p className="mt-4 text-sm text-brand-amber">This application was not approved. Contact VAHANOVA if you think this was a mistake.</p>}
        <Link href="/dashboard" className="mt-7 inline-flex rounded-lg border border-navy-border px-5 py-3 text-sm font-semibold text-gray-200">Continue as customer</Link>
        <p className="mt-5 text-xs text-gray-500">Questions? Contact VAHANOVA through the contact details on the website.</p>
      </div>
    </main>
  );
}
