import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/500.css";
import "@fontsource/noto-sans-devanagari/600.css";
import "@fontsource/noto-sans-devanagari/700.css";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PwaRegister } from "@/components/PwaRegister";

export const metadata: Metadata = {
  metadataBase: new URL("https://opennivedan.vercel.app"),
  title:
    "OpenNivedan (ओपन निवेदन) — Nepal Civic Checklists, Forms & Nivedan Generator",
  description:
    "नेपालका सबै सरकारी, वडा, मालपोत, कर/प्यान, बैंक, विद्यालय, जागिर र कानूनी सम्झौता निवेदन र कागजात सूची — १००% निःशुल्क, अफलाइन र प्रिन्ट-रेडी।",
  keywords: [
    "OpenNivedan",
    "Nepali nivedan format",
    "char killa pramanit format",
    "naata pramanit nivedan",
    "ghar bahal samjhauta nepali",
    "janma darta bibaha darta mrityu darta",
    "bank balance certificate application nepali",
    "rajinama patra nepali",
    "jagir aavedan nepali",
    "BS to AD date converter",
    "roman to nepali unicode",
    "Nepal ward office checklist",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "OpenNivedan (ओपन निवेदन) — Nepal Forms & Nivedan Generator",
    description:
      "22+ ready-to-print Nepali A4 Nivedan letters, agreements, checklists, B.S.↔A.D. converter & offline Roman→नेपाली typing. Free & browser-private.",
    url: "https://opennivedan.vercel.app",
    siteName: "OpenNivedan",
    locale: "ne_NP",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OpenNivedan — Every Official Nepali Form, Letter & Agreement",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenNivedan (ओपन निवेदन) — Nepal Forms & Nivedan Generator",
    description:
      "22+ print-ready Nepali A4 Nivedan letters, checklists, Custom Letter Builder, WhatsApp share & .docx export.",
    images: ["/og-image.png"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('opennivedan:theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ne" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <Header />
            <main className="flex-1 w-full overflow-x-clip print-reset-layout">{children}</main>
            <Footer />
            <PwaRegister />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
