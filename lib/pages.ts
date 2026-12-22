export const legalPages = [
  {
    slug: "categories",
    title: "Categories",
    description: "Browse all VentaNodes hosting categories and subcategories.",
  },
  {
    slug: "about",
    title: "About Us",
    description:
      "Learn about VentaNodes â€” an Udyam Registered hosting company from Delhi, India.",
  },
  {
    slug: "contact",
    title: "Contact Us",
    description:
      "Get in touch with VentaNodes support via Discord, email, or our billing portal.",
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description:
      "VentaNodes Terms of Service â€” rules, obligations, and conditions.",
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "VentaNodes Privacy Policy â€” how we collect, use, and protect your data.",
  },
  {
    slug: "refund",
    title: "Refund Policy",
    description:
      "VentaNodes Refund Policy â€” eligibility, timelines, and process.",
  },
  {
    slug: "rewards",
    title: "Rewards Policy",
    description:
      "VentaNodes Rewards Policy â€” earn, redeem, and manage rewards.",
  },
  {
    slug: "coupon",
    title: "Coupon Policy",
    description:
      "VentaNodes Coupon Policy â€” valid usage, restrictions, and terms.",
  },
  {
    slug: "brand",
    title: "Brand Guidelines",
    description: "VentaNodes official brand assets, colors, and typography.",
  },
  {
    slug: "copyrights",
    title: "Copyrights",
    description:
      "VentaNodes Copyrights â€” DMCA, ownership, and intellectual property.",
  },
  {
    slug: "certificate",
    title: "Certificate",
    description: "View VentaNodes' Udyam Registration Certificate — proof of being a legally registered and verified company in India.",
  },
  {
    slug: "discord",
    title: "Discord",
    description:
      "Join the VentaNodes Discord community â€” support, updates, and cozy chat.",
  },
] as const;

export type LegalPageSlug = (typeof legalPages)[number]["slug"];