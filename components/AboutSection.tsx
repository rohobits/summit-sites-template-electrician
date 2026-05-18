import { Award, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/siteConfig";

export default function AboutSection() {
  return (
    <section id="about" className="bg-slate-50" aria-labelledby="about-heading">
      {/* Stats bar — Trust & Authority: metric reveal */}
      <div className="stats-bar" aria-label="Key statistics">
        <div className="container-custom grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span
                className="font-display font-extrabold text-white"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
              >
                {stat.value}
              </span>
              <span className="text-xs text-white/65 uppercase tracking-widest font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* About body */}
      <div className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 items-center">
            {/* Image */}
            <div className="relative h-72 md:h-[440px] w-full overflow-hidden rounded-2xl shadow-xl order-first lg:order-last">
              <img
                src="/images/about-image.webp"
                alt={siteConfig.about.imageAlt}
                className="object-cover w-full h-full"
                loading="lazy"
                width={800}
                height={600}
              />
              {/* Floating card — Trust: up-front pricing */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs z-10 p-5 bg-white rounded-2xl shadow-xl">
                <h3
                  className="mb-1 font-bold text-base"
                  style={{ color: "var(--dark)" }}
                >
                  {siteConfig.about.cardHeadline}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {siteConfig.about.cardBody}
                </p>
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-col justify-center">
              <div className="accent-stripe mb-5" aria-hidden="true" />
              <h2 id="about-heading" className="section-title mb-6">
                {siteConfig.about.headline}
              </h2>
              {siteConfig.about.paragraphs.map((p, i) => (
                <p key={i} className="mb-5 text-lg text-slate-500 leading-relaxed">
                  {p}
                </p>
              ))}

              {/* License badge */}
              <div className="mt-2 mb-8 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-sm self-start">
                <Award size={20} style={{ color: "var(--accent)" }} aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">
                    {siteConfig.license.state} License
                  </p>
                  <p className="font-bold text-sm" style={{ color: "var(--dark)" }}>
                    #{siteConfig.license.number}
                  </p>
                </div>
              </div>

              {/* Credentials grid — Trust & Authority design system */}
              {"credentials" in siteConfig && (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  aria-label="Credentials and certifications"
                >
                  {(siteConfig as typeof siteConfig & { credentials: { label: string; detail: string }[] }).credentials.map((cred) => (
                    <div key={cred.label} className="credential-card">
                      <CheckCircle2
                        size={20}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: "var(--accent)" }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "var(--dark)" }}>
                          {cred.label}
                        </p>
                        <p className="text-xs text-slate-500 leading-snug">{cred.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
