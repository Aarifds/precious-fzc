import PrivacyPage from "@/components/pages/PrivacyPage/PrivacyPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.privacy.title, description: SEO_PAGES.privacy.description };

export default function Page() { return <PrivacyPage />; }
