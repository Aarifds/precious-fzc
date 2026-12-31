"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { INDUSTRIES } from "@/data/industries.js";

export default function IndustriesPage() {
  const [selectedIndustryId, setSelectedIndustryId] = useState("manufacturing");
  const selectedIndustry =
    INDUSTRIES.find((i) => i.id === selectedIndustryId) || INDUSTRIES[0];

  return (
    <>
      <section className="pgt-hero">
        <div
          className="pgt-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <span className="pgt-eyebrow eyebrow-emerald">
            Conditional Blueprint Page &bull; Sectors
          </span>
          <h1 className="pgt-hero-title">
            Supporting Businesses Across Industries
          </h1>
          <p className="pgt-hero-copy">
            We aim to understand the distinct requirements of different business
            sectors and explore relevant trading solutions. The industries
            displayed here will be based on the company’s confirmed customer and
            product portfolio.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container">
          <div className="pgt-notice-banner">
            <Info
              size={20}
              color="#1670AB"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <div>
              <strong style={{ color: "#293B91" }}>
                Management Review Note:
              </strong>{" "}
              The sectors below represent potential examples for management
              consideration only. Any sector not supported by confirmed company
              activity will be removed before launch.
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
            {INDUSTRIES.map((ind) => {
              const active = ind.id === selectedIndustry.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setSelectedIndustryId(ind.id)}
                  className="pgt-card"
                  style={{
                    textAlign: "left",
                    background: active ? "#293B91" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#293B91",
                    borderColor: active ? "#293B91" : "#E2E8F0",
                  }}
                >
                  <div
                    className="pgt-card-img-wrap"
                    style={{ height: "10rem" }}
                  >
                    <img src={ind.image} alt={ind.name} loading="lazy" />
                  </div>
                  <div className="pgt-card-body">
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        color: active ? "#6EE7B7" : "#1670AB",
                      }}
                    >
                      {active ? "Viewing Sector" : "Select Sector"}
                    </span>
                    <h2
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        margin: "0.35rem 0",
                      }}
                    >
                      {ind.name}
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: active ? "#E2E8F0" : "#475569",
                      }}
                    >
                      {ind.intro}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Industry Detail Template */}
          <div className="pgt-form-card">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
                borderBottom: "1px solid #F1F5F9",
                paddingBottom: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <span className="pgt-eyebrow eyebrow-green">
                  Industry Detail Template
                </span>
                <h3 style={{ fontSize: "1.5rem", color: "#293B91" }}>
                  {selectedIndustry.name}
                </h3>
              </div>
              <PageLink className="btn btn-royal btn-sm" page="quote">
                Enquire for {selectedIndustry.name}
              </PageLink>
            </div>

            <div className="grid-3">
              <div className="pgt-placeholder-light">
                <h4 style={{ color: "#293B91", marginBottom: "0.4rem" }}>
                  Typical Requirements
                </h4>
                <p style={{ fontSize: "0.85rem", color: "#475569" }}>
                  {selectedIndustry.requirements}
                </p>
              </div>
              <div className="pgt-placeholder-light">
                <h4 style={{ color: "#293B91", marginBottom: "0.4rem" }}>
                  Relevant Approved Categories
                </h4>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                  }}
                >
                  {selectedIndustry.relevantCategories.map((c) => (
                    <span
                      key={c}
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #CBD5E1",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "0.35rem",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "#293B91",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pgt-placeholder-light">
                <h4 style={{ color: "#293B91", marginBottom: "0.4rem" }}>
                  How We May Support
                </h4>
                <p style={{ fontSize: "0.85rem", color: "#475569" }}>
                  {selectedIndustry.support}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white" style={{ textAlign: "center" }}>
        <div className="pgt-container" style={{ maxWidth: "44rem" }}>
          <h2 className="pgt-h2">
            Do You Have a Requirement for Your Industry?
          </h2>
          <p className="pgt-lead" style={{ margin: "0 auto 1.5rem" }}>
            Contact our team to discuss your sector requirements and explore
            relevant trading options.
          </p>
          <PageLink className="btn btn-royal" page="contact">
            Contact Our Team
          </PageLink>
        </div>
      </section>
    </>
  );
}
