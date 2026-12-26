import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { courses } from "@/data/academy";

export const metadata: Metadata = { title: "Courses", description: "Enquire about school-level tuition, standards and subjects at Dolphin Academy Gota, Ahmedabad." };

export default function CoursesPage() {
  return <><Header /><main>  <section className="bg-[#f7faff] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">Academic programmes</p><h1 className="mt-4 text-5xl font-bold tracking-tight text-[#10233f]">Courses</h1><p className="section-copy mt-5 max-w-2xl">The academy&apos;s public Facebook profile identifies Science education for Classes 9–12 and Social Science teaching for Classes 7–10. Please confirm current subjects, board options and schedules directly.</p></div></section><section className="py-20"><div className="container-main grid gap-6 md:grid-cols-2">{courses.map((course) => <article key={course.slug} className="border border-slate-200 p-8"><div className="grid h-14 w-14 place-items-center rounded-md bg-blue-50 text-blue-700"><BookOpen /></div><p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{course.board}</p><h2 className="mt-2 text-2xl font-bold text-[#10233f]">{course.title}</h2><p className="mt-4 text-sm leading-7 text-slate-500">{course.description}</p><p className="mt-5 text-sm font-semibold text-slate-700">{course.classes}</p><p className="mt-1 text-sm text-slate-500">{course.subjects}</p><Link href="/contact" className="mt-7 inline-flex rounded-md bg-blue-700 px-5 py-3 text-xs font-bold text-white">ENQUIRE NOW</Link></article>)}</div></section></main><Footer /></>;
}
