import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Achievements", description: "Verified academic achievements and student milestones at Dolphin Academy, Ahmedabad." };

export default function AchievementsPage() {
  return <><Header /><main><section className="bg-[#eef4fd] py-16 lg:py-20"><div className="container-main"><p className="eyebrow">Achievements</p><h1 className="mt-4 text-5xl font-bold tracking-tight text-[#10233f]">Student progress</h1></div></section><section className="py-20"><div className="container-main text-center"><div className="mx-auto max-w-xl rounded-lg border border-dashed border-slate-300 p-10"><h2 className="text-2xl font-bold text-[#10233f]">Verified milestones to be published</h2><p className="mt-4 text-sm leading-7 text-slate-500">No student results, ranks or success statistics are displayed without verification. Genuine achievements will be added as they are provided and approved by the academy.</p></div></div></section></main><Footer /></>;
}
