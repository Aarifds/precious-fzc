"use client";

export default function CompanyLogo({ className = "pgt-logo" }) {
  return (
    <img
      src="/precious-logo.png"
      alt="Precious General Trading FZC"
      width={360}
      height={261}
      className={className}
    />
  );
}
