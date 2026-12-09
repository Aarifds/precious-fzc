import { createFileRoute } from "@tanstack/react-router";

import ContactPage from "@/components/pages/ContactPage/ContactPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead(SEO_PAGES.contact),
  validateSearch: (search: Record<string, unknown>): { subject?: string } => {
    const subject = search["subject"];
    return typeof subject === "string" && subject ? { subject } : {};
  },
  component: ContactRoute,
});

function ContactRoute() {
  const { subject } = Route.useSearch();
  return <ContactPage initialSubject={subject ?? "General Enquiry"} />;
}
