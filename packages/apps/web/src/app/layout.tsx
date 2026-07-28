import type { Metadata } from "next";
import type { ReactNode } from "react";
import { assets } from "@/lib/assets";
import "./globals.css";

export const metadata: Metadata = {
  title: "isplay Docs",
  description: "Documentation for isplay replay and analysis infrastructure.",
  metadataBase: new URL("https://isplay.dev"),
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "isplay Docs",
    description: "Documentation for isplay replay and analysis infrastructure.",
    url: "/docs",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "isplay Docs — Replay and analyze agent runs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "isplay Docs",
    description: "Documentation for isplay replay and analysis infrastructure.",
    images: ["/twitter-image"],
  },
  icons: {
    icon: assets.favicon,
    apple: assets.appleTouchIcon,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
