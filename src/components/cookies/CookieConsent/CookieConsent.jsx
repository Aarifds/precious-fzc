import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCookieConsent } from "@/context/CookieConsentContext.jsx";

export default function CookieConsent() {
  const {
    cookieBannerVisible,
    cookieModalOpen,
    cookiePrefs,
    setCookiePrefs,
    setCookieModalOpen,
    handleCookieChoice,
    saveCustomCookiePrefs,
  } = useCookieConsent();

  return (
    <>
      <AnimatePresence>
        {cookieBannerVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pgt-cookie-banner"
            role="region"
            aria-label="Cookie consent"
          >
            <div className="pgt-container pgt-cookie-inner">
              <div style={{ maxWidth: "48rem" }}>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    marginBottom: "0.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pgt-dot-green" />
                  <span>Cookie &amp; Privacy Preferences</span>
                </p>
                <p style={{ fontSize: "0.82rem", color: "#E2E8F0" }}>
                  We use cookies and similar technologies to operate this website and, where you
                  consent, to understand site usage and improve your experience. You can accept all
                  cookies, reject optional cookies or manage your preferences.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
                <button className="btn btn-green btn-sm" onClick={() => handleCookieChoice("all")}>
                  Accept All
                </button>
                <button
                  className="btn btn-royal btn-sm"
                  style={{ border: "1px solid rgba(255,255,255,0.25)" }}
                  onClick={() => handleCookieChoice("essential")}
                >
                  Reject Optional
                </button>
                <button
                  onClick={() => setCookieModalOpen(true)}
                  style={{
                    color: "#E2E8F0",
                    fontSize: "0.82rem",
                    textDecoration: "underline",
                    padding: "0.5rem",
                  }}
                >
                  Manage Preferences
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Preferences Modal */}
      {cookieModalOpen && (
        <div
          className="pgt-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="pgt-modal-card">
            <div className="pgt-modal-header">
              <div>
                <h3 id="cookie-modal-title" style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                  Cookie Preferences
                </h3>
                <p style={{ fontSize: "0.75rem", color: "#E2E8F0" }}>
                  Control how cookies and similar technologies are used on this site.
                </p>
              </div>
              <button
                onClick={() => setCookieModalOpen(false)}
                style={{ color: "#FFFFFF" }}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="pgt-modal-body">
              <div className="pgt-pref-box" style={{ background: "#F8FAFC" }}>
                <div>
                  <strong
                    style={{
                      fontSize: "0.875rem",
                      color: "#293B91",
                      display: "block",
                    }}
                  >
                    Strictly Necessary Cookies
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "#475569" }}>
                    Required for core site functionality, navigation security, and storing your
                    cookie consent choices.
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#293B91",
                    background: "rgba(41,59,145,0.1)",
                    padding: "0.25rem 0.55rem",
                    borderRadius: "0.35rem",
                    flexShrink: 0,
                  }}
                >
                  Always Active
                </span>
              </div>

              <label className="pgt-pref-box" style={{ cursor: "pointer" }}>
                <div>
                  <strong
                    style={{
                      fontSize: "0.875rem",
                      color: "#293B91",
                      display: "block",
                    }}
                  >
                    Preference Cookies
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "#475569" }}>
                    Allow the website to remember choices you make (such as selected enquiry routing
                    or regional settings).
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePrefs.preferences}
                  onChange={(e) =>
                    setCookiePrefs({
                      ...cookiePrefs,
                      preferences: e.target.checked,
                    })
                  }
                />
              </label>

              <label className="pgt-pref-box" style={{ cursor: "pointer" }}>
                <div>
                  <strong
                    style={{
                      fontSize: "0.875rem",
                      color: "#293B91",
                      display: "block",
                    }}
                  >
                    Analytics Cookies
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "#475569" }}>
                    Help us understand site usage in aggregate once approved analytics tools are
                    configured. Disabled until consent is given.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePrefs.analytics}
                  onChange={(e) =>
                    setCookiePrefs({
                      ...cookiePrefs,
                      analytics: e.target.checked,
                    })
                  }
                />
              </label>
            </div>
            <div className="pgt-modal-footer">
              <button
                className="btn btn-outline-royal btn-sm"
                onClick={() => handleCookieChoice("essential")}
              >
                Reject Optional
              </button>
              <button className="btn btn-royal btn-sm" onClick={saveCustomCookiePrefs}>
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
