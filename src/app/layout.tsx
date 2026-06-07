import type { Metadata } from "next";
import { Caveat, Lora } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["400", "500", "600", "700"],
});

const diary = Lora({
  subsets: ["latin"],
  variable: "--font-diary",
});

export const metadata: Metadata = {
  title: {
    default: `${site.diaryTitle} — ${site.author}`,
    template: `%s — ${site.author}`,
  },
  description: site.coverNote,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hand.variable} ${diary.variable}`}>
      <body className="font-diary">{children}</body>
    </html>
  );
}
