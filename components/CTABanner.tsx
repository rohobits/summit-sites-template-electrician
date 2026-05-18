import Link from "next/link";
import RevealWrapper from "./RevealWrapper";
import { siteConfig } from "@/siteConfig";

export default function CTABanner() {
  return (
    <section
      aria-label="Call to action"
      style={{
        padding: "120px 0",
        background: "var(--ink)",
        color: "var(--paper)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial accent glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          right: -200,
          width: 600,
          height: 600,
          background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 65%)",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      <div
        className="container-custom"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="cta-inner">
          <RevealWrapper>
            <div>
              <div className="eyebrow on-dark">Ready when you are</div>
              <h2 style={{ marginTop: 16, color: "var(--paper)" }}>
                Get a free estimate this week.
              </h2>
              <p style={{ marginTop: 20, color: "var(--muted-dark)", maxWidth: 540, fontSize: "1.05rem" }}>
                Tell us what&apos;s going on. We&apos;ll have a licensed electrician on your doorstep —
                usually same day — with a flat-rate quote in hand.
              </p>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={80} className="cta-actions">
            <Link href="/contact" className="btn-primary">
              Request a Quote
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </Link>
            <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="btn-ghost-dark">
              Call {siteConfig.phone}
            </a>
          </RevealWrapper>
        </div>
      </div>

      <style>{`
        .cta-inner {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 64px;
          align-items: end;
        }
        .cta-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }
        @media (max-width: 880px) {
          .cta-inner { grid-template-columns: 1fr; gap: 32px; align-items: start; }
          .cta-actions { justify-content: flex-start; }
        }
      `}</style>
    </section>
  );
}
