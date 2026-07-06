import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Why Cursor Needs Matt Ortiz | Healthcare Strategy & AI",
  description:
    "Healthcare operator and managed care executive. A translator between healthcare reality and AI adoption. 13+ years across payer and provider organizations.",
  openGraph: {
    title: "Why Cursor Needs Matt Ortiz | Healthcare Strategy & AI",
    description:
      "Healthcare operator and managed care executive. A translator between healthcare reality and AI adoption.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Cursor Needs Matt Ortiz",
    description:
      "Healthcare operator and managed care executive. A translator between healthcare reality and AI adoption.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0b] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
