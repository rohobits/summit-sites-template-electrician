"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/siteConfig";

function TrustIcon({ type }: { type: "shield" | "clock" | "pin" | "star" }) {
  if (type === "shield") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2 4 6v6c0 5 3.5 9.4 8 10 4.5-.6 8-5 8-10V6l-8-4z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  );
  if (type === "clock") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  );
  if (type === "pin") return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  );
}

export default function HeroSection() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handleScroll = () => {
      const y = Math.min(window.scrollY, 800);
      img.style.transform = `translateY(${y * 0.18}px) scale(1.08)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const trustItems = [
    {
      icon: "shield" as const,
      strong: "Licensed & Insured",
      span: `${siteConfig.license.state} ${siteConfig.license.number}`,
    },
    {
      icon: "clock" as const,
      strong: `${new Date().getFullYear() - siteConfig.foundedYear}+ Years`,
      span: `Serving ${siteConfig.serviceArea}`,
    },
    {
      icon: "pin" as const,
      strong: siteConfig.serviceArea,
      span: `${siteConfig.address.city}, ${siteConfig.address.state}`,
    },
    {
      icon: "star" as const,
      strong: siteConfig.stats[2].value,
      span: siteConfig.stats[2].label,
    },
  ];

  return (
    <section
      aria-label="Hero"
      style={{ position: "relative", background: "var(--ink)", color: "var(--paper)", overflow: "hidden" }}
    >
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} aria-hidden="true">
        <img
          ref={imgRef}
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=2000&q=70"
          alt=""
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: "scale(1.08)",
            filter: "grayscale(0.3) contrast(1.05)",
            willChange: "transform",
          }}
        />
        <div
          style={{
            position: "absolute", inset: 0,
            background: `
              linear-gradient(180deg, rgba(11,13,16,.55) 0%, rgba(11,13,16,.75) 60%, rgba(11,13,16,.92) 100%),
              linear-gradient(90deg, rgba(11,13,16,.85) 0%, rgba(11,13,16,.35) 60%, rgba(11,13,16,0) 100%)
            `,
          }}
        />
      </div>

      {/* Content */}
      <div
        className="container-custom"
        style={{
          position: "relative", zIndex: 2,
          paddingTop: "clamp(96px, 14vw, 160px)",
          paddingBottom: "clamp(80px, 10vw, 120px)",
          minHeight: "78vh",
          display: "flex", alignItems: "center",
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <div className="eyebrow on-dark">{siteConfig.serviceArea}</div>

          <h1 style={{ marginTop: 24, fontWeight: 600, lineHeight: 0.98, color: "var(--paper)" }}>
            Wired right.<br />
            <span style={{ color: "var(--accent)", fontStyle: "italic", fontWeight: 500 }}>Done once.</span>
          </h1>

          <p
            style={{
              marginTop: 28,
              fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
              color: "rgba(247,245,240,.82)",
              maxWidth: 560,
              lineHeight: 1.55,
            }}
          >
            Licensed master electricians serving {siteConfig.serviceArea} since {siteConfig.foundedYear}.
            Same-day estimates, upfront pricing, and the kind of work that passes
            inspection on the first try.
          </p>

          <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Get a Free Estimate
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </Link>
            <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="btn-ghost-dark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.95.34 1.89.62 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.92.28 1.86.49 2.81.62A2 2 0 0 1 22 16.92z"/>
              </svg>
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Trust bar — overlaps services section below */}
      <div className="container-custom" style={{ position: "relative", zIndex: 2 }}>
        <div
          role="list"
          aria-label="Trust indicators"
          style={{
            background: "var(--paper)",
            borderRadius: "var(--radius-lg)",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            padding: "28px 8px",
            boxShadow: "0 24px 60px -20px rgba(0,0,0,.45)",
            marginBottom: -80,
          }}
        >
          {trustItems.map((item, i) => (
            <div
              key={i}
              role="listitem"
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "4px 24px",
                borderRight: i < trustItems.length - 1 ? "1px solid var(--line)" : undefined,
                color: "var(--ink)",
              }}
            >
              <span style={{ color: "var(--accent-hover)", flexShrink: 0 }}>
                <TrustIcon type={item.icon} />
              </span>
              <div>
                <strong style={{ display: "block", fontFamily: "var(--font-bricolage), sans-serif", fontSize: "1rem", fontWeight: 600, letterSpacing: "-0.01em" }}>
                  {item.strong}
                </strong>
                <span style={{ display: "block", fontSize: "0.82rem", color: "var(--muted)", marginTop: 2 }}>
                  {item.span}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive trust bar overrides */}
      <style>{`
        @media (max-width: 880px) {
          .trust-bar-grid { grid-template-columns: 1fr 1fr !important; padding: 20px 8px !important; margin-bottom: -60px !important; }
        }
        @media (max-width: 520px) {
          .trust-bar-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
