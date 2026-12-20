"use client";

import { Eye, Zap } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function AboutPage() {
  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container" style={{ position: "relative", zIndex: 2 }}>
          <span className="pgt-eyebrow eyebrow-emerald">About the Company</span>
          <h1 className="pgt-hero-title">
            Building Connections.{" "}
            <span className="text-emerald-accent">Creating Possibilities.</span>
          </h1>
          <p className="pgt-hero-copy">
            Precious General Trading FZC is built around the belief that strong business
            relationships create lasting opportunities. We aim to connect businesses, suppliers and
            markets through professional service and a commitment to long-term partnerships.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container grid-2" style={{ alignItems: "center" }}>
          <div>
            <span className="pgt-eyebrow eyebrow-ocean">Company Overview</span>
            <h2 className="pgt-h2">Who We Are</h2>
            <p className="pgt-lead">
              Precious General Trading FZC is a business-oriented trading company focused on
              connecting commercial opportunities with market requirements. We seek to build
              relationships through professionalism, transparency and a customer-focused approach.
            </p>
          </div>
          <div className="pgt-card">
            <img
              src={SITE_IMAGES.aboutMeeting}
              alt="Corporate business team collaborating on international trade strategy"
              style={{
                width: "100%",
                height: "17rem",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container grid-2">
          <div className="pgt-card pgt-card-body" style={{ borderTop: "4px solid #293B91" }}>
            <div className="pgt-icon-box" style={{ backgroundColor: "#293B91" }}>
              <Eye size={20} />
            </div>
            <span className="pgt-eyebrow eyebrow-ocean">Our Vision</span>
            <h2 className="pgt-card-title" style={{ fontSize: "1.4rem" }}>
              A Vision Beyond Boundaries
            </h2>
            <p className="pgt-card-text">
              To become a respected and trusted name in trading by building sustainable business
              relationships, exploring new opportunities and connecting markets through integrity
              and professional service.
            </p>
          </div>

          <div className="pgt-card pgt-card-body" style={{ borderTop: "4px solid #279B45" }}>
            <div className="pgt-icon-box" style={{ backgroundColor: "#279B45" }}>
              <Zap size={20} />
            </div>
            <span className="pgt-eyebrow eyebrow-green">Our Mission</span>
            <h2 className="pgt-card-title" style={{ fontSize: "1.4rem" }}>
              Turning Business Opportunities into Lasting Value
            </h2>
            <p className="pgt-card-text">
              Our mission is to understand customer requirements, explore suitable trading and
              sourcing opportunities, and develop dependable relationships with customers, suppliers
              and business partners.
            </p>
          </div>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container">
          <div style={{ marginBottom: "2.25rem" }}>
            <span className="pgt-eyebrow eyebrow-ocean">Core Values</span>
            <h2 className="pgt-h2">Principles That Guide Our Work</h2>
          </div>
          <div className="grid-3">
            {[
              {
                title: "Integrity",
                desc: "Communicate honestly and transparently.",
                color: "#293B91",
              },
              {
                title: "Trust",
                desc: "Build confidence through dependable practices.",
                color: "#279B45",
              },
              {
                title: "Quality",
                desc: "Focus on appropriate product and service standards.",
                color: "#1670AB",
              },
              {
                title: "Partnership",
                desc: "Value mutual respect and collaboration.",
                color: "#999999",
              },
              {
                title: "Growth",
                desc: "Remain open to learning and new opportunities.",
                color: "#279B45",
              },
              {
                title: "Customer Focus",
                desc: "Listen carefully and respond professionally.",
                color: "#293B91",
              },
            ].map((val, i) => (
              <div
                key={val.title}
                className="pgt-card-body"
                style={{
                  background: "#F8FAFC",
                  borderRadius: "0.75rem",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  <h3 className="pgt-card-title" style={{ marginBottom: 0 }}>
                    {val.title}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      backgroundColor: val.color,
                      padding: "0.15rem 0.5rem",
                      borderRadius: "0.3rem",
                    }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <p className="pgt-card-text">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container grid-2">
          <div>
            <span className="pgt-eyebrow eyebrow-ocean">Business Philosophy</span>
            <h2 className="pgt-h2">Business Is Built on Relationships</h2>
            <p className="pgt-card-text" style={{ fontSize: "0.975rem" }}>
              We believe successful trading goes beyond individual transactions. It requires
              understanding, communication, reliability and a shared commitment to business goals.
              We value each relationship and aim to create mutual, long-term value.
            </p>
          </div>
          <div>
            <span className="pgt-eyebrow eyebrow-green">Our Commitment</span>
            <h2 className="pgt-h2">Committed to Delivering Value</h2>
            <p className="pgt-card-text" style={{ fontSize: "0.975rem" }}>
              We aim to respond professionally, communicate clearly, understand requirements and
              continuously improve the way we work.
            </p>
          </div>
        </div>
      </section>

      <section
        className="pgt-section"
        style={{
          background: "#293B91",
          color: "#FFFFFF",
          textAlign: "center",
        }}
      >
        <div className="pgt-container" style={{ maxWidth: "48rem" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              marginBottom: "0.875rem",
            }}
          >
            Let’s Build Something Valuable Together.
          </h2>
          <p style={{ color: "#E2E8F0", marginBottom: "1.75rem" }}>
            If you are exploring a trading opportunity or looking for a business connection, we
            welcome your enquiry.
          </p>
          <div className="pgt-btn-group" style={{ justifyContent: "center" }}>
            <PageLink className="btn btn-green" page="categories">
              Explore Trading Categories
            </PageLink>
            <PageLink className="btn btn-white" page="contact">
              Get in Touch
            </PageLink>
          </div>
        </div>
      </section>
    </>
  );
}
