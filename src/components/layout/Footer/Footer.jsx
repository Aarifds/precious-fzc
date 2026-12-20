"use client";

import { MapPin, Mail, Phone, Clock } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import CompanyLogo from "@/components/common/CompanyLogo/CompanyLogo.jsx";
import { CATEGORIES } from "@/data/categories.js";

export default function Footer() {
  return (
    <footer className="pgt-footer">
      <div className="pgt-color-strip">
        <div style={{ background: "#293B91" }} />
        <div style={{ background: "#279B45" }} />
        <div style={{ background: "#1670AB" }} />
        <div style={{ background: "#999999" }} />
      </div>

      <div className="pgt-container pgt-footer-grid">
        <div>
          <div className="pgt-footer-logo-box">
            <CompanyLogo />
          </div>
          <p
            style={{
              fontSize: "0.875rem",
              marginBottom: "1rem",
              maxWidth: "22rem",
            }}
          >
            Connecting businesses, suppliers and markets through professional
            trading solutions, sourcing opportunities and long-term commercial
            relationships.
          </p>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.72rem",
              color: "#6EE7B7",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "0.35rem 0.65rem",
              borderRadius: "0.4rem",
            }}
          >
            <span className="pgt-dot-green" />
            <span>
              [Approved Company Summary &amp; Licence Details Pending]
            </span>
          </span>
        </div>

        <div>
          <h3 className="pgt-footer-h3">Navigation</h3>
          <ul className="pgt-footer-list">
            <li>
              <PageLink page="home">Home</PageLink>
            </li>
            <li>
              <PageLink page="about">About the Company</PageLink>
            </li>
            <li>
              <PageLink page="categories">Trading Categories</PageLink>
            </li>
            <li>
              <PageLink page="quote">Request a Quote</PageLink>
            </li>
            <li>
              <PageLink page="contact">Contact</PageLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="pgt-footer-h3">Portfolio &amp; Operations</h3>
          <ul className="pgt-footer-list">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <PageLink page="offering-detail" offeringId={c.id}>
                  {c.name}
                </PageLink>
              </li>
            ))}
            <li
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "0.4rem",
              }}
            >
              <PageLink page="capabilities">Capabilities</PageLink>
            </li>
            <li>
              <PageLink page="industries">Industries Served</PageLink>
            </li>
            <li>
              <PageLink page="markets">Markets &amp; Logistics</PageLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="pgt-footer-h3">Contact Information</h3>
          <ul className="pgt-footer-list">
            <li className="pgt-footer-contact-item">
              <MapPin
                size={16}
                color="#279B45"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span className="pgt-mono">
                Ajman Free Zone - Ajman - United Arab Emirates
              </span>
            </li>
            <li className="pgt-footer-contact-item">
              <Mail
                size={16}
                color="#1670AB"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span className="pgt-mono">[Approved Company Email]</span>
            </li>
            <li className="pgt-footer-contact-item">
              <Phone
                size={16}
                color="#279B45"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span className="pgt-mono">[Approved Phone Number]</span>
            </li>
            <li className="pgt-footer-contact-item">
              <Clock
                size={16}
                color="#1670AB"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span className="pgt-mono">[Approved Working Hours]</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pgt-container pgt-footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Precious General Trading FZC. All
          rights reserved.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
          <PageLink page="privacy" style={{ color: "#94A3B8" }}>
            Privacy &amp; Cookies Policy
          </PageLink>
        </div>
      </div>
    </footer>
  );
}
