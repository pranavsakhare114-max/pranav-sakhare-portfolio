import type { Metadata } from "next";
import Portfolio from "../components/Portfolio";
import { showreel, type Project } from "../lib/projects";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const defaultOrigin = vercelHost
  ? `https://${vercelHost}`
  : `http://localhost:${process.env.PORT || 3000}`;
const siteUrl = new URL(process.env.SITE_URL || defaultOrigin);
const name = "Pranav Sakhare";
const role = "Video Editor & Motion Designer";
const title = `${name} — ${role}`;
const description = "Watch Pranav Sakhare’s selected video edits and motion design, from Snitch and Smylo brand ads to talking-head edits and cinematic cuts.";
const shareImage = {
  url: "/assets/pranav-sakhare-social.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Filmstrip with Pranav Sakhare in sunglasses between two theatre stills. The credit reads “Pranav Sakhare, Video editor & motion designer”.",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  authors: [{ name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: name,
    url: "/",
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false } : { "max-image-preview": "large" },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: title,
  url: siteUrl.href,
  mainEntity: {
    "@type": "Person",
    name,
    jobTitle: role,
    image: new URL("/assets/references/pranav-portrait.jpeg", siteUrl).href,
    sameAs: ["https://www.instagram.com/p.r.n.av/"],
  },
};

export default function Page() {
  const override = process.env.SHOWREEL_YOUTUBE_ID;
  const reel: Project = override && override !== showreel.id && /^[\w-]{11}$/.test(override)
    ? { id: override, title: showreel.title, format: "horizontal" }
    : showreel;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <Portfolio reel={reel} />
    </>
  );
}
