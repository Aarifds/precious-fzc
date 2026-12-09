import { createFileRoute } from "@tanstack/react-router";

import HomePage from "@/components/pages/HomePage/HomePage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

// Organization and WebSite schema: strictly factual, no invented details.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Precious General Trading FZC",
      description:
        "Precious General Trading FZC connects businesses, suppliers and markets through professional trading solutions, sourcing opportunities and long-term commercial relationships.",
    },
    {
      "@type": "WebSite",
      name: "Precious General Trading FZC",
      description:
        "Discover Precious General Trading FZC and its approach to trading, sourcing opportunities and building trusted business partnerships.",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(SEO_PAGES.home),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: HomePage,
});
