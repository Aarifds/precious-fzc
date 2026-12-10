import CategoriesPage from "@/components/pages/CategoriesPage/CategoriesPage.jsx";
import { SEO_PAGES } from "@/data/seo.js";

export const metadata = { title: SEO_PAGES.categories.title, description: SEO_PAGES.categories.description };

export default function Page() { return <CategoriesPage />; }
