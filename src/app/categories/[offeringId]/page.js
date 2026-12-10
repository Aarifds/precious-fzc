import { notFound } from "next/navigation";
import OfferingDetailPage from "@/components/pages/OfferingDetailPage/OfferingDetailPage.jsx";
import { CATEGORIES } from "@/data/categories.js";

export function generateStaticParams() { return CATEGORIES.map((offering) => ({ offeringId: offering.id })); }

export async function generateMetadata({ params }) {
  const { offeringId } = await params;
  const offering = CATEGORIES.find((item) => item.id === offeringId);
  if (!offering) return { title: "Page Not Found | Precious General Trading FZC", robots: { index: false } };
  return { title: `${offering.name} | Precious General Trading FZC`, description: offering.shortDesc };
}

export default async function OfferingPage({ params }) {
  const { offeringId } = await params;
  const offering = CATEGORIES.find((item) => item.id === offeringId);
  if (!offering) notFound();
  return <OfferingDetailPage offering={offering} />;
}
