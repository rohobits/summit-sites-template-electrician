import RevealWrapper from "./RevealWrapper";
import { siteConfig } from "@/siteConfig";

export default function TestimonialsSection() {
  const rating = siteConfig.stats[2];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      style={{ padding: "120px 0", background: "var(--paper)" }}
    >
      <div className="container-custom">
        <RevealWrapper>
          <div style={{ maxWidth: 720, marginBottom: 64 }}>
            <div className="eyebrow">What homeowners say</div>
            <h2 id="testimonials-heading" style={{ marginTop: 16 }}>
              {rating.value} {rating.label.toLowerCase()} and counting.
            </h2>
          </div>
        </RevealWrapper>

        <ul
          aria-label="Customer testimonials"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
          className="testimonials-grid"
        >
          {siteConfig.testimonials.map((t, i) => (
            <li key={i}>
              <RevealWrapper delay={i * 80}>
                <article
                  style={{
                    background: "white",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-lg)",
                    padding: "36px 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    height: "100%",
                  }}
                >
                  <div style={{ color: "var(--accent)", fontSize: "1.1rem", letterSpacing: 2 }}>
                    {"★".repeat(t.rating)}
                  </div>
                  <p style={{ fontSize: "1.02rem", lineHeight: 1.6, color: "var(--ink-2)", flex: 1 }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      paddingTop: 20,
                      borderTop: "1px solid var(--line)",
                      marginTop: "auto",
                    }}
                  >
                    <strong style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "1.02rem" }}>
                      {t.author}
                    </strong>
                    <span style={{ color: "var(--muted)", fontSize: "0.88rem" }}>{t.position}</span>
                  </footer>
                </article>
              </RevealWrapper>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .testimonials-grid { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 960px) { .testimonials-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
