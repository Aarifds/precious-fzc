import { ArrowRight, Globe, Recycle, ShieldCheck, Ship } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink";

export default function HeroSection() {
  return (
    <section className="pgt-hero">
      <img
        src="/hero-bg-recycling.jpeg"
        alt=""
        aria-hidden="true"
        className="pgt-hero-bg-img"
      />
      <div className="pgt-container pgt-hero-grid">
        <div>
          <span className="pgt-pill">GCC Hub &bull; Worldwide Trade</span>
          <h1 className="pgt-hero-title">
            Industrial Recycling &amp;{" "}
            <span className="text-emerald-accent">Import / Export Trading</span>
          </h1>
          <p className="pgt-hero-copy">
            Precious General Trading FZC connects suppliers and industrial
            buyers across the GCC and global markets through commodity trading,
            recycling recovery, sourcing, general merchandise, and industrial
            supplies.
          </p>
          <div className="pgt-btn-group">
            <PageLink href="/quote" className="btn btn-green">
              Request Trade Quote <ArrowRight size={17} />
            </PageLink>
            <PageLink href="/markets" className="btn btn-white">
              Markets Served
            </PageLink>
          </div>
        </div>

        <aside className="pgt-hero-card">
          <div className="pgt-hero-card-body">
            <h2 className="pgt-hero-card-title">Core Focus Areas</h2>
            <ul className="pgt-hero-focus-list">
              <li>
                <Recycle size={18} className="pgt-hero-icon-green" />
                <span>Graded Recycling &amp; Material Recovery</span>
              </li>
              <li>
                <Ship size={18} className="pgt-hero-icon-ocean" />
                <span>Global Import &amp; Export Trading</span>
              </li>

              <li>
                <Globe size={18} className="pgt-hero-icon-royal" />
                <span>GCC Primary Hub &amp; Worldwide Reach</span>
              </li>
              <li>
                <ShieldCheck size={18} className="pgt-hero-icon-green" />
                <span>Sourcing, Merchandise &amp; Industrial Supply</span>
              </li>
            </ul>
          </div>
          <div className="pgt-hero-card-footer">
            <span className="pgt-hero-card-meta">
              UAE &bull; GCC &bull; Global Corridors
            </span>
            <div className="pgt-brand-dots" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
