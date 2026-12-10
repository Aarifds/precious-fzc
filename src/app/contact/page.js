import ContactPage from "@/components/pages/ContactPage/ContactPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.contact.title, description: SEO_PAGES.contact.description };

export default async function Page({ searchParams }) {
  const params = await searchParams;
  return <ContactPage initialSubject={params?.subject || "General Enquiry"} />;
}
