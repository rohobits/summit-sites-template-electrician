import Link from "next/link";
import RevealWrapper from "./RevealWrapper";
import { siteConfig } from "@/siteConfig";

const ICONS: Record<string, React.ReactNode> = {
  Home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>
    </svg>
  ),
  Building2: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01"/>
    </svg>
  ),
  Zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 4 14h7l-1 8 10-12h-7z"/>
    </svg>
  ),
  Car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17V7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10"/><circle cx="6.5" cy="17.5" r="1.5"/><circle cx="13.5" cy="17.5" r="1.5"/><path d="M16 10h2l3 3v4h-5"/><path d="M9 8v6M6 11h6"/>
    </svg>
  ),
  Lightbulb: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.8.7 1 1.3 1 2.3v1h6v-1c0-1 .2-1.6 1-2.3A7 7 0 0 0 12 2z"/>
    </svg>
  ),
  AlertTriangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 4 14h7l-1 8 10-12h-7z"/>
    </svg>
  ),
};

interface Props {
  showAll?: boolean;
}

export default function ServicesSection({ showAll = true }: Props) {
  const services = showAll ? siteConfig.services : siteConfig.services.slice(0, 6);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      style={{ paddingTop: 200, paddingBottom: 120 }}
    >
      <div className="container-custom">
        <RevealWrapper>
          <div style={{ maxWidth: 720, marginBottom: 64 }}>
            <div className="eyebrow">What we do</div>
            <h2 id="services-heading" style={{ marginTop: 16 }}>
              Electrical work, done by people<br />who do this every day.
            </h2>
            <p style={{ marginTop: 20, color: "var(--muted)", fontSize: "1.1rem" }}>
              From a single dead outlet to a 200-amp panel swap or a commercial rewire —
              same crew, same standards, same warranty.
            </p>
          </div>
        </RevealWrapper>

        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
          className="services-grid"
        >
          {services.map((service, i) => {
            const isEmergency = service.id === "emergency";
            return (
              <li key={service.id}>
                <RevealWrapper delay={i * 60}>
                  <Link
                    href={service.href}
                    style={{
                      display: "block",
                      background: isEmergency ? "var(--ink)" : "white",
                      border: `1px solid ${isEmergency ? "var(--ink-2)" : "var(--line)"}`,
                      borderRadius: "var(--radius-lg)",
                      padding: "36px 32px 32px",
                      color: isEmergency ? "var(--paper)" : "var(--ink)",
                      transition: "transform .2s, box-shadow .2s, border-color .2s",
                      height: "100%",
                    }}
                    className="service-card-link"
                  >
                    <div
                      className="icon-bubble"
                      style={{
                        background: isEmergency ? "rgba(245,165,36,.18)" : "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      {ICONS[service.icon] ?? ICONS.Zap}
                    </div>
                    <h3 style={{ marginTop: 20 }}>{service.name}</h3>
                    <p style={{ marginTop: 12, color: isEmergency ? "var(--muted-dark)" : "var(--muted)", fontSize: "0.97rem" }}>
                      {service.shortDesc}
                    </p>
                    <span
                      className="link-arrow"
                      style={{ color: isEmergency ? "var(--accent)" : "var(--ink)" }}
                    >
                      {isEmergency ? "Call now" : "Learn more"} <em>→</em>
                    </span>
                  </Link>
                </RevealWrapper>
              </li>
            );
          })}
        </ul>
      </div>

      <style>{`
        .services-grid { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 960px) { .services-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .services-grid { grid-template-columns: 1fr; } }
        .service-card-link:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 40px -20px rgba(11,13,16,.18);
        }
        .service-card-link:hover .link-arrow em { transform: translateX(4px); }
      `}</style>
    </section>
  );
}
