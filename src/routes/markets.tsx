import { createFileRoute } from "@tanstack/react-router";

import MarketsPage from "@/components/pages/MarketsPage/MarketsPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/markets")({
  head: () => pageHead(SEO_PAGES.markets),
  component: MarketsPage,
});
