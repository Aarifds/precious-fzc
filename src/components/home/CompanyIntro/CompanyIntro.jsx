"use client";

import { ArrowRight } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function CompanyIntro() {
  return (
    <section className="pgt-section bg-white">
      <div className="pgt-container grid-2" style={{ alignItems: "center" }}>
        <div>
          <span className="pgt-eyebrow eyebrow-ocean">Company Introduction</span>
          <h2 className="pgt-h2">Beyond Borders, Beyond Expectations.</h2>
          <p className="pgt-lead" style={{ marginBottom: "1.5rem" }}>
            We believe successful trade begins with trust, transparency and strong relationships.
            Our approach is centred on understanding business requirements, exploring suitable
            opportunities and building lasting commercial connections.
          </p>
          <PageLink className="btn btn-royal" page="about">
            <span>Discover Our Company</span>
            <ArrowRight size={17} color="#6EE7B7" />
          </PageLink>
        </div>

        <div className="pgt-card">
          <img
            src={SITE_IMAGES.handshake}
            alt="Business partners shaking hands in a commercial agreement"
            style={{
              width: "100%",
              height: "15rem",
              objectFit: "cover",
            }}
          />
          <div className="pgt-card-body">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #E2E8F0",
                paddingBottom: "0.75rem",
                marginBottom: "1rem",
              }}
            >
              <strong style={{ color: "#293B91" }}>Commercial Approach</strong>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#279B45",
                  background: "rgba(39,155,69,0.1)",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "0.35rem",
                }}
              >
                B2B Focus
              </span>
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                fontSize: "0.875rem",
                color: "#475569",
              }}
            >
              <li>
                <strong style={{ color: "#293B91" }}>01.</strong> Clear understanding of buyer
                specifications, timelines and commercial objectives.
              </li>
              <li>
                <strong style={{ color: "#1670AB" }}>02.</strong> Transparent communication across
                sourcing, quotation and order coordination.
              </li>
              <li>
                <strong style={{ color: "#279B45" }}>03.</strong> Commitment to long-term commercial
                partnerships built on reliability.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
