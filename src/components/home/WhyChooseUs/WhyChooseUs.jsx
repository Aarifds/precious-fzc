"use client";

export default function WhyChooseUs() {
  return (
    <section className="pgt-section bg-white">
      <div className="pgt-container">
        <div style={{ marginBottom: "2.5rem" }}>
          <span className="pgt-eyebrow eyebrow-ocean">Why Choose Us</span>
          <h2 className="pgt-h2">Built on Trust. Driven by Opportunity.</h2>
        </div>

        <div className="grid-4">
          {[
            {
              num: "01",
              color: "#293B91",
              title: "Reliable Partnerships",
              desc: "Developing dependable business relationships founded on transparency and mutual accountability.",
            },
            {
              num: "02",
              color: "#279B45",
              title: "Quality Commitment",
              desc: "Maintaining appropriate standards across product specifications, supplier coordination and communication.",
            },
            {
              num: "03",
              color: "#1670AB",
              title: "Market Connections",
              desc: "Exploring commercial opportunities that bridge buyer requirements with suitable supply channels.",
            },
            {
              num: "04",
              color: "#999999",
              title: "Customer Focus",
              desc: "Understanding each enquiry and requirement carefully to deliver practical, responsive support.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="pgt-card-body"
              style={{
                background: "#F8FAFC",
                borderRadius: "0.75rem",
                border: "1px solid #E2E8F0",
                borderTop: `4px solid ${item.color}`,
              }}
            >
              <div className="pgt-icon-box" style={{ backgroundColor: item.color }}>
                <strong>{item.num}</strong>
              </div>
              <h3 className="pgt-card-title">{item.title}</h3>
              <p className="pgt-card-text">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
