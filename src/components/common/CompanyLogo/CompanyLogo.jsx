"use client";

export default function CompanyLogo({ className = "pgt-logo" }) {
  return (
    <span className="pgt-logo-badge">
      <span className="pgt-logo-ring" aria-hidden="true" />
      <img
        src="/precious-logo.png"
        alt="Precious General Trading FZC"
        width={360}
        height={261}
        className={className}
      />
      <span className="pgt-logo-indicator" aria-hidden="true" />
    </span>
  );
}
