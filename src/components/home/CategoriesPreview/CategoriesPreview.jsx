import { ArrowRight } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink";
import { PRIMARY_CATEGORIES, SECONDARY_CATEGORIES } from "@/data/categories";

export default function CategoriesPreview() {
  return (
    <section className="pgt-section bg-white">
      <div className="pgt-container">
        <span className="pgt-eyebrow eyebrow-ocean">Core Divisions</span>
        <h2 className="pgt-h2">Structured for Recurring Cross-Border Supply</h2>
        <p className="pgt-lead">
          Focused on import/export execution and recycling recovery, backed by
          dedicated sourcing, merchandise, and industrial supply divisions.
        </p>

        <div className="grid-2" style={{ marginTop: "2rem" }}>
          {PRIMARY_CATEGORIES.map((cat) => (
            <article key={cat.id} className="pgt-card">
              <div className="pgt-card-body">
                <span className="pgt-eyebrow eyebrow-green">{cat.badge}</span>
                <h3 className="pgt-card-title">{cat.title}</h3>
                <p className="pgt-card-text">{cat.summary}</p>
                <ul
                  style={{
                    marginTop: "0.9rem",
                    paddingLeft: "1.1rem",
                    color: "var(--brand-slate-gray)",
                  }}
                >
                  {cat.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>
              <div className="pgt-card-footer">
                <PageLink
                  href={`/categories/${cat.id}`}
                  className="btn btn-sm btn-outline-royal"
                >
                  View Details <ArrowRight size={15} />
                </PageLink>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "3rem" }}>
          <span className="pgt-eyebrow">Additional Divisions</span>
          <div className="grid-3" style={{ marginTop: "1rem" }}>
            {SECONDARY_CATEGORIES.map((cat) => (
              <article key={cat.id} className="pgt-card">
                <div className="pgt-card-body">
                  <span className="pgt-eyebrow eyebrow-ocean">{cat.badge}</span>
                  <h3 className="pgt-card-title">{cat.title}</h3>
                  <p className="pgt-card-text">{cat.summary}</p>
                </div>
                <div className="pgt-card-footer">
                  <PageLink
                    href={`/categories/${cat.id}`}
                    className="btn btn-sm btn-outline-ocean"
                  >
                    Explore <ArrowRight size={15} />
                  </PageLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
