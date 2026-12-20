"use client";

import { ShieldCheck } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function CapabilitiesPage() {
  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container pgt-hero-grid">
          <div>
            <span className="pgt-eyebrow eyebrow-emerald">
              Conditional Blueprint Page &bull; Operations
            </span>
            <h1 className="pgt-hero-title">Capabilities That Support Business Requirements</h1>
            <p className="pgt-hero-copy">
              Explore the areas in which Precious General Trading FZC is equipped and authorised to
              support customers. The final content will reflect confirmed company operations.
            </p>
          </div>
          <div className="pgt-hero-card">
            <img
              src={SITE_IMAGES.capabilitiesOffice}
              alt="Commercial procurement documentation and operational planning"
            />
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container">
          <h2 className="pgt-h2" style={{ marginBottom: "1.5rem" }}>
            Capability Areas
          </h2>
          <div className="grid-3">
            {[
              {
                title: "Product Sourcing",
                desc: "Identifying suitable products aligned with customer specifications and commercial parameters.",
              },
              {
                title: "Supplier Coordination",
                desc: "Communicating with verified suppliers to align product readiness, packaging and commercial terms.",
              },
              {
                title: "Procurement Support",
                desc: "Assisting business buyers in structuring commercial enquiries and evaluating sourcing options.",
              },
              {
                title: "Order Coordination",
                desc: "Monitoring order milestones from commercial agreement through dispatch readiness.",
              },
              {
                title: "Documentation Support",
                desc: "Preparing and coordinating standard commercial and trade documentation as applicable.",
              },
              {
                title: "Logistics Coordination",
                desc: "Coordinating shipment schedules with authorised third-party freight and logistics providers.",
              },
              {
                title: "Customer Service",
                desc: "Maintaining clear, responsive communication before, during and after order fulfilment.",
              },
            ].map((mod, idx) => (
              <div
                key={mod.title}
                className="pgt-card-body"
                style={{
                  background: "#F8FAFC",
                  borderRadius: "0.75rem",
                  border: "1px solid #E2E8F0",
                }}
              >
                <span className="pgt-mono" style={{ color: "#1670AB", fontWeight: 700 }}>
                  0{idx + 1}
                </span>
                <h3 className="pgt-card-title" style={{ marginTop: "0.35rem" }}>
                  {mod.title}
                </h3>
                <p className="pgt-card-text">{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container">
          <h2 className="pgt-h2" style={{ marginBottom: "1.5rem" }}>
            How We Work
          </h2>
          <div className="grid-5" style={{ marginBottom: "2rem" }}>
            {[
              "Requirement review",
              "Feasibility and sourcing review",
              "Proposal and commercial alignment",
              "Order coordination",
              "Follow-up",
            ].map((step, i) => (
              <div key={step} className="pgt-card pgt-card-body">
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#279B45",
                    textTransform: "uppercase",
                  }}
                >
                  Stage {i + 1}
                </span>
                <p
                  style={{
                    fontWeight: 700,
                    color: "#293B91",
                    marginTop: "0.5rem",
                    textTransform: "capitalize",
                  }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div
            className="pgt-card-body"
            style={{
              background: "#FFFFFF",
              borderRadius: "0.75rem",
              border: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
            }}
          >
            <div className="pgt-icon-box" style={{ backgroundColor: "#293B91", flexShrink: 0 }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="pgt-card-title">Licences, Certifications &amp; Verification</h3>
              <p className="pgt-card-text">
                Approved licences, certifications, facilities, equipment, team expertise or
                documented case studies will be displayed here only where verified and current.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white" style={{ textAlign: "center" }}>
        <div className="pgt-container" style={{ maxWidth: "44rem" }}>
          <h2 className="pgt-h2">Tell Us What You Need</h2>
          <p className="pgt-lead" style={{ margin: "0 auto 1.5rem" }}>
            Share your requirement and our team can advise whether it falls within our confirmed
            capabilities.
          </p>
          <PageLink className="btn btn-royal" page="quote">
            Submit an Enquiry
          </PageLink>
        </div>
      </section>
    </>
  );
}
