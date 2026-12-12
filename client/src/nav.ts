export type SiteNavItem = { label: string; to: string; match?: "exact" | "prefix" };

export const siteNav: readonly SiteNavItem[] = [
  { label: "Home", to: "/", match: "exact" },
  { label: "Who we are", to: "/who-we-are" },
  { label: "Initiatives", to: "/initiatives", match: "prefix" },
  { label: "Field notes & events", to: "/stories", match: "prefix" },
  { label: "Partners", to: "/partners", match: "prefix" },
] as const;
