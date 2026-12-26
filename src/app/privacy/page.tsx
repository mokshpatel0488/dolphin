import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy for the Dolphin Academy website and enquiry process." };

export default function PrivacyPage() {
  return <><Header /><main><article className="py-16 lg:py-20"><div className="container-main max-w-[800px]"><p className="eyebrow">Legal</p><h1 className="mt-4 text-5xl font-bold text-[#10233f]">Privacy Policy</h1><div className="mt-8 space-y-6 leading-7 text-slate-600"><p>When you use the enquiry form, your details are used to create a pre-filled WhatsApp message on your device. The website does not claim to save or transmit these details to a database.</p><p>Information you share through WhatsApp is handled according to WhatsApp's privacy practices and any information you choose to send directly to Dolphin Academy.</p><p>We do not intentionally publish student records, test results or personal testimonials without appropriate verification and consent.</p><p>For questions about personal information or website privacy, contact Dolphin Academy directly using the telephone number shown on this website.</p></div></div></article></main><Footer /></>;
}
