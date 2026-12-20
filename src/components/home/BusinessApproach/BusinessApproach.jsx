"use client";

export default function BusinessApproach() {
  return (
    <section className="pgt-section bg-slate">
      <div className="pgt-container">
        <div style={{ marginBottom: "2.5rem" }}>
          <span className="pgt-eyebrow eyebrow-green">Business Approach</span>
          <h2 className="pgt-h2">From Opportunity to Delivery</h2>
          <p className="pgt-lead">
            A structured four-stage commercial workflow aligned with confirmed operational
            procedures.
          </p>
        </div>

        <div className="grid-4">
          {[
            {
              step: "Step 01",
              color: "#293B91",
              title: "Understand Requirements",
              desc: "Review buyer specifications, quantities, target timelines and commercial objectives.",
            },
            {
              step: "Step 02",
              color: "#999999",
              title: "Explore Sourcing Options",
              desc: "Identify suitable products and evaluate commercial feasibility with appropriate suppliers.",
            },
            {
              step: "Step 03",
              color: "#279B45",
              title: "Coordinate with Relevant Partners",
              desc: "Align commercial terms, documentation and logistics arrangements with verified partners.",
            },
            {
              step: "Step 04",
              color: "#1670AB",
              title: "Support Fulfilment & Follow-Up",
              desc: "Maintain clear communication through order completion and post-delivery follow-up.",
            },
          ].map((item) => (
            <div key={item.step} className="pgt-card pgt-card-body">
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "0.35rem",
                    backgroundColor: item.color,
                    color: "#FFFFFF",
                    marginBottom: "0.75rem",
                  }}
                >
                  {item.step}
                </span>
                <h3 className="pgt-card-title">{item.title}</h3>
                <p className="pgt-card-text">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
