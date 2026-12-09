import { createFileRoute } from "@tanstack/react-router";

import AboutPage from "@/components/pages/AboutPage/AboutPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead(SEO_PAGES.about),
  component: AboutPage,
});
