import MarketsPage from "@/components/pages/MarketsPage/MarketsPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.markets.title, description: SEO_PAGES.markets.description };

export default function Page() { return <MarketsPage />; }
