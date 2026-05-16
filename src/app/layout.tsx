import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains"
});

export const metadata: Metadata = {
  title: "QuantumBio in Medicine Encyclopedia",
  description: "Evidence-tiered encyclopedia for quantum biology concepts in medicine."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html className={`${inter.variable} ${jetbrains.variable}`} lang="en">
      <body>
        <Navigation />
        {children}
        <footer className="app-footer">
          <div className="app-footer-inner">Educational resource. NOT medical advice or investment guidance.</div>
        </footer>
      </body>
    </html>
  );
}
