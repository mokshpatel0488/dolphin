import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { facebookPhotos, academy } from "@/data/academy";

export const metadata: Metadata = { title: "Gallery", description: "Official academic announcements and student-achievement posts from Dolphin Academy, Ahmedabad." };

export default function GalleryPage() {
  return <><Header /><main><section className="bg-[#f7faff] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">Academy Gallery</p><h1 className="mt-4 text-5xl font-bold tracking-tight text-[#10233f]">Gallery</h1><p className="section-copy mt-5 max-w-2xl">A selection of posts and academic announcements from the official Dolphin Academy Facebook page.</p></div></section><section className="py-16"><div className="container-main grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{facebookPhotos.map((photo, index) => <a key={photo.src} href={photo.postUrl} target="_blank" rel="noopener noreferrer" className="group relative aspect-[4/5] overflow-hidden bg-slate-100"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.03]" /><span className="absolute bottom-3 left-3 bg-white/90 px-3 py-2 text-[10px] font-bold tracking-widest text-[#174c5d]">FACEBOOK POST · {String(index + 1).padStart(2, "0")}</span></a>)}</div><div className="container-main mt-8"><a href={academy.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">VISIT THE OFFICIAL FACEBOOK PAGE <ArrowRight size={16} /></a></div></section></main><Footer /></>;
}
