import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orbit-saas-landing-page.vercel.app"),
  title: {
    default: "Orbit — Less chasing. More moving.",
    template: "%s | Orbit",
  },
  description:
    "An independent B2B SaaS website concept for workflow orchestration, visibility, and human-controlled automation.",
  openGraph: {
    title: "Orbit — Less chasing. More moving.",
    description:
      "An independent B2B SaaS website concept by HK Labs. Fictional product and illustrative interface data.",
    url: "https://orbit-saas-landing-page.vercel.app/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbit — Workflow Website Concept",
    description: "An independent B2B SaaS website concept by HK Labs.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
