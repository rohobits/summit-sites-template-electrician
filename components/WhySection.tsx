import RevealWrapper from "./RevealWrapper";

const WHY_ITEMS = [
  {
    num: "01",
    title: "Fast response",
    body: "Most calls answered live. Same-day estimates on most jobs, next-day at the latest. Emergency calls under two hours.",
  },
  {
    num: "02",
    title: "Upfront pricing",
    body: "Flat-rate quotes before we start. The number you see is the number you pay — no surprise hourly creep on the invoice.",
  },
  {
    num: "03",
    title: "Master electricians",
    body: "Every job touched by a licensed master electrician. Permits pulled, work inspected, warranty in writing. Always.",
  },
];

export default function WhySection() {
  return (
    <section
      aria-labelledby="why-heading"
      style={{ padding: "120px 0", background: "var(--paper-2)" }}
    >
      <div className="container-custom">
        <div className="why-grid">
          <RevealWrapper>
            <div>
              <div className="eyebrow">Why choose us</div>
              <h2 id="why-heading" style={{ marginTop: 16 }}>
                No surprises.<br />No subcontractors.<br />No upsells.
              </h2>
              <p style={{ marginTop: 20, color: "var(--muted)", fontSize: "1.05rem" }}>
                We&apos;re the same crew that&apos;s been doing this work since day one —
                not a network of randomly assigned techs.
              </p>
            </div>
          </RevealWrapper>

          <div style={{ display: "grid", gap: 20 }}>
            {WHY_ITEMS.map((item, i) => (
              <RevealWrapper key={item.num} delay={i * 80}>
                <div
                  style={{
                    background: "var(--paper)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-lg)",
                    padding: 32,
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    columnGap: 28,
                    rowGap: 8,
                    alignItems: "baseline",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), ui-monospace, monospace",
                      fontSize: "0.85rem",
                      color: "var(--accent-hover)",
                      fontWeight: 500,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {item.num}
                  </span>
                  <h3 style={{ gridColumn: 2 }}>{item.title}</h3>
                  <p style={{ gridColumn: 2, color: "var(--muted)", marginTop: 6 }}>
                    {item.body}
                  </p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 880px) {
          .why-grid { grid-template-columns: 1fr; gap: 48px; }
        }
      `}</style>
    </section>
  );
}
