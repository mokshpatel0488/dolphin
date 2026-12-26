import { Globe2, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { academy, navItems } from "@/data/academy";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#091b32] text-slate-300">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 lg:grid-cols-[1.4fr_.7fr_.8fr] lg:px-8">
        <div>
          <Logo inverse />
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">School-level tuition and academic guidance for students at Dolphin Academy, Gota, Ahmedabad.</p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">Explore</h2>
          <div className="grid grid-cols-2 gap-y-3 lg:grid-cols-1">
            {navItems.map((item) => <Link key={item.href} href={item.href} className="text-sm hover:text-white">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white">Contact</h2>
          <div className="space-y-4 text-sm">
            <p className="flex gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-amber-400" />{academy.address}</p>
            <a className="flex items-center gap-3 hover:text-white" href={`tel:+${academy.phone}`}><Phone size={17} className="text-amber-400" />{academy.phoneDisplay}</a>
            <a className="flex items-center gap-3 hover:text-white" href={academy.facebookUrl} target="_blank" rel="noopener noreferrer"><Globe2 size={17} className="text-amber-400" />Official Facebook page</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between lg:px-8">
          <span>© 2026 Dolphin Academy. All rights reserved.</span>
          <div className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}
