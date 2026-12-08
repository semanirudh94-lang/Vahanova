"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Brand from "@/components/Brand";
import InstallButton from "@/components/InstallButton";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#passport", label: "Vehicle Passport" },
  { href: "#fleets", label: "For Fleets" },
  { href: "#mechanics", label: "For Providers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5ECE8] bg-white/90 text-[#203A46] shadow-[0_2px_18px_rgba(25,55,55,0.04)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Vahanova home">
          <Brand markClass="block h-12 w-[92px] max-w-none object-contain" textClass="text-lg" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] font-semibold text-[#61747A] transition hover:text-[#176E70]">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <InstallButton className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#60747A] transition hover:bg-[#F1F6F3] hover:text-[#176E70]" />
          <Link href="/login" className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#50666D] transition hover:bg-[#F1F6F3]">
            Login
          </Link>
          <Link href="/book" className="inline-flex items-center gap-2 rounded-lg bg-[#176E70] px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#176E70]/15 transition hover:-translate-y-0.5 hover:bg-[#125D60]">
            Book a service <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button className="rounded-lg p-2 text-[#34515B] transition hover:bg-[#EEF5F1] lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#E5ECE8] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#50666D] transition hover:bg-[#F1F6F3] hover:text-[#176E70]">
              {l.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href="/login" onClick={() => setOpen(false)} className="rounded-lg border border-[#DCE6E2] px-4 py-3 text-center text-sm font-semibold text-[#50666D]">Login</Link>
            <Link href="/book" onClick={() => setOpen(false)} className="rounded-lg bg-[#176E70] px-4 py-3 text-center text-sm font-bold text-white">Book a service</Link>
          </div>
          <InstallButton className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE6E2] px-4 py-3 text-sm font-semibold text-[#50666D]" />
        </div>
      )}
    </header>
  );
}
