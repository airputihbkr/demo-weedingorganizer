import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Elysian Vows | Perencanaan Pernikahan Eksklusif",
  description: "Wujudkan pernikahan impian dalam balutan kemewahan abadi bersama Elysian Vows. Mitra terpercaya untuk perencanaan dan penyelenggaraan pernikahan eksklusif.",
  keywords: ["Pernikahan Mewah", "Wedding Organizer Indonesia", "Luxury Wedding Planner", "Jasa Pernikahan Eksklusif"],
  openGraph: {
    title: "Elysian Vows | Luxury Wedding Planner",
    description: "Mewujudkan Kesempurnaan Hari Bahagia Anda.",
    type: "website",
    locale: "id_ID"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <body
        className={`${outfit.variable} ${playfair.variable} bg-midblack text-slate-100 font-sans antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
