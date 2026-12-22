export const site = {
  name: "VentaNodes",
  tagline: "Cozy game & app hosting, powered from Delhi.",
  url: "https://ventanodes.com",
  links: {
    panel: "https://panel.ventanodes.com",
    billing: "https://billing.ventanodes.com",
    discord: "https://discord.gg/Venta",
    trustpilot: "https://www.trustpilot.com/review/ventanodes.com",
    email: "admin@ventanodes.com",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Categories", href: "/categories" },
    { label: "Locations", href: "/#locations" },
    { label: "Reviews", href: "/#reviews" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    services: [
      { label: "Game Hosting", href: "/#services" },
      { label: "Discord Bot Hosting", href: "/#services" },
      { label: "Web Hosting", href: "/#services" },
      { label: "Application Hosting", href: "/#services" },
      { label: "VPS", href: "/#services" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Reviews", href: "/#reviews" },
      { label: "Discord", href: "/discord" },
      { label: "Certificate", href: "/certificate" },
      {
        label: "Trustpilot",
        href: "https://www.trustpilot.com/review/ventanodes.com",
        external: true,
      },
    ],
    legal: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund Policy", href: "/refund" },
      { label: "Rewards Policy", href: "/rewards" },
      { label: "Coupon Policy", href: "/coupon" },
      { label: "Copyrights", href: "/copyrights" },
      { label: "Brand Guidelines", href: "/brand" },
    ],
  },
  trust: [
    "Udyam Registered",
    "Verified Company",
    "Delhi, India Node",
    "Rated on Trustpilot",
  ],
  services: [
    {
      slug: "game",
      href: "/game-hosting",
      featured: true,
      title: "Game Hosting",
      description:
        "Low-latency servers for Minecraft, Rust, GTA5, Palworld, and more. Instant deploy, mod support, DDoS protection.",
      icon: "/images/icon-game.png",
      tags: ["Minecraft", "Rust", "GTA5", "Palworld"],
    },
    {
      slug: "discord-bot",
      href: "/discord-bot-hosting",
      featured: true,
      title: "Discord Bot Hosting",
      description:
        "24/7 bot uptime for your community. Node.js, Python, Java â€” deploy in seconds from Git or ZIP.",
      icon: "/images/icon-discord-bot.png",
      tags: ["Node.js", "Python", "Java"],
    },
    {
      slug: "web",
      href: "/web-hosting",
      featured: true,
      title: "Web Hosting",
      description:
        "Blazing-fast web hosting with free SSL, daily backups, and one-click WordPress, Next.js, and static site deploys.",
      icon: "/images/icon-web.png",
      tags: ["WordPress", "Next.js", "Static"],
    },
    {
      slug: "app",
      href: "/application-hosting",
      title: "Application Hosting",
      description:
        "Deploy APIs, workers, and microservices with automatic scaling, health checks, and instant rollbacks.",
      icon: "/images/icon-app.png",
      tags: ["APIs", "Workers", "Microservices"],
    },
    {
      slug: "vps",
      href: "/vps-hosting",
      title: "VPS & Cloud",
      description:
        "Full-root virtual servers with NVMe storage, dedicated CPU, and IPv6. Perfect for custom projects.",
      icon: "/images/icon-vps.png",
      tags: ["NVMe", "Root", "IPv6"],
    },
    {
      slug: "language",
      href: "/language-hosting",
      title: "Language Hosting",
      description:
        "First-class runtimes for Node.js, Python, Go, Rust, Java, PHP, and .NET â€” with persistent storage.",
      icon: "/images/icon-language.png",
      tags: ["Node", "Python", "Go", "Rust"],
    },
  ],
} as const;