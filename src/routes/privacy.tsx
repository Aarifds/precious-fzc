import { createFileRoute } from "@tanstack/react-router";

import PrivacyPage from "@/components/pages/PrivacyPage/PrivacyPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead(SEO_PAGES.privacy),
  component: PrivacyPage,
});
