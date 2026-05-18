import type { Metadata } from "next";
import { siteConfig } from "@/siteConfig";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.businessName}. Call ${siteConfig.phone} or email ${siteConfig.email}. Serving ${siteConfig.serviceArea}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0">
          <img
            src="/images/hero-medium.webp"
            alt="Contact us"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.2) 100%)",
            }}
          />
        </div>
        <div className="container-custom relative z-10 flex flex-col justify-end h-full pb-10">
          <div className="accent-stripe mb-3" />
          <h1
            className="font-display font-bold text-white mb-2"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Contact Us
          </h1>
          <p className="text-white/80 text-lg">
            We respond within one business day. For emergencies, call{" "}
            <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="underline text-white">
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
