"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { currentUser, logout } from "@/lib/db";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Brand from "@/components/Brand";
import ScreenWait from "@/components/ScreenWait";

export default function AppShell({ items, active, children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    currentUser()
      .then((u) => {
        setUser(u);
        setLoaded(true);
        if (u && !u.name) router.replace("/profile");
      })
      .catch(() => {
        setUser(null);
        setLoaded(true);
      });
  }, [router]);

  if (!loaded) return <ScreenWait />;
  if (user && !user.name) return <ScreenWait label="Setting up your profile…" />;

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F5F8F6] px-4 text-center">
        <Brand markClass="h-12 w-[120px] max-w-none" textClass="text-2xl" />
        <div className="w-full max-w-md rounded-3xl border border-[#DCE6E1] bg-white p-8 shadow-soft">
          <h1 className="text-2xl font-extrabold text-[#203A46]">Please sign in</h1>
          <p className="mt-2 text-sm text-[#718187]">Sign in to view your account and vehicle services.</p>
          <Link href="/login" className="mt-6 inline-flex rounded-xl bg-[#176E70] px-6 py-3 font-bold text-white transition hover:bg-[#125D60]">
            Login / Sign Up
          </Link>
        </div>
      </div>
    );
  }

  async function signOut() {
    await logout();
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-[#F5F8F6] text-[#203A46] md:flex">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-[#E1E9E4] bg-white md:flex">
        <Link href="/" className="flex items-center gap-2.5 border-b border-[#E8EEEA] px-5 py-5">
          <Brand />
        </Link>
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
          {items.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition ${
                n.label === active
                  ? "bg-[#E6F2ED] font-bold text-[#176E70] ring-1 ring-inset ring-[#D3E7DE]"
                  : "font-medium text-[#65777C] hover:bg-[#F3F7F4] hover:text-[#176E70]"
              }`}
            >
              <n.icon className="h-4 w-4" />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-[#E8EEEA] p-3">
          <button onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-[#718187] transition hover:bg-[#FFF3ED] hover:text-[#B65C3D]">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 md:ml-64">
        <div className="flex items-center gap-2 border-b border-[#E1E9E4] bg-white px-4 py-3 md:hidden">
          <Link href="/"><Brand markClass="h-8 w-[100px] max-w-none" textClass="text-base" /></Link>
          <button onClick={signOut} className="ml-auto rounded-lg p-2 text-[#718187] hover:bg-[#F3F7F4]" aria-label="Logout">
            <LogOut className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex gap-2 overflow-x-auto border-b border-[#E1E9E4] bg-white px-3 py-2 md:hidden">
          {items.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                n.label === active ? "bg-[#E6F2ED] text-[#176E70]" : "bg-[#F5F8F6] text-[#687B80]"
              }`}
            >
              <n.icon className="h-3.5 w-3.5" /> {n.label}
            </Link>
          ))}
        </nav>

        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E1E9E4] bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6">
          <div>
            <p className="text-lg font-extrabold text-[#203A46]">
              Hello, {user.name}{user.role === "mechanic" ? " · Service provider" : ""}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#819094]">{active}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E4F0EA] text-sm font-extrabold text-[#176E70] ring-1 ring-inset ring-[#D1E4DA]">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1500px] space-y-6 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
      <WhatsAppFloat />
    </div>
  );
}
