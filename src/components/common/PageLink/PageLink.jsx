import { Link } from "@tanstack/react-router";
import { PAGE_PATHS } from "@/lib/pages.js";

// In-app link addressed by page name, e.g. <PageLink page="quote" quoteCategory="Industrial Supplies">
export default function PageLink({
  page,
  offeringId,
  quoteCategory,
  contactRoute,
  className = "",
  children,
  ...rest
}) {
  // activeProps is emptied so the router adds no "active" class of its own; the menu sets it.
  const props = { className: `pgt-link ${className}`.trim(), activeProps: {}, ...rest };

  if (page === "offering-detail") {
    return (
      <Link to={PAGE_PATHS[page]} params={{ offeringId }} {...props}>
        {children}
      </Link>
    );
  }

  let search;
  if (page === "quote" && quoteCategory) search = { category: quoteCategory };
  if (page === "contact" && contactRoute) search = { subject: contactRoute };

  return (
    <Link to={PAGE_PATHS[page] ?? "/"} search={search} {...props}>
      {children}
    </Link>
  );
}
