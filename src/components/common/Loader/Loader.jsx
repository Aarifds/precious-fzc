export default function Loader({
  text = "Loading...",
  subtext = "Precious General Trading FZC",
  fullScreen = false,
  inline = false,
}) {
  if (inline) {
    return (
      <span
        className="pgt-loader-spinner pgt-loader-spinner--sm"
        role="status"
        aria-label={text}
      />
    );
  }

  return (
    <div
      className={`pgt-loader-overlay ${fullScreen ? "pgt-loader-fullscreen" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="pgt-loader-spinner" />
      {text && <p className="pgt-loader-text">{text}</p>}
      {subtext && <p className="pgt-loader-sub">{subtext}</p>}
    </div>
  );
}
