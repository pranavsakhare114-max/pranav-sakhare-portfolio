export type CategorySlug = "talking-head" | "brand-ads" | "motion-graphics" | "cinematic-cuts";

export type Project = {
  id: string;
  title: string;
  format: "vertical" | "horizontal";
  access?: "private" | "unavailable";
};

type Category = {
  slug: CategorySlug;
  title: string;
  projects: Project[];
};

export const categories: Category[] = [
  {
    slug: "talking-head",
    title: "Talking Head",
    projects: [
      { id: "kZTI6ZtqSus", title: "Bad Edits", format: "vertical" },
      { id: "8M9UcX6PPz0", title: "Scaler Educational", format: "vertical" },
      { id: "UvQ6ZBV0Axk", title: "Matthew McConaughey Podcast Edit", format: "vertical" },
      { id: "UFR_Zu7ewMw", title: "Donald Trump", format: "vertical", access: "unavailable" },
    ],
  },
  {
    slug: "brand-ads",
    title: "Brand Ads",
    projects: [
      { id: "6CAKdo-trEE", title: "Brand Ad 01", format: "vertical", access: "private" },
      { id: "CjRA5PQA9sk", title: "Smylo", format: "vertical" },
      { id: "2b13jL4KeHU", title: "Snitch", format: "vertical" },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    projects: [
      { id: "4Zw1UX79d6Y", title: "Apple Style Animation", format: "horizontal" },
    ],
  },
  {
    slug: "cinematic-cuts",
    title: "Cinematic Cuts",
    projects: [
      { id: "VZuwX1QYGa4", title: "Why Not You?", format: "vertical" },
      { id: "s-7NLn-wWoU", title: "Money or Experience—Your Choice", format: "vertical" },
      { id: "d1VTGBvQhWI", title: "Wakeup Edit", format: "vertical" },
      {
        id: "wN8M0oIn-A4",
        title: "UPI Turns 10! UPI’s Bold Business Strategy vs. Visa and Mastercard? UPI BRICS Linking Explained",
        format: "horizontal",
      },
      { id: "mT9pCR-lpkg", title: "Oxygen OS Motion Graphic", format: "horizontal" },
      { id: "WF8GzzJifgQ", title: "FInfluencers", format: "horizontal" },
    ],
  },
];
