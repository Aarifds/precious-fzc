import HomePage from "@/components/pages/HomePage/HomePage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.home.title, description: SEO_PAGES.home.description };

export default function Page() { return <HomePage />; }
