import { categories, type CategorySlug } from "./projects";

export const sections = ["home", "portfolio", "about", "experience", "contact"] as const;
export type Section = (typeof sections)[number];
export type InfoSection = Extract<Section, "about" | "experience" | "contact">;

export type View =
  | { section: Exclude<Section, "portfolio"> | "reel" }
  | { section: "portfolio"; category?: CategorySlug; videoId?: string };

export const home: View = { section: "home" };

export function isInfo(section: string): section is InfoSection {
  return section === "about" || section === "experience" || section === "contact";
}

export function pathFor(view: View) {
  if (view.section !== "portfolio" || !view.category) return view.section;
  return [view.section, view.category, view.videoId].filter(Boolean).join("/");
}

export function viewFromHash(hash: string): View {
  const [section, slug, id] = hash.replace(/^#/, "").split("/");
  if (section === "reel") return { section };
  if (section === "portfolio") {
    const category = categories.find((entry) => entry.slug === slug);
    if (!category) return { section };
    const project = category.projects.find((entry) => entry.id === id);
    return { section, category: category.slug, videoId: project?.id };
  }
  return isInfo(section) ? { section } : home;
}
