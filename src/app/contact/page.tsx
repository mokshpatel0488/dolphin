import type { Metadata } from "next";
import { Globe2, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import { academy } from "@/data/academy";

export const metadata: Metadata = { title: "Contact", description: "Contact Dolphin Academy, Ahmedabad for tuition and admission enquiries." };

export default function ContactPage() {
  return <><Header /><main><section className="bg-[#f7faff] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">Get in touch</p><h1 className="mt-4 text-5xl font-bold tracking-tight text-[#10233f]">Contact Dolphin Academy, Ahmedabad</h1></div></section><section className="py-20"><div className="container-main grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><h2 className="text-2xl font-bold text-[#10233f]">Visit or call</h2>    <div className="mt-7 space-y-5 text-sm text-slate-600"><p className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-blue-700" size={18} />{academy.address}</p><a className="flex items-center gap-3 font-bold text-blue-700" href={`tel:+${academy.phone}`}><Phone size={18} />{academy.phoneDisplay}</a><a className="flex items-center gap-3 font-bold text-blue-700" href={academy.facebookUrl} target="_blank" rel="noopener noreferrer"><Globe2 size={18} />Official Facebook page</a></div><a href={academy.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-md border border-blue-700 px-5 py-3 text-sm font-bold text-blue-700">OPEN IN GOOGLE MAPS</a><div className="mt-8 overflow-hidden rounded-lg border border-slate-200"><iframe title="Dolphin Academy location map" src="https://www.google.com/maps?q=Elite%20One13%20Gota%20Ahmedabad&output=embed" width="100%" height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div><div><h2 className="text-2xl font-bold text-[#10233f]">Admission enquiry</h2><p className="mt-3 text-sm leading-6 text-slate-500">Submit the form to open a structured enquiry in WhatsApp.</p><div className="mt-7"><EnquiryForm /></div></div></div></section></main><Footer /></>;
}
