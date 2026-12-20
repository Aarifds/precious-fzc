"use client";

import { motion } from "framer-motion";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { SITE_IMAGES } from "@/data/images.js";

export default function HeroSection() {
  return (
    <section className="pgt-hero">
      <img
        src={SITE_IMAGES.heroPort}
        alt="International maritime trade terminal and logistics hub"
        className="pgt-hero-bg-img"
      />
      <div className="pgt-container pgt-hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="pgt-pill">
            <span className="pgt-dot-green" />
            <span>Precious General Trading FZC</span>
          </div>
          <h1 className="pgt-hero-title">
            Connecting Markets. <span className="text-emerald-accent">Creating Opportunities.</span>
          </h1>
          <p className="pgt-hero-copy">
            Precious General Trading FZC aims to connect businesses, suppliers and markets through
            professional trading solutions, sourcing opportunities and long-term commercial
            relationships.
          </p>
          <div className="pgt-btn-group">
            <PageLink className="btn btn-green" page="about">
              Explore Our Business
            </PageLink>
            <PageLink className="btn btn-white" page="quote">
              Request a Quote
            </PageLink>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="pgt-hero-card"
        >
          <img
            src={SITE_IMAGES.heroPort}
            alt="Global trade shipping containers and commercial supply chain"
          />
          <div className="pgt-hero-card-footer">
            <div>
              <div
                style={{
                  fontWeight: 700,
                  color: "#293B91",
                  fontSize: "0.925rem",
                }}
              >
                Commercial Trade &amp; Sourcing
              </div>
              <div style={{ fontSize: "0.78rem", color: "#64748B" }}>
                Professional B2B procurement &amp; market connections
              </div>
            </div>
            <div className="pgt-brand-dots">
              <span style={{ background: "#293B91" }} />
              <span style={{ background: "#279B45" }} />
              <span style={{ background: "#1670AB" }} />
              <span style={{ background: "#999999" }} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
