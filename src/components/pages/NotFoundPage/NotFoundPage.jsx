"use client";

import PageLink from "@/components/common/PageLink/PageLink.jsx";

export default function NotFoundPage() {
  return (
    <section className="pgt-section bg-slate" style={{ textAlign: "center", padding: "5.5rem 0" }}>
      <div className="pgt-container" style={{ maxWidth: "42rem" }}>
        <div
          style={{
            width: "5rem",
            height: "5rem",
            borderRadius: "1rem",
            background: "#293B91",
            borderBottom: "4px solid #279B45",
            color: "#FFFFFF",
            fontSize: "1.5rem",
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.5rem",
          }}
        >
          404
        </div>
        <h1 className="pgt-h2" style={{ fontSize: "2.25rem" }}>
          We Couldn’t Find That Page
        </h1>
        <p className="pgt-lead" style={{ margin: "0 auto 1.75rem" }}>
          The page you are looking for may have moved, been updated or is no longer available. Let’s
          help you find what you need.
        </p>
        <PageLink className="btn btn-royal" page="home">
          Return to Homepage
        </PageLink>
        <div
          style={{
            marginTop: "2rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid #E2E8F0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
            fontSize: "0.875rem",
            fontWeight: 600,
          }}
        >
          <PageLink page="about" style={{ color: "#293B91" }}>
            About the Company
          </PageLink>
          <span style={{ color: "#CBD5E1" }}>|</span>
          <PageLink page="categories" style={{ color: "#293B91" }}>
            Trading Categories
          </PageLink>
          <span style={{ color: "#CBD5E1" }}>|</span>
          <PageLink page="quote" style={{ color: "#293B91" }}>
            Request a Quote
          </PageLink>
          <span style={{ color: "#CBD5E1" }}>|</span>
          <PageLink page="contact" style={{ color: "#293B91" }}>
            Contact
          </PageLink>
        </div>
      </div>
    </section>
  );
}
