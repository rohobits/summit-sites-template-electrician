import type { Metadata } from "next";
import { siteConfig } from "@/siteConfig";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.businessName} — ${siteConfig.tagline}. Serving ${siteConfig.serviceArea} since ${siteConfig.foundedYear}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0">
          <img
            src="/images/about-image.webp"
            alt={siteConfig.about.imageAlt}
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
            About Us
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            {siteConfig.tagline} — serving {siteConfig.serviceArea} since{" "}
            {siteConfig.foundedYear}.
          </p>
        </div>
      </section>

      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
