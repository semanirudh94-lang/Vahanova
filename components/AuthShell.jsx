"use client";

import Link from "next/link";
import { User, Wrench, ShieldCheck } from "lucide-react";
import Brand from "@/components/Brand";
import { isLive } from "@/lib/db";

export const authInput =
  "w-full rounded-xl border border-[#D5E1DB] bg-white px-4 py-3.5 text-sm text-[#203A46] outline-none placeholder:text-[#94A3A2] focus:border-[#4C9B8D] focus:ring-4 focus:ring-[#27877F]/10";

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.09-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.32-6.32C39.02 4.24 33.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

export function RoleTabs({ role, onChange, disabled }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-[#F0F5F1] p-1.5">
      {[
        { key: "customer", label: "Customer", icon: User },
        { key: "mechanic", label: "Service Provider", icon: Wrench },
      ].map((t) => (
        <button
          key={t.key}
          type="button"
          disabled={disabled}
          onClick={() => onChange(t.key)}
          className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition disabled:opacity-60 ${
            role === t.key ? "bg-white text-[#176E70] shadow-sm ring-1 ring-[#DCE6E1]" : "text-[#718187] hover:text-[#31535A]"
          }`}
        >
          <t.icon className="h-4 w-4" /> {t.label}
        </button>
      ))}
    </div>
  );
}

export default function AuthShell({ title, subtitle, role, onRole, google, waiting, children, footer }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_15%_15%,#E3F0E9,transparent_30%),linear-gradient(135deg,#F7FAF8,#EEF4F0)] px-4 py-12">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#DCECE4]/70 blur-3xl" />
      <Link href="/" className="relative mb-8 flex items-center gap-3">
        <Brand markClass="h-11 w-[120px] max-w-none" textClass="text-2xl" />
      </Link>

      <section className="relative w-full max-w-md rounded-3xl border border-white bg-white/95 p-7 shadow-[0_24px_70px_rgba(28,65,57,0.12)] sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F2ED] text-[#176E70]"><ShieldCheck className="h-5 w-5" /></span>
          <div>
            <h1 className="text-xl font-extrabold text-[#203A46]">{title}</h1>
            <p className="mt-1 text-sm leading-6 text-[#718187]">{subtitle}</p>
          </div>
        </div>

        {waiting ? (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#DCE6E1] bg-[#F6F9F7] px-4 py-4 text-sm text-[#52666D]">
            <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[#DCE6E1] border-t-[#D9A441]" />
            Finishing your Google sign-in…
          </div>
        ) : (
          <>
            <RoleTabs role={role} onChange={onRole} disabled={google?.disabled} />
            {children}
            {google && isLive && (
              <>
                <div className="my-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wide text-[#8A999A]">
                  <span className="h-px flex-1 bg-[#E3EBE7]" /> or <span className="h-px flex-1 bg-[#E3EBE7]" />
                </div>
                <button
                  type="button"
                  onClick={google.onClick}
                  disabled={google.disabled}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE6E1] bg-white py-3.5 text-sm font-semibold text-[#405A62] transition hover:bg-[#F7FAF8] disabled:opacity-60"
                >
                  <GoogleG /> {google.label}
                </button>
              </>
            )}
          </>
        )}

        {footer}
        <p className="mt-5 rounded-xl bg-[#FFF7E8] px-3 py-2.5 text-center text-xs leading-5 text-[#916C32]">
          {isLive
            ? "Live mode — bookings and service records are stored in your Firebase database."
            : "Demo mode — data is saved in this browser only."}
        </p>
      </section>
    </main>
  );
}
