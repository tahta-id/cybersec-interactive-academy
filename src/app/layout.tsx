import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const SOCIAL_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "CyberSec Interactive Academy — kurikulum keamanan siber Indonesia",
};

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "CyberSec Interactive Academy — Belajar Keamanan Siber Bertingkat",
    template: "%s · CyberSec Interactive Academy",
  },
  description:
    "Platform pembelajaran keamanan siber berbahasa Indonesia: 12 modul dari Pemula hingga Mahir, lab interaktif di browser, perbandingan kode rentan vs aman, kuis, dan pelacak progres.",
  keywords: [
    "belajar keamanan siber",
    "kursus cyber security Indonesia",
    "SQL injection",
    "OWASP Top 10",
    "threat hunting",
    "incident response",
    "Linux hardening",
    "kriptografi",
  ],
  authors: [{ name: "CyberSec Interactive Academy" }],
  creator: "CyberSec Interactive Academy",
  openGraph: {
    title: "CyberSec Interactive Academy",
    description:
      "Kurikulum keamanan siber tiga tingkat dengan lab interaktif, kode rentan vs aman, dan evaluasi terukur.",
    type: "website",
    locale: "id_ID",
    siteName: "CyberSec Interactive Academy",
    url: "/",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CyberSec Interactive Academy",
    description:
      "Belajar keamanan siber dari fondasi jaringan sampai respons insiden.",
    images: [SOCIAL_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "education",
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: "#04080f",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
      </head>
      <body className="min-h-screen bg-ink-950 font-sans text-slate-200 antialiased">
        <div className="site-backdrop" aria-hidden="true" />
        <SiteHeader />
        <main className="min-h-[60vh]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
