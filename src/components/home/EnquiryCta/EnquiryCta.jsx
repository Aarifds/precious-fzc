"use client";

import PageLink from "@/components/common/PageLink/PageLink.jsx";

export default function EnquiryCta() {
  return (
    <section className="pgt-section bg-slate" style={{ textAlign: "center" }}>
      <div className="pgt-container" style={{ maxWidth: "48rem" }}>
        <h2 className="pgt-h2">Have a Business Requirement?</h2>
        <p className="pgt-lead" style={{ margin: "0 auto 1.75rem" }}>
          Tell us what you are looking for. Our team will review your enquiry and contact you using
          the details you provide.
        </p>
        <div className="pgt-btn-group" style={{ justifyContent: "center" }}>
          <PageLink className="btn btn-royal" page="quote">
            Request a Quote
          </PageLink>
          <PageLink className="btn btn-outline-ocean" page="contact">
            Contact Us
          </PageLink>
        </div>
      </div>
    </section>
  );
}
