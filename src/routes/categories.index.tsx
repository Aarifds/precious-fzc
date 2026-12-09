import { createFileRoute } from "@tanstack/react-router";

import CategoriesPage from "@/components/pages/CategoriesPage/CategoriesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/categories/")({
  head: () => pageHead(SEO_PAGES.categories),
  component: CategoriesPage,
});
