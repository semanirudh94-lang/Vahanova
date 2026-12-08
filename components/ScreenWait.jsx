"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Brand from "@/components/Brand";

export default function ScreenWait({ label = "Loading your account…" }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[radial-gradient(circle_at_50%_20%,#E4F1EA,transparent_42%),#F5F8F6] px-4 text-center">
      <Brand markClass="h-12 w-12" textClass="text-2xl" />
      <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#DCE6E1] border-t-[#176E70]" />
      <p className="text-sm font-medium text-[#687B80]">{label}</p>
      {slow && (
        <div className="rounded-2xl border border-[#DCE6E1] bg-white p-5 shadow-sm">
          <p className="max-w-sm text-sm text-[#687B80]">Still waiting for your account. Check the internet connection, or sign in again.</p>
          <Link href="/login" className="mt-4 inline-flex rounded-xl bg-[#176E70] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#125D60]">Go to login</Link>
        </div>
      )}
    </main>
  );
}
