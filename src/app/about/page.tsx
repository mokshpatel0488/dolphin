import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { approach } from "@/data/academy";

export const metadata: Metadata = { title: "About Us", description: "Learn about Dolphin Academy's educational approach and learning environment in Gota, Ahmedabad." };

export default function AboutPage() {
  return <><Header /><main><section className="bg-[#f7faff] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">About Dolphin Academy</p><h1 className="mt-4 max-w-[800px] text-5xl font-bold leading-tight tracking-tight text-[#10233f]">Learning built around clarity and confidence.</h1></div></section><section className="py-20"><div className="container-main grid gap-12 lg:grid-cols-2">  <div><h2 className="section-title">Our approach</h2><p className="section-copy mt-6">Dolphin Academy educates students through school-level academic support in Gota, Ahmedabad. Its public profile identifies Science education for Classes 9–12 and Social Science teaching for Classes 7–10.</p><p className="section-copy mt-4">GSEB and CBSE curriculum experience is indicated by available external information. Hindi and English communication are also mentioned publicly. Exact course availability and schedules should be confirmed directly with the academy.</p></div><div className="grid gap-4">{approach.map((item) => <article key={item.number} className="border-l-4 border-blue-700 bg-slate-50 p-6"><p className="text-xs font-bold text-blue-700">{item.number}</p><h3 className="mt-2 text-lg font-bold text-[#10233f]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p></article>)}</div></div></section></main><Footer /></>;
}
