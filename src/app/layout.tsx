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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body>{children}</body>
    </html>
  );
}
