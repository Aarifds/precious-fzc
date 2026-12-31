import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pgt-footer">
      {/* Top Modern Call-to-Action Strip */}
      <div className="pgt-container">
        {/* <div className="pgt-footer-cta">
          <div>
            <span className="pgt-footer-cta-label">
              Global Trade &amp; Recovery
            </span>
            <h2 className="pgt-footer-cta-title">
              Ready to source or export with Precious General Trading?
            </h2>
          </div>
          <Link href="/quote" className="pgt-footer-cta-btn">
            Request a Quote <ArrowUpRight size={18} strokeWidth={2.25} />
          </Link>
        </div> */}

        {/* Main Modern Asymmetric Grid */}
        <div className="pgt-footer-grid">
          {/* Brand Column (no white sticker box needed on light bg) */}
          <div className="pgt-footer-brand">
            <Link href="/" className="pgt-footer-logo-link">
              <img
                src="/precious-logo.png"
                alt="Precious General Trading FZC"
                className="pgt-footer-logo"
              />
            </Link>
            <p className="pgt-footer-summary">
              Connecting businesses, suppliers, and global markets through
              structured trade execution, graded recovery materials, and
              reliable sourcing solutions.
            </p>
            <div className="pgt-footer-palette-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="pgt-footer-links-wrap">
            <div>
              <h3 className="pgt-footer-heading">Company</h3>
              <ul className="pgt-footer-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/categories">Trading Categories</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="pgt-footer-heading">Operations</h3>
              <ul className="pgt-footer-list">
                <li>
                  <Link href="/capabilities">Capabilities</Link>
                </li>
                <li>
                  <Link href="/industries">Industries Served</Link>
                </li>
                <li>
                  <Link href="/markets">Markets &amp; Logistics</Link>
                </li>
                <li>
                  <Link href="/quote">Request a Quote</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bento Contact Card */}
          <div className="pgt-footer-contact-card">
            <h3 className="pgt-footer-heading">Office &amp; Trade Desk</h3>
            <ul className="pgt-footer-contact-list">
              <li>
                <MapPin size={16} className="pgt-footer-icon" />
                <span>Ajman Free Zone, Ajman, United Arab Emirates</span>
              </li>
              <li>
                <Mail size={16} className="pgt-footer-icon" />
                <span>[Approved Company Email]</span>
              </li>
              <li>
                <Phone size={16} className="pgt-footer-icon" />
                <span>[Approved Phone Number]</span>
              </li>
              <li className="pgt-footer-hours-item">
                <Clock size={16} className="pgt-footer-icon" />
                <div className="pgt-footer-hours">
                  <div className="pgt-footer-hours-row">
                    <span className="pgt-footer-hours-days">Mon – Fri</span>
                    <span className="pgt-footer-hours-time">09:00 – 17:00</span>
                  </div>
                  <div className="pgt-footer-hours-row">
                    <span className="pgt-footer-hours-days">Saturday</span>
                    <span className="pgt-footer-hours-time">09:00 – 13:00</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="pgt-footer-bottom">
        <div className="pgt-container pgt-footer-bottom-inner">
          <p>© 2026 Precious General Trading FZC. All rights reserved.</p>
          <div className="pgt-footer-legal">
            <Link href="/privacy-policy">Privacy &amp; Cookies Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
