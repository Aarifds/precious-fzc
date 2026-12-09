import { createFileRoute } from "@tanstack/react-router";

import QuotePage from "@/components/pages/QuotePage/QuotePage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/quote")({
  head: () => pageHead(SEO_PAGES.quote),
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  component: QuoteRoute,
});

function QuoteRoute() {
  const { category } = Route.useSearch();
  return <QuotePage initialCategory={category ?? ""} />;
}
