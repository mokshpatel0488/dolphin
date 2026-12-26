import Image from "next/image";
import Link from "next/link";

export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Dolphin Academy home">
      <span className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border ${inverse ? "border-white/30 bg-white" : "border-slate-200 bg-white"}`}>
        <Image src="/facebook-profile.jpg" alt="Dolphin Academy logo" fill sizes="44px" className="object-cover" />
      </span>
      <span className="leading-none">
        <strong className={`block text-[17px] font-bold tracking-tight ${inverse ? "text-white" : "text-slate-950"}`}>Dolphin Academy</strong>
        <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.24em] ${inverse ? "text-blue-100" : "text-blue-700"}`}>Gota · Ahmedabad</span>
      </span>
    </Link>
  );
}
