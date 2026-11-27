import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Syne,
} from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090D14" },
    { media: "(prefers-color-scheme: light)", color: "#F3F6FB" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://malikfajar.me"),
  title: "Malik Fajar — Full-Stack Developer & 3D Web Builder",
  description:
    "Portfolio of Muhammad Malik Fajar El Syarif — PPLG student at SMK Informatika Fithrah Insani building secure full-stack web systems, AI tools, and interactive 3D interfaces.",
  keywords: [
    "Malik Fajar",
    "Muhammad Malik Fajar",
    "Full-Stack Developer",
    "Cybersecurity",
    "Three.js",
    "React Three Fiber",
    "GSAP",
    "Next.js",
    "Laravel",
    "Cimahi",
    "SMK Informatika Fithrah Insani",
  ],
  authors: [{ name: profile.fullName, url: "https://malikfajar.me" }],
  openGraph: {
    title: "Malik Fajar — Full-Stack Developer & 3D Web Builder",
    description:
      "Secure full-stack systems, AI products, and tactile 3D web experiences crafted in Cimahi, Indonesia.",
    url: "https://malikfajar.me",
    siteName: "Malik Fajar Portfolio",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "Malik Fajar Portfolio" },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Malik Fajar — Full-Stack Developer & 3D Web Builder",
    description:
      "Secure full-stack systems, AI products, and tactile 3D web experiences.",
    images: ["/og.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  url: "https://malikfajar.me",
  image: "https://malikfajar.me/og.png",
  sameAs: profile.socials.map((s) => s.href),
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: profile.school,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="obsidian"
      data-scene-blur="sharp"
      className={`${syne.variable} ${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
