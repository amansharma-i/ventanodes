export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VentaNodes",
    url: "https://ventanodes.com",
    logo: "https://ventanodes.com/images/logo.png",
    description:
      "Cozy game and application hosting from Delhi, India. Minecraft, Rust, GTA5, Palworld, Discord bots, and more.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: "https://discord.gg/Venta",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://discord.gg/Venta",
      "https://www.trustpilot.com/review/ventanodes.com",
    ],
    identifier: {
      "@type": "PropertyValue",
      name: "Udyam Registration",
      value: "Verified & Registered",
    },
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VentaNodes",
    url: "https://ventanodes.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://ventanodes.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "VentaNodes",
    image: "https://ventanodes.com/images/og-image.png",
    url: "https://ventanodes.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6139,
      longitude: 77.209,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: ["https://discord.gg/Venta"],
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does VentaNodes offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "VentaNodes offers game hosting for Minecraft, Rust, GTA5, Palworld, plus Discord bot hosting, web hosting, application hosting, VPS, and language runtime hosting.",
        },
      },
      {
        "@type": "Question",
        name: "Where are VentaNodes servers located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our primary node is in Delhi, India, providing low-latency connections across South Asia.",
        },
      },
      {
        "@type": "Question",
        name: "Is VentaNodes a registered company?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, VentaNodes is an Udyam Registered and Verified Company based in Delhi, India.",
        },
      },
      {
        "@type": "Question",
        name: "How fast is setup?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Game servers, bots, and apps are deployed instantly after checkout from our panel.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer refunds?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, refunds are available within 72 hours of initial purchase. See our Refund Policy.",
        },
      },
    ],
  };
}

export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Game and Application Hosting",
    provider: {
      "@type": "Organization",
      name: "VentaNodes",
      url: "https://ventanodes.com",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "VentaNodes Services",
      itemListElement: [
        "Game Hosting",
        "Discord Bot Hosting",
        "Web Hosting",
        "Application Hosting",
        "VPS & Cloud",
        "Language Hosting",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

export function getLegalPageSchema(
  slug: string,
  title: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `https://ventanodes.com/${slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: "VentaNodes",
      url: "https://ventanodes.com",
    },
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "VentaNodes" },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}