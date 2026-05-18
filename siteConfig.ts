/**
 * siteConfig.ts
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * Summit Sites — Electrician Template
 * This is the ONLY file you need to edit when cloning for a new client.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  // ── Business identity ───────────────────────────────────────────────────────
  businessName: "Bright Spark Electric",
  tagline: "Licensed & Insured Electrical Contractors",
  legalName: "Bright Spark Electric LLC",
  foundedYear: 2005,

  // ── Contact ─────────────────────────────────────────────────────────────────
  phone: "(720) 555-0182",
  email: "info@brightspark-electric.com",

  // ── Address ─────────────────────────────────────────────────────────────────
  address: {
    street: "4821 Baseline Road, Suite 100",
    city: "Denver",
    state: "CO",
    zip: "80209",
    mapsUrl:
      "https://www.google.com/maps/search/4821+Baseline+Road+Denver+CO+80209",
    mapsEmbed:
      "https://maps.google.com/maps?q=4821+Baseline+Road,+Denver,+CO+80209&z=15&output=embed",
  },

  serviceArea: "Greater Denver Metro Area",

  // ── Branding ────────────────────────────────────────────────────────────────
  // Swap these two values to rebrand for any new client.
  accentColorHex: "#F59E0B",    // electric amber/yellow — used as CSS --accent
  darkColorHex:   "#1E293B",    // deep slate navy     — used as CSS --dark

  // ── Navigation links ────────────────────────────────────────────────────────
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "About",    href: "/about"    },
    { label: "Contact",  href: "/contact"  },
  ],

  // ── Services list ───────────────────────────────────────────────────────────
  services: [
    {
      id: "residential",
      name: "Residential Wiring",
      shortDesc: "New construction, rewiring & whole-home electrical upgrades",
      description:
        "From new builds to full rewires, our licensed electricians ensure your home's wiring meets Colorado code and keeps your family safe. We handle everything from panel upgrades to outlet installation.",
      icon: "Home",
      image: "/images/hero-large.webp",
      href: "/services#residential",
    },
    {
      id: "commercial",
      name: "Commercial Electrical",
      shortDesc: "Offices, retail spaces & industrial facilities",
      description:
        "We design and install commercial electrical systems built for reliability. Tenant improvements, lighting retrofits, 3-phase power — we deliver on time and within budget.",
      icon: "Building2",
      image: "/images/hero-medium.webp",
      href: "/services#commercial",
    },
    {
      id: "panel",
      name: "Panel Upgrades",
      shortDesc: "200-amp upgrades, sub-panels & load-center replacement",
      description:
        "Older panels can't handle modern electrical demands. We upgrade to 200-amp service quickly and safely, with same-week scheduling available for most homes.",
      icon: "Zap",
      image: "/images/hero-small.webp",
      href: "/services#panel",
    },
    {
      id: "ev-charging",
      name: "EV Charging Installation",
      shortDesc: "Level 2 home chargers — Tesla, ChargePoint, Grizzl-E & more",
      description:
        "We install dedicated 240V circuits and mount chargers for all EV brands. Includes permit, inspection & Xcel Energy rebate paperwork when eligible.",
      icon: "Car",
      image: "/images/about-image.webp",
      href: "/services#ev-charging",
    },
    {
      id: "lighting",
      name: "Lighting Design & Installation",
      shortDesc: "Recessed, landscape, smart-home & commercial LED retrofit",
      description:
        "Transform any space with professional lighting design. We install recessed cans, under-cabinet lighting, smart dimmer systems, and energy-efficient LED retrofits.",
      icon: "Lightbulb",
      image: "/images/placeholder.svg",
      href: "/services#lighting",
    },
    {
      id: "emergency",
      name: "Emergency Services",
      shortDesc: "24/7 response for outages, sparking wires & tripping breakers",
      description:
        "Electrical emergencies can't wait. Our on-call electricians are available around the clock. Call us anytime — we'll dispatch within the hour for life-safety situations.",
      icon: "AlertTriangle",
      image: "/images/placeholder.svg",
      href: "/services#emergency",
    },
  ],

  // ── About section ───────────────────────────────────────────────────────────
  about: {
    headline: "Denver's Trusted Electricians Since 2005",
    paragraphs: [
      "Bright Spark Electric has been serving homeowners and businesses in the Greater Denver Metro Area for over 20 years. We're a locally owned, family-run company — every technician is a licensed Colorado electrician, not a subcontractor.",
      "We built our reputation on showing up on time, communicating clearly, and leaving your home cleaner than we found it. Whether you need a single outlet added or a full rewire, you'll get the same attention to detail.",
      "We're proud members of the NECA, fully licensed by the State of Colorado, and carry $2 million in liability insurance so you're completely protected.",
    ],
    imageAlt: "Bright Spark Electric team on a job site in Denver",
    cardHeadline: "Always Up-Front Pricing",
    cardBody:
      "We give you a written quote before any work begins. No surprise charges, no hidden fees.",
  },

  // ── Stats bar ────────────────────────────────────────────────────────────────
  stats: [
    { value: "20+",    label: "Years in Business"   },
    { value: "5,000+", label: "Jobs Completed"      },
    { value: "4.9★",   label: "Google Rating"       },
    { value: "24/7",   label: "Emergency Response"  },
  ],

  // ── Trust credentials (shown in About + homepage) ────────────────────────────
  credentials: [
    { label: "State Licensed", detail: "Colorado EC-0123456" },
    { label: "NECA Member",    detail: "National Electrical Contractors Assoc." },
    { label: "Fully Insured",  detail: "$2M Liability Coverage" },
    { label: "BBB Accredited", detail: "A+ Rating Since 2007" },
  ],

  // ── Testimonials ─────────────────────────────────────────────────────────────
  testimonials: [
    {
      quote:
        "Bright Spark installed our EV charger and upgraded the panel in a single day. The crew was professional, clean, and explained every step. Couldn't be happier.",
      author: "Marcus T.",
      position: "Homeowner, Highlands Ranch",
      rating: 5,
    },
    {
      quote:
        "We had a tripping breaker that three other electricians couldn't diagnose. Bright Spark found the issue in 20 minutes. Fair price, great warranty on the repair.",
      author: "Jennifer L.",
      position: "Property Manager, Denver",
      rating: 5,
    },
    {
      quote:
        "They rewired our 1960s bungalow while we lived in it — minimal disruption, zero mess left behind. Highly recommend for older-home electrical work.",
      author: "Dave & Patricia S.",
      position: "Homeowners, Washington Park",
      rating: 5,
    },
  ],

  // ── Hours ────────────────────────────────────────────────────────────────────
  hours: {
    weekdays: "7:00am – 5:00pm",
    saturday: "8:00am – 2:00pm",
    sunday: "Emergency calls only",
    emergencyAvailable: true,
  },

  // ── License & insurance ──────────────────────────────────────────────────────
  license: {
    number: "EC-0123456",
    state: "Colorado",
    insured: true,
    insuranceAmount: "$2,000,000",
  },

  // ── Social ───────────────────────────────────────────────────────────────────
  social: {
    facebook:  "",
    instagram: "",
    yelp:      "",
    google:    "",
  },

  // ── SEO / meta ───────────────────────────────────────────────────────────────
  seo: {
    title:
      "Bright Spark Electric | Licensed Electrician in Denver, CO",
    description:
      "Licensed & insured electricians serving Denver Metro since 2005. Residential wiring, panel upgrades, EV chargers, commercial electrical & 24/7 emergency service.",
    keywords:
      "electrician Denver, licensed electrician Colorado, panel upgrade Denver, EV charger installation Denver, residential electrical contractor",
    ogImage:           "/images/hero-large.webp",
    twitterHandle:     "",
    googleAnalyticsId: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
