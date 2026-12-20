import CapabilitiesPage from "@/components/pages/CapabilitiesPage/CapabilitiesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.capabilities.title, description: SEO_PAGES.capabilities.description };

export default function Page() { return <CapabilitiesPage />; }
