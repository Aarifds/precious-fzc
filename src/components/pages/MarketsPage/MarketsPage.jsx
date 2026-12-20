"use client";

import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function MarketsPage() {
  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container pgt-hero-grid">
          <div>
            <span className="pgt-eyebrow eyebrow-emerald">
              Conditional Blueprint Page &bull; Trade Reach
            </span>
            <h1 className="pgt-hero-title">Connecting Markets Through Trade</h1>
            <p className="pgt-hero-copy">
              Explore the markets and logistics support relevant to Precious General Trading FZC.
              The information on this page will be published after the company confirms its
              operating markets and service arrangements.
            </p>
          </div>
          <div className="pgt-hero-card">
            <img
              src={SITE_IMAGES.marketsFreight}
              alt="Global maritime freight and container shipping logistics"
            />
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container grid-2">
          <div
            className="pgt-card-body"
            style={{
              background: "#F8FAFC",
              borderRadius: "1rem",
              border: "1px solid #E2E8F0",
              borderTop: "4px solid #1670AB",
            }}
          >
            <span className="pgt-eyebrow eyebrow-ocean">Geographic Scope</span>
            <h2 className="pgt-h2" style={{ fontSize: "1.5rem" }}>
              Markets Served
            </h2>
            <p className="pgt-card-text" style={{ marginBottom: "1rem" }}>
              Precious General Trading FZC will list only countries or regions where the company is
              authorised and actively able to conduct business, clearly distinguishing between
              established markets, sourcing origins and target markets.
            </p>
            <div
              style={{
                background: "#FFFFFF",
                border: "1px dashed #999999",
                borderRadius: "0.625rem",
                padding: "1rem",
                fontSize: "0.82rem",
              }}
            >
              <strong style={{ color: "#293B91", display: "block" }}>
                Pending Management Confirmation:
              </strong>
              <span className="pgt-mono">
                [Approved Operating Markets, Sourcing Origins &amp; Authorised Jurisdictions]
              </span>
            </div>
          </div>

          <div
            className="pgt-card-body"
            style={{
              background: "#F8FAFC",
              borderRadius: "1rem",
              border: "1px solid #E2E8F0",
              borderTop: "4px solid #279B45",
            }}
          >
            <span className="pgt-eyebrow eyebrow-green">Coordination Role</span>
            <h2 className="pgt-h2" style={{ fontSize: "1.5rem" }}>
              Logistics Approach
            </h2>
            <p className="pgt-card-text" style={{ marginBottom: "1rem" }}>
              Our operational role centres on coordinating with authorised freight partners,
              preparing shipment documentation, supporting delivery planning and facilitating
              customs coordination as approved. Precious General Trading FZC coordinates transport
              through third-party logistics partners rather than claiming owned transport fleets.
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                fontSize: "0.875rem",
                color: "#334155",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span className="pgt-dot-green" />
                <span>Coordination with third-party freight partners</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span className="pgt-dot-green" />
                <span>Commercial &amp; shipment documentation alignment</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span className="pgt-dot-green" />
                <span>Delivery timeline planning &amp; status communication</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container">
          <h2 className="pgt-h2">Trade &amp; Delivery Information Needed</h2>
          <p className="pgt-lead" style={{ marginBottom: "1.5rem" }}>
            To assess a cross-border or domestic shipment requirement accurately, please share the
            following details when submitting an enquiry:
          </p>
          <div className="grid-6">
            {[
              "Product Details",
              "Quantity",
              "Origin",
              "Destination",
              "Preferred Delivery Terms",
              "Required Timeline",
            ].map((item) => (
              <div
                key={item}
                className="pgt-card pgt-card-body"
                style={{
                  textAlign: "center",
                  fontWeight: 700,
                  color: "#293B91",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white" style={{ textAlign: "center" }}>
        <div className="pgt-container" style={{ maxWidth: "44rem" }}>
          <h2 className="pgt-h2">Discuss Your Market or Delivery Requirement</h2>
          <p className="pgt-lead" style={{ margin: "0 auto 1.5rem" }}>
            Share the origin, destination and product details so the team can assess the enquiry.
          </p>
          <PageLink className="btn btn-royal" page="quote">
            Request a Trade Assessment
          </PageLink>
        </div>
      </section>
    </>
  );
}
