import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shuxin | Digital Designer & Creative Developer",
  description:
    "Personal portfolio of Shuxin — a digital designer and creative developer crafting elegant, minimal experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.variable} font-sans bg-surface text-white antialiased`}>
        {/* Scroll Progress Bar */}
        <div className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-white/5">
          <div
            id="scroll-progress"
            className="h-full bg-gradient-to-r from-gold via-gold-light to-gold origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
