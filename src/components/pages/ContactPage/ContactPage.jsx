"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";

export default function ContactPage({ initialSubject = "General Enquiry" }) {
  const selectedInitialSubject = initialSubject;
  const [contactRoute, setContactRoute] = useState(
    selectedInitialSubject || "General Enquiry",
  );
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactErrors, setContactErrors] = useState({});
  const [contactValues, setContactValues] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: selectedInitialSubject,
    message: "",
    consent: false,
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactValues.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValues.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!contactValues.subject.trim()) errs.subject = "Please enter a subject.";
    if (!contactValues.message.trim())
      errs.message = "Please enter your message.";
    if (!contactValues.consent)
      errs.consent = "Please accept the privacy notice to submit.";

    setContactErrors(errs);
    if (Object.keys(errs).length === 0) {
      setContactSubmitted(true);
    }
  };

  return (
    <>
      <section className="pgt-hero">
        <div
          className="pgt-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <span className="pgt-eyebrow eyebrow-emerald">Contact Us</span>
          <h1 className="pgt-hero-title">Let’s Start a Conversation</h1>
          <p className="pgt-hero-copy">
            Have a question, business proposal or product requirement? Contact
            Precious General Trading FZC and tell us how we can assist.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container pgt-form-layout">
          <div className="pgt-form-card">
            <h2
              style={{
                fontSize: "1.25rem",
                color: "#293B91",
                marginBottom: "0.35rem",
              }}
            >
              Send a Message
            </h2>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#475569",
                marginBottom: "1.25rem",
              }}
            >
              Select an enquiry route below so your message reaches the
              appropriate team inbox.
            </p>

            {/* Enquiry Routing
            <div className="pgt-form-grid" style={{ marginBottom: "1.5rem" }}>
              {[
                "General Enquiry",
                "Product/Sourcing Enquiry",
                "Supplier Partnership",
                "Other Business Proposal",
              ].map((route) => {
                const active = contactRoute === route;
                return (
                  <button
                    key={route}
                    type="button"
                    onClick={() => {
                      setContactRoute(route);
                      setContactValues((prev) => ({
                        ...prev,
                        subject: route,
                      }));
                    }}
                    style={{
                      textAlign: "left",
                      padding: "0.65rem 0.875rem",
                      borderRadius: "0.5rem",
                      border: active ? "1px solid #293B91" : "1px solid #CBD5E1",
                      background: active ? "#293B91" : "#F8FAFC",
                      color: active ? "#FFFFFF" : "#334155",
                      fontSize: "0.825rem",
                      fontWeight: 600,
                    }}
                  >
                    {route}
                  </button>
                );
              })}
            </div> */}

            {/* Enquiry Type Selection */}
            <div className="pgt-field" style={{ marginBottom: "1.5rem" }}>
              <label className="pgt-label">
                Enquiry Type <span className="pgt-req">*</span>
              </label>

              <select
                className="pgt-input"
                value={contactRoute}
                onChange={(e) => {
                  const value = e.target.value;

                  setContactValues((prev) => ({
                    ...prev,
                    subject: value,
                  }));

                  setContactRoute(value);
                }}
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Product/Sourcing Enquiry">
                  Product/Sourcing Enquiry
                </option>
                <option value="Supplier Partnership">
                  Supplier Partnership
                </option>
                <option value="Other Business Proposal">
                  Other Business Proposal
                </option>
              </select>
            </div>

            {contactSubmitted ? (
              <div className="pgt-success-box">
                <h3 style={{ color: "#293B91" }}>Message Received</h3>
                <p style={{ fontSize: "0.875rem", color: "#334155" }}>
                  Thank you for contacting Precious General Trading FZC. Your
                  enquiry has been routed under <strong>{contactRoute}</strong>{" "}
                  and our team will respond using the details provided.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.15rem",
                }}
              >
                <div className="pgt-form-grid">
                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="c-name">
                      Name <span className="pgt-req">*</span>
                    </label>
                    <input
                      id="c-name"
                      className="pgt-input"
                      type="text"
                      placeholder="Your name"
                      value={contactValues.name}
                      onChange={(e) =>
                        setContactValues({
                          ...contactValues,
                          name: e.target.value,
                        })
                      }
                    />
                    {contactErrors.name && (
                      <span className="pgt-error-msg">
                        {contactErrors.name}
                      </span>
                    )}
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="c-email">
                      Email <span className="pgt-req">*</span>
                    </label>
                    <input
                      id="c-email"
                      className="pgt-input"
                      type="email"
                      placeholder="name@company.com"
                      value={contactValues.email}
                      onChange={(e) =>
                        setContactValues({
                          ...contactValues,
                          email: e.target.value,
                        })
                      }
                    />
                    {contactErrors.email && (
                      <span className="pgt-error-msg">
                        {contactErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="c-company">
                      Company (optional)
                    </label>
                    <input
                      id="c-company"
                      className="pgt-input"
                      type="text"
                      placeholder="Company name"
                      value={contactValues.company}
                      onChange={(e) =>
                        setContactValues({
                          ...contactValues,
                          company: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="c-phone">
                      Phone (optional)
                    </label>
                    <input
                      id="c-phone"
                      className="pgt-input"
                      type="tel"
                      placeholder="+000 00 000 0000"
                      value={contactValues.phone}
                      onChange={(e) =>
                        setContactValues({
                          ...contactValues,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="pgt-field">
                  <label className="pgt-label" htmlFor="c-subject">
                    Subject <span className="pgt-req">*</span>
                  </label>
                  <input
                    id="c-subject"
                    className="pgt-input"
                    type="text"
                    value={contactValues.subject}
                    onChange={(e) =>
                      setContactValues({
                        ...contactValues,
                        subject: e.target.value,
                      })
                    }
                  />
                  {contactErrors.subject && (
                    <span className="pgt-error-msg">
                      {contactErrors.subject}
                    </span>
                  )}
                </div>

                <div className="pgt-field">
                  <label className="pgt-label" htmlFor="c-message">
                    Message <span className="pgt-req">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    className="pgt-textarea"
                    rows={4}
                    placeholder="How can Precious General Trading FZC assist you?"
                    value={contactValues.message}
                    onChange={(e) =>
                      setContactValues({
                        ...contactValues,
                        message: e.target.value,
                      })
                    }
                  />
                  {contactErrors.message && (
                    <span className="pgt-error-msg">
                      {contactErrors.message}
                    </span>
                  )}
                </div>

                <div className="pgt-field">
                  <label
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.625rem",
                      fontSize: "0.8rem",
                      color: "#475569",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={contactValues.consent}
                      onChange={(e) =>
                        setContactValues({
                          ...contactValues,
                          consent: e.target.checked,
                        })
                      }
                      style={{ marginTop: "0.2rem" }}
                    />
                    <span>
                      I consent to Precious General Trading FZC processing my
                      contact details to respond to this message in line with
                      the{" "}
                      <PageLink
                        type="button"
                        page="privacy"
                        style={{
                          color: "#293B91",
                          fontWeight: 600,
                          textDecoration: "underline",
                        }}
                      >
                        Privacy &amp; Cookies Policy
                      </PageLink>
                      . <span className="pgt-req">*</span>
                    </span>
                  </label>
                  {contactErrors.consent && (
                    <span className="pgt-error-msg">
                      {contactErrors.consent}
                    </span>
                  )}
                </div>

                <div>
                  <button type="submit" className="btn btn-royal">
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Verified Contact Placeholders & Map Placeholder */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            <div className="pgt-form-card" style={{ padding: "1.75rem" }}>
              <h2
                style={{
                  fontSize: "1.2rem",
                  color: "#293B91",
                  marginBottom: "0.35rem",
                }}
              >
                Contact Information
              </h2>
              <p
                style={{
                  fontSize: "0.78rem",
                  color: "#64748B",
                  marginBottom: "1rem",
                }}
              >
                Only verified details approved by management will be published
                below.
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                {[
                  {
                    label: "Office Address",
                    val: "Ajman Free Zone - Ajman - United Arab Emirates",
                  },
                  { label: "Email", val: "[Approved Company Email]" },
                  {
                    label: "Telephone",
                    val: "[Approved Phone Number]",
                  },
                  {
                    label: "Business Hours",
                    val: (
                      <>
                        Mon – Fri: 09:00 – 17:00
                        <br />
                        Sat: 09:00 – 13:00
                      </>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label} className="pgt-placeholder-light">
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        color: "#1670AB",
                      }}
                    >
                      {item.label}
                    </span>
                    <span className="pgt-mono" style={{ color: "#293B91" }}>
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pgt-form-card" style={{ padding: "1.5rem" }}>
              <h3
                style={{
                  fontSize: "1rem",
                  color: "#293B91",
                  marginBottom: "0.75rem",
                }}
              >
                Map &amp; Directions
              </h3>
              <div
                style={{
                  background: "#F1F5F9",
                  border: "1px dashed #999999",
                  borderRadius: "0.75rem",
                  padding: "1.75rem 1rem",
                  textAlign: "center",
                  fontSize: "0.8rem",
                  color: "#475569",
                }}
              >
                <MapPin
                  size={26}
                  color="#1670AB"
                  style={{ margin: "0 auto 0.5rem" }}
                />
                <p>
                  Interactive map embed will be enabled once the public office
                  location is confirmed and approved for display.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
