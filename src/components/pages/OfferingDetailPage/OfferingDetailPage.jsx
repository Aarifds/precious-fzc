"use client";

import { Check } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { CATEGORIES } from "@/data/categories.js";

export default function OfferingDetailPage({ offering }) {
  const selectedOffering = offering;

  if (!selectedOffering) {
    return null;
  }

  const scopeItems = Array.isArray(selectedOffering.scopeItems)
    ? selectedOffering.scopeItems
    : [];
  const keyInfo = Array.isArray(selectedOffering.keyInfo)
    ? selectedOffering.keyInfo
    : [];
  const relatedOfferings = (Array.isArray(CATEGORIES) ? CATEGORIES : [])
    .filter((c) => c.id !== selectedOffering.id)
    .slice(0, 3);

  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container pgt-hero-grid">
          <div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "#CBD5E1",
                marginBottom: "0.75rem",
                display: "flex",
                gap: "0.5rem",
              }}
            >
              <PageLink page="categories" style={{ color: "#CBD5E1" }}>
                Trading Categories
              </PageLink>
              <span>/</span>
              <span className="text-emerald-accent">
                {selectedOffering.name}
              </span>
            </div>
            <span className="pgt-pill" style={{ marginBottom: "0.75rem" }}>
              {selectedOffering.badge}
            </span>
            <h1 className="pgt-hero-title">{selectedOffering.name}</h1>
            <p className="pgt-hero-copy">{selectedOffering.heroSummary}</p>
            <PageLink
              className="btn btn-green"
              page="quote"
              quoteCategory={selectedOffering.name}
            >
              Enquire About This Offering
            </PageLink>
          </div>
          <div className="pgt-hero-card">
            <img src={selectedOffering.image} alt={selectedOffering.imageAlt} />
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container pgt-form-layout">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            <div>
              <h2 className="pgt-h2">Overview</h2>
              <p className="pgt-lead">{selectedOffering.overview}</p>
            </div>

            <div>
              <h2 className="pgt-h2">Products &amp; Scope</h2>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  marginTop: "1rem",
                }}
              >
                {scopeItems.map((item) => (
                  <li
                    key={item}
                    style={{
                      padding: "1rem",
                      borderRadius: "0.75rem",
                      background: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                    }}
                  >
                    <Check
                      size={18}
                      color="#279B45"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="pgt-dl-card">
              <div className="pgt-dl-header">
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                  Key Information
                </h3>
                <p style={{ fontSize: "0.75rem", color: "#E2E8F0" }}>
                  Published details reflect verified commercial parameters.
                </p>
              </div>
              <dl>
                {keyInfo.map((row) => (
                  <div key={row.label} className="pgt-dl-row">
                    <dt style={{ fontWeight: 700, color: "#293B91" }}>
                      {row.label}
                    </dt>
                    <dd style={{ color: "#475569" }}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="pgt-section bg-slate" style={{ textAlign: "center" }}>
        <div className="pgt-container" style={{ maxWidth: "44rem" }}>
          <h2 className="pgt-h2">Discuss Your Requirement</h2>
          <p className="pgt-lead" style={{ margin: "0 auto 1.5rem" }}>
            Share the quantity, specifications and destination relevant to this
            offering. Our team will review your enquiry.
          </p>
          <PageLink
            className="btn btn-royal"
            page="quote"
            quoteCategory={selectedOffering.name}
          >
            Request a Quote
          </PageLink>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container">
          <h2 className="pgt-h2" style={{ marginBottom: "1.5rem" }}>
            Related Offerings
          </h2>
          <div className="grid-3">
            {relatedOfferings.map((rel) => (
              <div key={rel.id} className="pgt-card">
                <div>
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    style={{
                      width: "100%",
                      height: "9.5rem",
                      objectFit: "cover",
                    }}
                  />
                  <div className="pgt-card-body">
                    <h3 className="pgt-card-title">{rel.name}</h3>
                    <p className="pgt-card-text">{rel.shortDesc}</p>
                  </div>
                </div>
                <div className="pgt-card-footer">
                  <PageLink
                    page="offering-detail"
                    offeringId={rel.id}
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "#1670AB",
                    }}
                  >
                    View Offering &rarr;
                  </PageLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
