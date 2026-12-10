"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import CategoryIcon from "@/components/common/CategoryIcon/CategoryIcon.jsx";
import { CATEGORIES } from "@/data/categories.js";

export default function CategoriesPreview() {
  return (
    <section className="pgt-section bg-slate">
      <div className="pgt-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.25rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <span className="pgt-eyebrow eyebrow-green">Trading Portfolio</span>
            <h2 className="pgt-h2">Explore Our Trading Categories</h2>
            <p className="pgt-lead">
              Discover the product areas and trading solutions that Precious General Trading FZC
              offers. Category information will be updated as the company’s approved portfolio is
              confirmed.
            </p>
          </div>
          <PageLink className="btn btn-outline-royal" page="categories">
            <span>View All Categories</span>
            <ArrowRight size={16} />
          </PageLink>
        </div>

        <div className="grid-4">
          {CATEGORIES.map((cat) => (
            <motion.article
              key={cat.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="pgt-card"
            >
              <div>
                <div className="pgt-card-img-wrap">
                  <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
                  <span className="pgt-badge-float">Placeholder</span>
                </div>
                <div className="pgt-card-body">
                  <div className="pgt-icon-box" style={{ backgroundColor: cat.accentColor }}>
                    <CategoryIcon type={cat.iconType} />
                  </div>
                  <h3 className="pgt-card-title">{cat.name}</h3>
                  <p className="pgt-card-text">{cat.shortDesc}</p>
                </div>
              </div>
              <div className="pgt-card-footer">
                <PageLink
                  page="offering-detail"
                  offeringId={cat.id}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#293B91",
                  }}
                >
                  <span>View Details</span>
                  <ArrowRight size={15} />
                </PageLink>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
