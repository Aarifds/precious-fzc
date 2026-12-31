import { Globe, MapPin } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink";
import { GCC_MARKETS, GLOBAL_MARKETS } from "@/data/industries";

export default function MarketsTeaser() {
  return (
    <section className="pgt-section bg-slate">
      <div className="pgt-container">
        <div className="pgt-split-banner">
          <div className="pgt-split-banner-content">
            <span className="pgt-eyebrow" style={{ color: "#ffffff" }}>
              Markets Served Worldwide
            </span>
            <h2>Anchored in the GCC - Connected Globally</h2>
            <p>
              Operating from the UAE to move cargo across all GCC nations while
              linking direct container corridors worldwide.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "0.5rem",
              }}
            >
              {GCC_MARKETS.map((market) => (
                <span
                  key={market}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    padding: "0.35rem 0.7rem",
                    borderRadius: "4px",
                    background: "#279b45",
                    color: "#ffffff",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                  }}
                >
                  <MapPin size={13} /> {market}
                </span>
              ))}
            </div>
            <div style={{ marginTop: "1rem" }}>
              <PageLink href="/markets" className="btn btn-white btn-sm">
                View All Markets
              </PageLink>
            </div>
          </div>

          <div
            className="pgt-split-banner-content"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <h3>International Corridors</h3>
            <ul
              style={{
                listStyle: "none",
                display: "grid",
                gap: "0.75rem",
                marginTop: "0.5rem",
              }}
            >
              {GLOBAL_MARKETS.map((corridor) => (
                <li
                  key={corridor}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Globe size={16} /> {corridor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
