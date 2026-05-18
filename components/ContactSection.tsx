import { MapPin, Phone, Mail, Clock, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/siteConfig";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-slate-50" aria-labelledby="contact-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <div className="flex justify-center mb-4" aria-hidden="true">
            <div className="accent-stripe" />
          </div>
          <h2 id="contact-heading" className="section-title">Get in Touch</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Questions, quotes, or emergencies — we&rsquo;re here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-md h-80 lg:h-auto min-h-[320px]">
            <iframe
              src={siteConfig.address.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${siteConfig.businessName} location map`}
            />
          </div>

          {/* Contact details card */}
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-8 space-y-7">
            {/* Address */}
            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 group"
              aria-label={`Address: ${siteConfig.address.street}, ${siteConfig.address.city} (opens in maps)`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, white)" }}
                aria-hidden="true"
              >
                <MapPin size={20} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5 group-hover:underline" style={{ color: "var(--dark)" }}>
                  Address
                </p>
                <p className="text-slate-500 text-sm">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.zip}
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              className="flex items-start gap-4 group"
              aria-label={`Call us at ${siteConfig.phone}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, white)" }}
                aria-hidden="true"
              >
                <Phone size={20} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5 group-hover:underline" style={{ color: "var(--dark)" }}>
                  Phone
                </p>
                <p className="text-slate-500 text-sm">{siteConfig.phone}</p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-start gap-4 group"
              aria-label={`Email us at ${siteConfig.email}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, white)" }}
                aria-hidden="true"
              >
                <Mail size={20} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5 group-hover:underline" style={{ color: "var(--dark)" }}>
                  Email
                </p>
                <p className="text-slate-500 text-sm">{siteConfig.email}</p>
              </div>
            </a>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, white)" }}
                aria-hidden="true"
              >
                <Clock size={20} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1" style={{ color: "var(--dark)" }}>
                  Hours
                </p>
                <p className="text-slate-500 text-sm">
                  Mon–Fri: {siteConfig.hours.weekdays}
                </p>
                <p className="text-slate-500 text-sm">
                  Sat: {siteConfig.hours.saturday}
                </p>
                <p className="text-slate-500 text-sm">Sun: {siteConfig.hours.sunday}</p>
              </div>
            </div>

            {/* Emergency callout */}
            {siteConfig.hours.emergencyAvailable && (
              <div
                className="flex items-center gap-3 rounded-xl px-5 py-4"
                role="alert"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--accent) 12%, white)",
                  borderLeft: "3px solid var(--accent)",
                }}
              >
                <AlertTriangle size={18} style={{ color: "var(--accent)" }} aria-hidden="true" />
                <p className="text-sm font-medium" style={{ color: "var(--dark)" }}>
                  24/7 emergency service available — call any time.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
