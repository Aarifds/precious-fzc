import IndustriesPage from "@/components/pages/IndustriesPage/IndustriesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.industries.title, description: SEO_PAGES.industries.description };

export default function Page() { return <IndustriesPage />; }
