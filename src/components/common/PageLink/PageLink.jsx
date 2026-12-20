"use client";

import Link from "next/link";
import { PAGE_PATHS } from "@/lib/pages.js";

export default function PageLink({ page, offeringId, quoteCategory, contactRoute, className = "", children, ...rest }) {
  let href = PAGE_PATHS[page] ?? "/";
  if (page === "offering-detail") href = `/categories/${offeringId}`;
  if (page === "quote" && quoteCategory) href += `?category=${encodeURIComponent(quoteCategory)}`;
  if (page === "contact" && contactRoute) href += `?subject=${encodeURIComponent(contactRoute)}`;
  return <Link href={href} className={`pgt-link ${className}`.trim()} {...rest}>{children}</Link>;
}
