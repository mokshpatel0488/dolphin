import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Our Faculty", description: "Verified educator profiles for Dolphin Academy will be published when accurate information is available." };

export default function FacultyPage() {
  return <><Header /><main><section className="bg-[#f7faff] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">Our Educators</p><h1 className="mt-4 text-5xl font-bold tracking-tight text-[#10233f]">Faculty</h1></div></section><section className="py-20"><div className="container-main grid min-h-[300px] place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-center"><div className="max-w-md p-8"><h2 className="text-2xl font-bold text-[#10233f]">Verified faculty profiles</h2><p className="mt-4 text-sm leading-7 text-slate-500">Names, photographs, qualifications and experience have not been confirmed for publication. Dolphin Academy will publish this information once it is verified.</p></div></div></section></main><Footer /></>;
}
