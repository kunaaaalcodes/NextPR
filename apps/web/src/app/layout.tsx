import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Noto_Serif_SC } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/lib/auth";
import "./globals.css";

const notoSerifSC = Noto_Serif_SC({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const vercelProductionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const metadataBase = new URL(
  vercelProductionHost ? `https://${vercelProductionHost}` : "http://localhost:3000"
);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "NextPR — Find open-source issues that fit your skills",
    template: "%s · NextPR",
  },
  description:
    "Sign in to find open-source issues matched to your skills, review project context, and contribute where you can help.",
  openGraph: {
    type: "website",
    siteName: "NextPR",
    title: "NextPR — Find open-source issues that fit your skills",
    description:
      "Find open-source issues matched to your skills, review project context, and contribute where you can help.",
    url: "/",
    images: [
      {
        url: "/banner_Nextpr.png",
        width: 1920,
        height: 900,
        alt: "NextPR — Find issues that need your expertise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextPR — Find open-source issues that fit your skills",
    description:
      "Find open-source issues matched to your skills, review project context, and contribute where you can help.",
    images: ["/banner_Nextpr.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${notoSerifSC.variable} ${inter.variable}`}>
      <body>
        <AuthProvider>
          <Navbar />
          <main className="main-content">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
