import { createFileRoute } from "@tanstack/react-router";

import CapabilitiesPage from "@/components/pages/CapabilitiesPage/CapabilitiesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/capabilities")({
  head: () => pageHead(SEO_PAGES.capabilities),
  component: CapabilitiesPage,
});
