import Link from "next/link";
import { siteConfig } from "@/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--ink)", color: "var(--paper)", padding: "96px 0 0" }}>
      <div className="container-custom">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 32, height: 32,
                  display: "grid", placeItems: "center",
                  background: "var(--ink-3)",
                  borderRadius: 6,
                  color: "var(--accent)",
                  flexShrink: 0,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2 L4 14 H11 L10 22 L20 10 H13 Z"/>
                </svg>
              </span>
              <span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 600, fontSize: "1.15rem", letterSpacing: "-0.02em", color: "var(--paper)" }}>
                {siteConfig.businessName}
              </span>
            </Link>
            <p style={{ color: "var(--muted-dark)", marginTop: 16, maxWidth: 320, fontSize: "0.95rem" }}>
              {siteConfig.tagline}. Serving {siteConfig.serviceArea} since {siteConfig.foundedYear}.
            </p>
          </div>

          {/* Contact */}
          <nav aria-label="Contact information">
            <h4 className="footer-heading">Contact</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="footer-link">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="footer-link">
                  {siteConfig.email}
                </a>
              </li>
              <li style={{ color: "var(--muted-dark)", fontSize: "0.95rem", lineHeight: 1.5 }}>
                {siteConfig.address.street}<br />
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
              </li>
              <li style={{ color: "var(--muted-dark)", fontSize: "0.95rem" }}>
                Mon–Fri {siteConfig.hours.weekdays}<br />
                Sat {siteConfig.hours.saturday}<br />
                24/7 Emergency
              </li>
            </ul>
          </nav>

          {/* Service area */}
          <nav aria-label="Service area">
            <h4 className="footer-heading">Service Area</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
              {siteConfig.serviceArea.split(",").map((area) => (
                <li key={area} style={{ color: "var(--muted-dark)", fontSize: "0.95rem" }}>
                  {area.trim()}
                </li>
              ))}
            </ul>
          </nav>

          {/* Site links */}
          <nav aria-label="Site links">
            <h4 className="footer-heading">Site</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
              <li><Link href="/" className="footer-link">Home</Link></li>
              {siteConfig.navLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="footer-link">{l.label}</Link></li>
              ))}
              <li><Link href="/contact" className="footer-link">Free Estimate</Link></li>
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "32px 0",
            marginTop: 64,
            borderTop: "1px solid var(--line-dark)",
            flexWrap: "wrap",
            gap: 16,
            fontSize: "0.85rem",
            color: "var(--muted-dark)",
          }}
        >
          <div>
            &copy; {year} {siteConfig.legalName} &middot; {siteConfig.license.state} {siteConfig.license.number}
          </div>
          <div>
            Website by{" "}
            <a
              href="https://summitsites.co"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)" }}
            >
              Summit Sites
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 56px;
          padding-bottom: 64px;
          border-bottom: 1px solid var(--line-dark);
        }
        @media (max-width: 880px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
        }
        @media (max-width: 520px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
        .footer-heading {
          font-family: var(--font-jetbrains), ui-monospace, monospace;
          font-size: 0.78rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--accent);
          margin-bottom: 20px;
        }
        .footer-link {
          color: var(--muted-dark);
          font-size: 0.95rem;
          transition: color .15s;
        }
        .footer-link:hover { color: var(--paper); }
      `}</style>
    </footer>
  );
}
