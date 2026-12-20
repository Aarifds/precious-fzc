"use client";

import { useState, useEffect } from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import { CATEGORIES } from "@/data/categories.js";

export default function QuotePage({ initialCategory = "" }) {
  const queryCategory = initialCategory;

  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteErrors, setQuoteErrors] = useState({});
  const [quoteValues, setQuoteValues] = useState({
    fullName: "",
    businessEmail: "",
    companyName: "",
    phoneNumber: "",
    country: "",
    category: queryCategory,
    quantity: "",
    unitOfMeasure: "",
    destination: "",
    targetDeliveryDate: "",
    enquiryDetails: "",
    consent: false,
    honeypot: "",
  });

  // Keep the selected category in step with the link that opened this page
  useEffect(() => {
    setQuoteValues((prev) => ({ ...prev, category: queryCategory }));
  }, [queryCategory]);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (quoteValues.honeypot.trim() !== "") return;

    const errs = {};
    if (!quoteValues.fullName.trim())
      errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteValues.businessEmail.trim())) {
      errs.businessEmail = "Please enter a valid business email address.";
    }
    if (!quoteValues.enquiryDetails.trim()) {
      errs.enquiryDetails = "Please describe your enquiry details.";
    }
    if (!quoteValues.consent) {
      errs.consent = "Please acknowledge the privacy notice before submitting.";
    }

    setQuoteErrors(errs);
    if (Object.keys(errs).length === 0) {
      setQuoteSubmitted(true);
    }
  };

  return (
    <>
      <section className="pgt-hero">
        <div
          className="pgt-container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <span className="pgt-eyebrow eyebrow-emerald">
            Commercial Enquiry
          </span>
          <h1 className="pgt-hero-title">Request a Quote</h1>
          <p className="pgt-hero-copy">
            Tell us about your requirement. Share the product or category,
            quantity and destination, and our team will review your enquiry.
          </p>
        </div>
      </section>

      <section className="pgt-section bg-slate">
        <div className="pgt-container pgt-form-layout">
          <div className="pgt-form-card">
            {quoteSubmitted ? (
              <div className="pgt-success-box">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <CheckCircle2 size={26} color="#279B45" />
                  <h2 style={{ fontSize: "1.25rem", color: "#293B91" }}>
                    Enquiry Submitted
                  </h2>
                </div>
                <p style={{ color: "#334155" }}>
                  Thank you for contacting Precious General Trading FZC. Your
                  enquiry has been submitted. Our team will review the
                  information and contact you using the details provided.
                </p>
                <div>
                  <button
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setQuoteValues({
                        fullName: "",
                        businessEmail: "",
                        companyName: "",
                        phoneNumber: "",
                        country: "",
                        category: "",
                        quantity: "",
                        unitOfMeasure: "",
                        destination: "",
                        targetDeliveryDate: "",
                        enquiryDetails: "",
                        consent: false,
                        honeypot: "",
                      });
                    }}
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "#293B91",
                      textDecoration: "underline",
                    }}
                  >
                    Submit another requirement
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleQuoteSubmit}
                noValidate
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                <div
                  style={{
                    borderBottom: "1px solid #F1F5F9",
                    paddingBottom: "0.75rem",
                  }}
                >
                  <h2 style={{ fontSize: "1.25rem", color: "#293B91" }}>
                    Requirement Details
                  </h2>
                  <p style={{ fontSize: "0.78rem", color: "#64748B" }}>
                    Fields marked with <span className="pgt-req">*</span> are
                    required.
                  </p>
                </div>

                <div className="pgt-form-grid">
                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-fullname">
                      Full Name <span className="pgt-req">*</span>
                    </label>
                    <input
                      id="q-fullname"
                      className="pgt-input"
                      type="text"
                      placeholder="Your full name"
                      value={quoteValues.fullName}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          fullName: e.target.value,
                        })
                      }
                    />
                    {quoteErrors.fullName && (
                      <span className="pgt-error-msg">
                        {quoteErrors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-email">
                      Business Email <span className="pgt-req">*</span>
                    </label>
                    <input
                      id="q-email"
                      className="pgt-input"
                      type="email"
                      placeholder="name@company.com"
                      value={quoteValues.businessEmail}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          businessEmail: e.target.value,
                        })
                      }
                    />
                    {quoteErrors.businessEmail && (
                      <span className="pgt-error-msg">
                        {quoteErrors.businessEmail}
                      </span>
                    )}
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-company">
                      Company Name
                    </label>
                    <input
                      id="q-company"
                      className="pgt-input"
                      type="text"
                      placeholder="Registered company name"
                      value={quoteValues.companyName}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          companyName: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-phone">
                      Phone Number
                    </label>
                    <input
                      id="q-phone"
                      className="pgt-input"
                      type="tel"
                      placeholder="+000 00 000 0000"
                      value={quoteValues.phoneNumber}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          phoneNumber: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-country">
                      Country
                    </label>
                    <input
                      id="q-country"
                      className="pgt-input"
                      type="text"
                      placeholder="Buyer country"
                      value={quoteValues.country}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          country: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-category">
                      Product or Category
                    </label>
                    <select
                      id="q-category"
                      className="pgt-select"
                      value={quoteValues.category || initialCategory}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          category: e.target.value,
                        })
                      }
                    >
                      <option value="">Select a category (optional)</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="Other / Custom Requirement">
                        Other / Custom Requirement
                      </option>
                    </select>
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-quantity">
                      Quantity
                    </label>
                    <input
                      id="q-quantity"
                      className="pgt-input"
                      type="text"
                      placeholder="e.g. 500"
                      value={quoteValues.quantity}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          quantity: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-uom">
                      Unit of Measure
                    </label>
                    <input
                      id="q-uom"
                      className="pgt-input"
                      type="text"
                      placeholder="e.g. Units, MT, Cartons"
                      value={quoteValues.unitOfMeasure}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          unitOfMeasure: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-destination">
                      Destination
                    </label>
                    <input
                      id="q-destination"
                      className="pgt-input"
                      type="text"
                      placeholder="Port or city of delivery"
                      value={quoteValues.destination}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          destination: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="pgt-field">
                    <label className="pgt-label" htmlFor="q-delivery">
                      Target Delivery Date{" "}
                      <span style={{ color: "#94A3B8", fontWeight: 400 }}>
                        (optional)
                      </span>
                    </label>
                    <input
                      id="q-delivery"
                      className="pgt-input"
                      type="date"
                      value={quoteValues.targetDeliveryDate}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          targetDeliveryDate: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="pgt-field">
                  <label className="pgt-label" htmlFor="q-details">
                    Enquiry Details <span className="pgt-req">*</span>
                  </label>
                  <textarea
                    id="q-details"
                    className="pgt-textarea"
                    rows={4}
                    placeholder="Provide product specifications, packaging preferences, standards or commercial notes..."
                    value={quoteValues.enquiryDetails}
                    onChange={(e) =>
                      setQuoteValues({
                        ...quoteValues,
                        enquiryDetails: e.target.value,
                      })
                    }
                  />
                  {quoteErrors.enquiryDetails && (
                    <span className="pgt-error-msg">
                      {quoteErrors.enquiryDetails}
                    </span>
                  )}
                </div>

                <div className="pgt-field">
                  <label className="pgt-label" htmlFor="q-file">
                    Specifications / Reference Document{" "}
                    <span style={{ color: "#94A3B8", fontWeight: 400 }}>
                      (optional)
                    </span>
                  </label>
                  <div
                    style={{
                      border: "1px dashed #CBD5E1",
                      borderRadius: "0.75rem",
                      padding: "0.875rem 1rem",
                      background: "#F8FAFC",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.82rem",
                        color: "#475569",
                      }}
                    >
                      <Upload size={16} color="#1670AB" />
                      <span>
                        Attach specification sheet or BOQ (PDF, DOCX, XLSX)
                      </span>
                    </div>
                    <input
                      id="q-file"
                      type="file"
                      style={{ fontSize: "0.8rem" }}
                    />
                  </div>
                </div>

                {/* Honeypot Anti-Spam */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={quoteValues.honeypot}
                    onChange={(e) =>
                      setQuoteValues({
                        ...quoteValues,
                        honeypot: e.target.value,
                      })
                    }
                  />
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
                      checked={quoteValues.consent}
                      onChange={(e) =>
                        setQuoteValues({
                          ...quoteValues,
                          consent: e.target.checked,
                        })
                      }
                      style={{ marginTop: "0.2rem" }}
                    />
                    <span>
                      I acknowledge that the information provided will be used
                      by Precious General Trading FZC to review and respond to
                      my enquiry in accordance with the{" "}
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
                  {quoteErrors.consent && (
                    <span className="pgt-error-msg">{quoteErrors.consent}</span>
                  )}
                </div>

                <div>
                  <button type="submit" className="btn btn-royal">
                    Submit Quote Request
                  </button>
                </div>
              </form>
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            <div className="pgt-sidebar-card">
              <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                Alternative Contact
              </h2>
              <p style={{ fontSize: "0.875rem", color: "#E2E8F0" }}>
                If you prefer, contact us directly using the approved channels
                below:
              </p>
              <div className="pgt-placeholder-box">
                <span
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    color: "#6EE7B7",
                    fontWeight: 700,
                  }}
                >
                  Email
                </span>
                <span className="pgt-mono">[Approved Company Email]</span>
              </div>
              <div className="pgt-placeholder-box">
                <span
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    color: "#6EE7B7",
                    fontWeight: 700,
                  }}
                >
                  Telephone
                </span>
                <span className="pgt-mono">[Approved Phone Number]</span>
              </div>
              <p style={{ fontSize: "0.75rem", color: "#CBD5E1" }}>
                Placeholder fields will be replaced with verified company
                contact details prior to launch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
