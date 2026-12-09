import { useLocation } from "@tanstack/react-router";
import { pageFromPath } from "@/lib/pages.js";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import PageLink from "@/components/common/PageLink/PageLink.jsx";
import CompanyLogo from "@/components/common/CompanyLogo/CompanyLogo.jsx";

export default function Header() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const currentPage = pageFromPath(pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // The Operations menu shows on hover and keyboard focus through CSS alone (Header.css),
  // so it works for every pointer type. This state adds click/tap to pin it open, and
  // "dismissed" hides it after a choice until the pointer has left.
  const [opsDropdownOpen, setOpsDropdownOpen] = useState(false);
  const [opsDismissed, setOpsDismissed] = useState(false);

  const opsDropdownRef = useRef(null);

  const dismissOps = () => {
    // Drop keyboard focus too, or the focused link would reopen the menu
    const focused = document.activeElement;
    if (opsDropdownRef.current?.contains(focused)) focused.blur();
    setOpsDropdownOpen(false);
    setOpsDismissed(true);
  };

  // Close a pinned Operations menu on a click outside it
  useEffect(() => {
    if (!opsDropdownOpen) return;
    const onPointerDown = (event) => {
      if (!opsDropdownRef.current?.contains(event.target)) setOpsDropdownOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [opsDropdownOpen]);

  // Close both menus whenever the visitor lands on another page
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpsDropdownOpen(false);
  }, [pathname]);

  return (
    <header className="pgt-header">
      <div className="pgt-container pgt-header-inner">
        <PageLink
          className="pgt-logo-btn"
          page="home"
          aria-label="Precious General Trading FZC Home"
        >
          <CompanyLogo />
        </PageLink>

        {/* Desktop Navigation */}
        <nav className="pgt-nav-desktop" aria-label="Main Navigation">
          <PageLink
            className={`pgt-nav-link ${currentPage === "home" ? "active" : ""}`}
            page="home"
          >
            Home
          </PageLink>
          <PageLink
            className={`pgt-nav-link ${currentPage === "about" ? "active" : ""}`}
            page="about"
          >
            About
          </PageLink>
          <PageLink
            className={`pgt-nav-link ${
              currentPage === "categories" || currentPage === "offering-detail" ? "active" : ""
            }`}
            page="categories"
          >
            Trading Categories
          </PageLink>

          {/* Operations Dropdown */}
          <div
            className={`pgt-dropdown ${opsDropdownOpen ? "is-open" : ""} ${
              opsDismissed ? "is-dismissed" : ""
            }`}
            ref={opsDropdownRef}
            // A dismissed menu may show again once the pointer and keyboard focus have both left
            onPointerLeave={() => {
              if (!opsDropdownRef.current?.contains(document.activeElement)) setOpsDismissed(false);
            }}
            onBlur={(event) => {
              if (!opsDropdownRef.current?.contains(event.relatedTarget)) setOpsDismissed(false);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              // Keep focus on the button so Enter can open the menu again
              opsDropdownRef.current?.querySelector("button")?.focus();
              setOpsDropdownOpen(false);
              setOpsDismissed(true);
            }}
          >
            <button
              type="button"
              className={`pgt-nav-link ${
                ["capabilities", "industries", "markets"].includes(currentPage) ? "active" : ""
              }`}
              onClick={() => {
                if (opsDropdownOpen) {
                  dismissOps();
                } else {
                  setOpsDismissed(false);
                  setOpsDropdownOpen(true);
                }
              }}
              aria-expanded={opsDropdownOpen}
              aria-haspopup="true"
            >
              <span>Operations</span>
              <ChevronDown size={15} />
            </button>
            <div className="pgt-dropdown-menu" onClick={dismissOps}>
              <div className="pgt-dropdown-label">Conditional Blueprint Pages</div>
              <PageLink className="pgt-dropdown-item" page="capabilities">
                <span className="pgt-dropdown-item-title">Capabilities</span>
                <span className="pgt-dropdown-item-sub">Sourcing, coordination &amp; support</span>
              </PageLink>
              <PageLink className="pgt-dropdown-item" page="industries">
                <span className="pgt-dropdown-item-title">Industries Served</span>
                <span className="pgt-dropdown-item-sub">Sectors &amp; commercial requirements</span>
              </PageLink>
              <PageLink className="pgt-dropdown-item" page="markets">
                <span className="pgt-dropdown-item-title">Markets &amp; Logistics</span>
                <span className="pgt-dropdown-item-sub">Cross-border trade &amp; coordination</span>
              </PageLink>
            </div>
          </div>

          <PageLink
            className={`pgt-nav-link ${currentPage === "contact" ? "active" : ""}`}
            page="contact"
          >
            Contact
          </PageLink>
        </nav>

        {/* Header Actions & Mobile Menu Toggle */}
        <div className="pgt-header-actions">
          <PageLink className="btn btn-royal btn-sm pgt-header-cta" page="quote">
            <span>Request a Quote</span>
            <ArrowRight size={16} color="#6EE7B7" />
          </PageLink>

          <button
            className="pgt-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pgt-mobile-menu"
          >
            <PageLink className="pgt-mobile-link" page="home">
              Home
            </PageLink>
            <PageLink className="pgt-mobile-link" page="about">
              About the Company
            </PageLink>
            <PageLink className="pgt-mobile-link" page="categories">
              Trading Categories
            </PageLink>
            <div className="pgt-mobile-group-label">Operations (Conditional)</div>
            <PageLink className="pgt-mobile-link" page="capabilities">
              Capabilities
            </PageLink>
            <PageLink className="pgt-mobile-link" page="industries">
              Industries Served
            </PageLink>
            <PageLink className="pgt-mobile-link" page="markets">
              Markets &amp; Logistics
            </PageLink>
            <PageLink className="pgt-mobile-link" page="contact">
              Contact
            </PageLink>
            <div style={{ paddingTop: "0.5rem" }}>
              <PageLink className="btn btn-royal" style={{ width: "100%" }} page="quote">
                Request a Quote
              </PageLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
