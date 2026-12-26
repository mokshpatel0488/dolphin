import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://dolphinacademygota.example"),
  title: {
    default: "Dolphin Academy Gota | Tuition Classes in Ahmedabad",
    template: "%s | Dolphin Academy Gota",
  },
  description: "Discover Dolphin Academy in Gota, Ahmedabad. Enquire about school-level tuition, academic guidance and available subjects.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.webp", shortcut: "/favicon.webp" },
  openGraph: {
    title: "Dolphin Academy Gota",
    description: "School-level tuition and academic guidance in Gota, Ahmedabad.",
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
  };
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
