import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://afterward.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Afterward — A journal for the decisions you're not sure about",
    template: "%s · Afterward",
  },
  description:
    "Log the decisions you're not sure about along with your reasoning and confidence. Afterward reminds you to check in later, so you can see exactly where your judgment was sharp and where it wasn't.",
  keywords: [
    "decision journal",
    "calibration",
    "decision making app",
    "forecasting",
    "self reflection tool",
  ],
  authors: [{ name: "Afterward" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Afterward",
    title: "Afterward — A journal for the decisions you're not sure about",
    description:
      "Write down what you believe now. Get a quiet nudge later. See how your judgment actually performs over time.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afterward — A journal for the decisions you're not sure about",
    description:
      "Write down what you believe now. Get a quiet nudge later. See how your judgment actually performs over time.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F6F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1116" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} font-sans`}
      >
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
