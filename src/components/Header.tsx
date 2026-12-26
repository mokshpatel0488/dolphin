"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { navItems } from "@/data/academy";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[14px] font-semibold transition-colors hover:text-blue-700 ${pathname === item.href ? "text-blue-700" : "text-slate-600"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden rounded-md bg-blue-700 px-5 py-3 text-xs font-bold tracking-[0.08em] text-white shadow-sm transition hover:bg-blue-800 lg:block">
          ENQUIRE NOW
        </Link>
        <button className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-slate-800 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-[1180px] flex-col">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-4 rounded-md bg-blue-700 px-5 py-3 text-center text-xs font-bold text-white">ENQUIRE NOW</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
