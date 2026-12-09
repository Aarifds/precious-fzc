import { createFileRoute, notFound } from "@tanstack/react-router";

import NotFoundPage from "@/components/pages/NotFoundPage/NotFoundPage.jsx";
import OfferingDetailPage from "@/components/pages/OfferingDetailPage/OfferingDetailPage.jsx";
import { CATEGORIES } from "@/data/categories.js";
import { SEO_PAGES } from "@/data/seo.js";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/categories/$offeringId")({
  loader: ({ params }) => {
    const offering = CATEGORIES.find((category) => category.id === params.offeringId);
    if (!offering) throw notFound();
    return { offering };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: `${loaderData.offering.name} | Precious General Trading FZC`,
          description: loaderData.offering.shortDesc,
        })
      : { meta: [{ title: SEO_PAGES[404].title }, { name: "robots", content: "noindex" }] },
  component: OfferingRoute,
  notFoundComponent: NotFoundPage,
  errorComponent: () => <NotFoundPage />,
});

function OfferingRoute() {
  const { offering } = Route.useLoaderData();
  return <OfferingDetailPage offering={offering} />;
}
