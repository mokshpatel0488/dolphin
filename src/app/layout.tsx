import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AcademyLoader from "@/components/AcademyLoader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dolphinacademy.example"),
  title: {
    default: "Dolphin Academy, Ahmedabad | Tuition & Academic Support",
    template: "%s | Dolphin Academy, Ahmedabad",
  },
  description: "Learn about school-level academic programmes, locations and admission enquiries at Dolphin Academy, Ahmedabad.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.webp", shortcut: "/favicon.webp" },
  openGraph: {
    title: "Dolphin Academy, Ahmedabad",
    siteName: "Dolphin Academy, Ahmedabad",
    description: "School-level academic programmes and guidance from Dolphin Academy, Ahmedabad.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Dolphin Academy",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Elite One13, near Vandematram Cross Road",
      addressLocality: "Gota, Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382481",
      addressCountry: "IN",
    },
    telephone: "+91 98253 56154",
    areaServed: {
      "@type": "City",
      name: "Ahmedabad",
    },
  };
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <AcademyLoader />
        {children}
      </body>
    </html>
  );
}
