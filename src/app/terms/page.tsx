import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions for the Dolphin Academy website." };

export default function TermsPage() {
  return <><Header /><main><article className="py-16 lg:py-20"><div className="container-main max-w-[800px]"><p className="eyebrow">Legal</p><h1 className="mt-4 text-5xl font-bold text-[#10233f]">Terms & Conditions</h1><div className="mt-8 space-y-6 leading-7 text-slate-600"><p>This website provides general information about Dolphin Academy and its enquiry process. Course availability, schedules, subjects and admission requirements must be confirmed directly with the academy.</p><p>Content on this website is not a guarantee of admission, academic outcomes or availability of any programme.</p><p>Visitors are responsible for verifying material information before making educational or enrolment decisions.</p><p>External links, including telephone, WhatsApp and Google Maps services, open third-party services and are subject to their respective terms.</p></div></div></article></main><Footer /></>;
}
