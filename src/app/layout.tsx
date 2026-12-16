import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/baskervville-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/baskervville-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Times New Roman", "serif"],
});

export const metadata: Metadata = {
  title: "Pranav Sakhare — Video Editor & Motion Designer",
  description: "Explore Pranav Sakhare’s video editing and motion design portfolio, from finance content and brand ads to motion graphics and cinematic cuts.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body>{children}</body>
    </html>
  );
}
