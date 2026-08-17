import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { MobileNav } from "@/components/MobileNav";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "SDE Roadmap — Fresher Software Engineer Placement Guide",
  description:
    "Your complete roadmap to crack SDE placements: DSA, CS fundamentals, projects, LLD, HLD, and interviews. Curated resources, not more content.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans`}>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
