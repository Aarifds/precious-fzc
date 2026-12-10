"use client";

import { ArrowRight, Info } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import CategoryIcon from "@/components/common/CategoryIcon/CategoryIcon.jsx";
import { CATEGORIES } from "@/data/categories.js";

export default function CategoriesPage() {
  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container" style={{ position: "relative", zIndex: 2 }}>
          <span className="pgt-eyebrow eyebrow-emerald">Trading Portfolio</span>
          <h1 className="pgt-hero-title">Explore Our Trading Categories</h1>
          <p className="pgt-hero-copy">
            Browse our trading portfolio and discover areas where we may be able to support your
            business requirements. Contact our team if you need information about a specific product
            or category.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container">
          <div className="pgt-notice-banner">
            <Info size={20} color="#1670AB" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: "#293B91", display: "block" }}>
                Portfolio Confirmation Notice
              </strong>
              <span style={{ color: "#334155" }}>
                The categories shown below are temporary placeholders subject to Precious General
                Trading FZC’s confirmed trading portfolio and management approval. Unverified
                brands, stock levels, certifications or delivery guarantees are intentionally
                excluded.
              </span>
            </div>
          </div>

          <div className="grid-2">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="pgt-card">
                <div>
                  <div className="pgt-card-img-wrap" style={{ height: "14rem" }}>
                    <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
                    <span className="pgt-badge-float">{cat.badge}</span>
                  </div>
                  <div className="pgt-card-body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        marginBottom: "0.875rem",
                      }}
                    >
                      <div
                        className="pgt-icon-box"
                        style={{
                          backgroundColor: cat.accentColor,
                          marginBottom: 0,
                        }}
                      >
                        <CategoryIcon type={cat.iconType} />
                      </div>
                      <h2 className="pgt-card-title" style={{ marginBottom: 0 }}>
                        {cat.name}
                      </h2>
                    </div>
                    <p className="pgt-card-text" style={{ marginBottom: "1rem" }}>
                      {cat.overview}
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.45rem",
                        fontSize: "0.85rem",
                        color: "#334155",
                      }}
                    >
                      {cat.scopeItems.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.5rem",
                          }}
                        >
                          <span className="pgt-dot-green" style={{ marginTop: "0.45rem" }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pgt-card-footer">
                  <PageLink
                    className="btn btn-royal btn-sm"
                    page="offering-detail"
                    offeringId={cat.id}
                  >
                    <span>View Details</span>
                    <ArrowRight size={15} color="#6EE7B7" />
                  </PageLink>
                  <PageLink
                    page="quote"
                    quoteCategory={cat.name}
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#1670AB",
                    }}
                  >
                    Enquire About Category &rarr;
                  </PageLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white" style={{ textAlign: "center" }}>
        <div className="pgt-container" style={{ maxWidth: "46rem" }}>
          <h2 className="pgt-h2">Looking for Something Specific?</h2>
          <p className="pgt-lead" style={{ margin: "0 auto 1.5rem" }}>
            Share your product specifications, quantity and destination. Our team can review the
            requirement and respond with the next steps.
          </p>
          <PageLink className="btn btn-royal" page="quote">
            Request a Quote
          </PageLink>
        </div>
      </section>
    </>
  );
}
