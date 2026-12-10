import QuotePage from "@/components/pages/QuotePage/QuotePage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.quote.title, description: SEO_PAGES.quote.description };

export default async function Page({ searchParams }) {
  const params = await searchParams;
  return <QuotePage initialCategory={params?.category || ""} />;
}
