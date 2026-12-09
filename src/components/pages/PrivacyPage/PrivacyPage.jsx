import { Info } from "lucide-react";
import { useCookieConsent } from "@/context/CookieConsentContext.jsx";

export default function PrivacyPage() {
  const { openPreferences } = useCookieConsent();

  return (
    <>
      <section className="pgt-hero">
        <div className="pgt-container" style={{ position: "relative", zIndex: 2 }}>
          <span className="pgt-eyebrow eyebrow-emerald">Governance &amp; Transparency</span>
          <h1 className="pgt-hero-title">Privacy &amp; Cookies Policy</h1>
          <p className="pgt-hero-copy">
            This page explains what personal information the website collects, why it is used, how
            it is protected and how cookies are handled.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-white">
        <div className="pgt-container" style={{ maxWidth: "56rem" }}>
          <div className="pgt-notice-banner">
            <Info size={20} color="#1670AB" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: "#293B91" }}>Legal &amp; Compliance Review Notice:</strong>{" "}
              This outline is provided for website planning purposes and is not final legal advice.
              Before launch, this policy must be completed and approved by Precious General Trading
              FZC’s legal/privacy reviewer based on actual website technology, data flows, hosting,
              analytics, forms and applicable jurisdictions.
            </div>
          </div>

          <h2 className="pgt-h2" style={{ marginBottom: "1rem" }}>
            Privacy Policy — Structured Outline
          </h2>
          <div className="grid-2" style={{ gap: "0.875rem", marginBottom: "2.5rem" }}>
            {[
              "1. Introduction and Company Identity",
              "2. Information Collected (contact details submitted through forms, enquiry content and technical website data)",
              "3. Purposes of Processing",
              "4. Legal Basis Where Applicable",
              "5. Sharing with Service Providers or Other Recipients",
              "6. International Transfers, If Any",
              "7. Retention Periods",
              "8. Security Measures",
              "9. Individual Rights and How to Exercise Them",
              "10. Children’s Privacy, If Relevant",
              "11. Policy Updates",
              "12. Contact Details for Privacy Enquiries",
            ].map((sec) => (
              <div
                key={sec}
                className="pgt-placeholder-light"
                style={{
                  fontWeight: 600,
                  color: "#293B91",
                  fontSize: "0.85rem",
                }}
              >
                {sec}
              </div>
            ))}
          </div>

          <h2 className="pgt-h2" style={{ marginBottom: "0.75rem" }}>
            Cookies Policy — Structured Outline
          </h2>
          <p className="pgt-lead" style={{ marginBottom: "1rem" }}>
            Cookies and similar technologies are small files stored on your browser to ensure
            essential website operation and, where consented, to support site preferences and
            aggregate analytics. Non-essential tracking technologies are never loaded prior to
            obtaining required visitor consent.
          </p>
          <div style={{ marginBottom: "2rem" }}>
            <button className="btn btn-royal btn-sm" onClick={() => openPreferences()}>
              Manage Cookie Preferences
            </button>
          </div>

          <div className="pgt-placeholder-light">
            <h3 style={{ color: "#293B91", marginBottom: "0.35rem" }}>Privacy Contact</h3>
            <p style={{ fontSize: "0.875rem", color: "#475569" }}>
              For privacy-related questions or requests regarding your personal information,
              contact:{" "}
              <span className="pgt-mono" style={{ color: "#293B91" }}>
                [Approved Privacy Contact Email]
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
