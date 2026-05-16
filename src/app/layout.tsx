import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import "./globals.css";

export const revalidate = 604800;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains"
});

export const metadata: Metadata = {
  title: {
    default: "QuantumBio in Medicine Encyclopedia",
    template: "%s"
  },
  description: "Evidence-tiered encyclopedia for quantum biology concepts in medicine.",
  openGraph: {
    title: "QuantumBio in Medicine Encyclopedia",
    description: "Evidence-tiered encyclopedia for quantum biology concepts in medicine.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html className={`${inter.variable} ${jetbrains.variable}`} lang="en">
      <body>
        <Navigation />
        {children}
        <footer className="app-footer">
          <div className="app-footer-inner">
            <strong>Educational resource. NOT medical advice or investment guidance. NOT treatment recommendations. Consult licensed clinicians.</strong>
            <ul className="footer-caveats">
              <li>Quantum biology in medicine is real but uneven: strongest for MRI, NV/OPM sensing, PDT, and KIE pharmacology; least certain where clinical trials are missing.</li>
              <li>Tier classification reflects literature consensus, not clinical indication, investment guidance, or product endorsement.</li>
              <li>No commercial products, startups, or companies are endorsed; claims are sourced to primary academic literature.</li>
              <li>Tegmark 2000 constrains mesoscopic position superpositions, not all protected spins, excitons, or proton coordinates.</li>
              <li>Single-cell foundation models for patient drug response remain experimental and should not inform clinical decisions.</li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
