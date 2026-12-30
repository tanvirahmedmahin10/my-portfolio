import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";
import { MotionProvider, ScrollProgressBar } from "./Components/MotionPrimitives";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanvir Ahmed Mahin | Full-Stack Web Developer",
  description:
    "Explore Tanvir Ahmed Mahin’s full-stack projects, including CaterPro and DocIntel AI, built with Next.js, TypeScript and Node.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0b0d]">
        <MotionProvider>
          <ScrollProgressBar />
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
