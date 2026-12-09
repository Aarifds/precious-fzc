import { createFileRoute } from "@tanstack/react-router";

import IndustriesPage from "@/components/pages/IndustriesPage/IndustriesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/industries")({
  head: () => pageHead(SEO_PAGES.industries),
  component: IndustriesPage,
});
