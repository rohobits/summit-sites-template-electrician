import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { siteConfig } from "@/siteConfig";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"), // Replace with real domain per client
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.businessName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.businessName,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.businessName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${manrope.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Inject per-client brand colors as CSS custom properties from siteConfig */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--accent:${siteConfig.accentColorHex};--accent-hover:color-mix(in srgb,${siteConfig.accentColorHex} 82%,#000);--accent-soft:color-mix(in srgb,${siteConfig.accentColorHex} 12%,transparent);}`,
          }}
        />
        {/* Local Business structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ElectricalContractor",
              name: siteConfig.businessName,
              legalName: siteConfig.legalName,
              telephone: siteConfig.phone,
              email: siteConfig.email,
              url: "https://example.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: siteConfig.address.street,
                addressLocality: siteConfig.address.city,
                addressRegion: siteConfig.address.state,
                postalCode: siteConfig.address.zip,
                addressCountry: "US",
              },
              areaServed: siteConfig.serviceArea,
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "07:00",
                  closes: "17:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "08:00",
                  closes: "14:00",
                },
              ],
              foundingDate: String(siteConfig.foundedYear),
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <NavBar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
