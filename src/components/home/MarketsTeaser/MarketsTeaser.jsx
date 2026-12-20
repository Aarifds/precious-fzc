"use client";

import { ArrowRight } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function MarketsTeaser() {
  return (
    <section className="pgt-section bg-white">
      <div className="pgt-container">
        <div className="pgt-split-banner">
          <div className="pgt-split-banner-content">
            <span className="pgt-eyebrow eyebrow-emerald">Markets &amp; Logistics</span>
            <h2
              style={{
                fontSize: "1.85rem",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              Connecting Businesses Across Borders
            </h2>
            <p style={{ color: "#E2E8F0", fontSize: "0.975rem" }}>
              We see international trade as an opportunity to create connections, strengthen
              partnerships and support business growth. Specific operating markets, routes and
              logistics arrangements will be published upon management confirmation.
            </p>
            <div>
              <PageLink className="btn btn-green" page="markets">
                <span>Explore Markets &amp; Logistics</span>
                <ArrowRight size={16} />
              </PageLink>
            </div>
          </div>
          <img
            src={SITE_IMAGES.marketsFreight}
            alt="Cargo ship and international freight logistics"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
