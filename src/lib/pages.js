// One place that maps the site's page names to their URLs.
export const PAGE_PATHS = {
  home: "/",
  about: "/about",
  categories: "/categories",
  "offering-detail": "/categories/$offeringId",
  quote: "/quote",
  contact: "/contact",
  capabilities: "/capabilities",
  industries: "/industries",
  markets: "/markets",
  privacy: "/privacy",
  404: "/404",
};

// Works out which page name a URL belongs to (used to highlight the menu).
export function pageFromPath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/categories/")) return "offering-detail";
  const match = Object.entries(PAGE_PATHS).find(([, value]) => value === path);
  return match ? match[0] : "404";
}
