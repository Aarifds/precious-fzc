import AboutPage from "@/components/pages/AboutPage/AboutPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.about.title, description: SEO_PAGES.about.description };

export default function Page() { return <AboutPage />; }
