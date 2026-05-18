import type { Metadata } from "next";
import { siteConfig } from "@/siteConfig";
import ServicesSection from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
  description: `Electrical services offered by ${siteConfig.businessName} in ${siteConfig.serviceArea}. ${siteConfig.services.map((s) => s.name).join(", ")}.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0">
          <img
            src="/images/hero-large.webp"
            alt="Electrical services"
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
          <h1 className="font-display font-bold text-white mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Our Services
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            Full-service electrical contractor serving {siteConfig.serviceArea}.
          </p>
        </div>
      </section>

      <ServicesSection showAll={true} />
    </>
  );
}
