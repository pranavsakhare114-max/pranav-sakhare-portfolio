export type CategorySlug = "talking-head" | "brand-ads" | "motion-graphics" | "cinematic-cuts";

export type Project = {
  id: string;
  title: string;
  format: "vertical" | "horizontal";
  runtime?: string;
  access?: "private" | "unavailable";
};

type Category = {
  slug: CategorySlug;
  title: string;
  projects: Project[];
};

export const showreel: Project = {
  id: "miCuHbj1yVQ",
  title: "Showreel",
  format: "vertical",
};

export const categories: Category[] = [
  {
    slug: "talking-head",
    title: "Talking Head",
    projects: [
      { id: "kZTI6ZtqSus", title: "Bad Edits", format: "vertical", runtime: "0:20" },
      { id: "8M9UcX6PPz0", title: "Scaler Educational", format: "vertical", runtime: "0:36" },
      { id: "UvQ6ZBV0Axk", title: "Matthew McConaughey Podcast Edit", format: "vertical", runtime: "0:36" },
      { id: "UFR_Zu7ewMw", title: "Donald Trump", format: "vertical", access: "unavailable" },
    ],
  },
  {
    slug: "brand-ads",
    title: "Brand Ads",
    projects: [
      { id: "6CAKdo-trEE", title: "Brand Ad 01", format: "vertical", access: "private" },
      { id: "CjRA5PQA9sk", title: "Smylo", format: "vertical", runtime: "0:32" },
      { id: "2b13jL4KeHU", title: "Snitch", format: "vertical", runtime: "0:20" },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    projects: [
      { id: "4Zw1UX79d6Y", title: "Apple Style Animation", format: "horizontal", runtime: "0:05" },
    ],
  },
  {
    slug: "cinematic-cuts",
    title: "Cinematic Cuts",
    projects: [
      { id: "VZuwX1QYGa4", title: "Why Not You?", format: "vertical", runtime: "0:14" },
      { id: "s-7NLn-wWoU", title: "Money or Experience—Your Choice", format: "vertical", runtime: "0:53" },
      { id: "d1VTGBvQhWI", title: "Wakeup Edit", format: "vertical", runtime: "0:14" },
      {
        id: "wN8M0oIn-A4",
        title: "UPI Turns 10! UPI’s Bold Business Strategy vs. Visa and Mastercard? UPI BRICS Linking Explained",
        format: "horizontal",
        runtime: "12:59",
      },
      { id: "mT9pCR-lpkg", title: "Oxygen OS Motion Graphic", format: "horizontal", runtime: "0:47" },
      { id: "WF8GzzJifgQ", title: "FInfluencers", format: "horizontal", runtime: "4:59" },
    ],
  },
];
