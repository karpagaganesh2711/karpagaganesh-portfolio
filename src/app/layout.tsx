import type { Metadata, Viewport } from "next";
import "./globals.css";

import { ModeProvider } from "@/context/ModeContext";
import { SoundProvider } from "@/components/UI/SoundManager";
import { Navbar } from "@/components/Navigation/Navbar";
import { CustomCursor } from "@/components/Navigation/CustomCursor";
import { SmoothScrollProvider } from "@/components/UI/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Karpaga Ganesh | AI & Data Science Engineer",

  description:
    "Official portfolio of Karpaga Ganesh, an AI & Data Science engineering student exploring artificial intelligence, machine learning, data analytics and software development.",

  keywords: [
    "Karpaga Ganesh",
    "AI and Data Science Engineer",
    "Artificial Intelligence",
    "Data Science",
    "Machine Learning",
    "Python Developer",
    "Data Analytics",
    "Software Development",
    "SafeRoute AI",
    "SENTINEL-X",
    "FreshCart",
    "QuickBite",
    "GitHub",
  ],

  authors: [{ name: "Karpaga Ganesh" }],
  creator: "Karpaga Ganesh",

  openGraph: {
    title: "Karpaga Ganesh | AI & Data Science Engineer",
    description:
      "Exploring AI, Data Science, Machine Learning and intelligent software solutions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-[#f5f5f5] antialiased selection:bg-brand-orange selection:text-white">
        <SmoothScrollProvider>
          <ModeProvider>
            <SoundProvider>
              <CustomCursor />
              <Navbar />
              <main className="relative">{children}</main>
            </SoundProvider>
          </ModeProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}