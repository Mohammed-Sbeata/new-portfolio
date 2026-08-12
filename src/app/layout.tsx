import type { Metadata } from "next";
import { Syne, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/asset";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Eng.Mohammed Sbeata — Full Stack Engineer",
  description:
    "Portfolio of Eng.Mohammed Sbeata — Software Engineer & Full Stack Developer crafting web, mobile, and API-driven products.",
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "32x32" },
      { url: asset("/favicon.png"), type: "image/png", sizes: "32x32" },
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Eng.Mohammed Sbeata — Full Stack Engineer",
    description:
      "Health tech, Flutter apps, commerce, and API-powered experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
