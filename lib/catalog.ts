export type Plan = {
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  featured?: boolean;
};

export type SubCategory = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  tags: string[];
  plans?: Plan[];
};

export type Category = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  tags: string[];
  subcategories: SubCategory[];
};

export const catalog: Category[] = [
  {
    slug: "game-hosting",
    name: "Game Server Hosting",
    shortDescription: "Low-latency game servers with instant setup, mod support, and DDoS protection.",
    description: "Host your own game server on our Delhi, India node — built for competitive latency, one-click mod installs, and rock-solid uptime. Whether you're running a small friend group or a public community, we've got you covered.",
    image: "/images/categories/game-hosting.png",
    icon: "/images/icon-game.png",
    tags: ["Minecraft", "Rust", "GTA5", "Palworld", "Hytale", "Mods", "DDoS Protection"],
    subcategories: [
      {
        slug: "minecraft",
        name: "Minecraft Server Hosting",
        shortDescription: "Java & Bedrock Minecraft servers with mod & plugin support.",
        description: "Spin up your own Minecraft server in seconds. Full support for Java and Bedrock editions, Paper, Spigot, Fabric, Forge, and modpacks. One-click plugin installs, automatic backups, and a control panel that makes admin work painless.",
        image: "/images/subcategories/minecraft.png",
        icon: "/images/subcategories/minecraft-icon.png",
        tags: ["Java", "Bedrock", "Paper", "Spigot", "Fabric", "Forge", "Modpacks"],
      },
      {
        slug: "rust",
        name: "Rust Server Hosting",
        shortDescription: "High-performance Rust servers with Oxide/Carbon plugin support.",
        description: "Run your own Rust server with complete control. Oxide and Carbon plugin support, auto-wipe scheduling, custom maps, and the performance you need to handle 200+ players without a hiccup.",
        image: "/images/subcategories/rust.png",
        icon: "/images/subcategories/rust-icon.png",
        tags: ["Oxide", "Carbon", "Plugins", "Auto-wipe", "Custom Maps"],
      },
      {
        slug: "palworld",
        name: "Palworld Server Hosting",
        shortDescription: "Palworld dedicated servers with mod support and instant setup.",
        description: "Dedicated Palworld servers tuned for smooth performance. Full mod support, custom settings, and automatic updates whenever Pocketpair ships new content.",
        image: "/images/subcategories/palworld.png",
        icon: "/images/subcategories/palworld-icon.png",
        tags: ["Mods", "Auto-update", "Custom Settings", "Dedicated"],
      },
      {
        slug: "hytale",
        name: "Hytale Server Hosting",
        shortDescription: "Be ready for Hytale day one — pre-order your server now.",
        description: "Hytale is coming, and we'll be ready. Reserve your server slot today and get instant deployment the moment Hytale launches. Full mod support planned, generous resources, and priority launch-day setup.",
        image: "/images/subcategories/hytale.png",
        icon: "/images/subcategories/hytale-icon.png",
        tags: ["Pre-order", "Launch Day Ready", "Mods", "Priority Setup"],
      },
      {
        slug: "gta5",
        name: "GTA5 (FiveM) Server Hosting",
        shortDescription: "FiveM roleplay servers with custom scripts and mod support.",
        description: "Build your dream FiveM server — roleplay, racing, or freeroam. Full script support, custom resources, txAdmin included, and the CPU headroom you need for heavy scripts.",
        image: "/images/subcategories/gta5.png",
        icon: "/images/subcategories/gta5-icon.png",
        tags: ["FiveM", "txAdmin", "Scripts", "Roleplay", "Custom Resources"],
      },
    ],
  },
  {
    slug: "discord-bot-hosting",
    name: "Discord Bot Hosting",
    shortDescription: "24/7 uptime for your Discord bot — deploy in seconds from Git or ZIP.",
    description: "Keep your bot online 24/7 with zero downtime. Deploy from GitHub, upload a ZIP, or use our web editor. Persistent storage, environment variables, and log streaming built-in.",
    image: "/images/categories/discord-bot-hosting.png",
    icon: "/images/icon-discord-bot.png",
    tags: ["Node.js", "Python", "Java", "24/7 Uptime", "Git Deploy"],
    subcategories: [
      {
        slug: "nodejs",
        name: "Node.js Discord Bots",
        shortDescription: "Host Discord.js, Eris, and Sapphire bots with zero config.",
        description: "Deploy your Node.js Discord bot in seconds. Full npm support, environment variables, persistent storage, and automatic restarts on crash. Perfect for discord.js, Eris, and Sapphire frameworks.",
        image: "/images/subcategories/discord-nodejs.png",
        icon: "/images/subcategories/discord-nodejs-icon.png",
        tags: ["discord.js", "Eris", "Sapphire", "npm", "TypeScript"],
      },
      {
        slug: "python",
        name: "Python Discord Bots",
        shortDescription: "Host discord.py, nextcord, and Pycord bots with full pip support.",
        description: "Run your Python Discord bot with full pip and virtualenv support. Perfect for discord.py, nextcord, Pycord, and Hikari. Automatic dependency installs from requirements.txt.",
        image: "/images/subcategories/discord-python.png",
        icon: "/images/subcategories/discord-python-icon.png",
        tags: ["discord.py", "nextcord", "Pycord", "Hikari", "pip"],
      },
    ],
  },
  {
    slug: "web-hosting",
    name: "Web Hosting",
    shortDescription: "Fast, secure web hosting with free SSL and one-click installs.",
    description: "Launch your website on fast NVMe storage with free SSL, daily backups, and one-click installs for WordPress, Next.js, and static sites. All hosted from our Delhi, India node.",
    image: "/images/categories/web-hosting.png",
    icon: "/images/icon-web.png",
    tags: ["WordPress", "Next.js", "Static Sites", "Free SSL", "Daily Backups"],
    subcategories: [
      {
        slug: "wordpress",
        name: "WordPress Hosting",
        shortDescription: "Managed WordPress with auto-updates and one-click installs.",
        description: "Optimized WordPress hosting with automatic core updates, plugin compatibility, staging environments, and free SSL. Perfect for blogs, business sites, and WooCommerce stores.",
        image: "/images/subcategories/wordpress.png",
        icon: "/images/subcategories/wordpress-icon.png",
        tags: ["WooCommerce", "Staging", "Auto-updates", "Free SSL"],
      },
      {
        slug: "nextjs",
        name: "Next.js Hosting",
        shortDescription: "Deploy Next.js apps with automatic builds and edge caching.",
        description: "Full Next.js support — App Router, Server Components, API routes, and ISR. Connect your Git repo, push, and we handle the rest. Zero-config deployments with automatic HTTPS.",
        image: "/images/subcategories/nextjs.png",
        icon: "/images/subcategories/nextjs-icon.png",
        tags: ["App Router", "SSR", "ISR", "Git Deploy", "Edge Cache"],
      },
      {
        slug: "static",
        name: "Static Site Hosting",
        shortDescription: "Host Astro, Hugo, Jekyll, and Vite sites on a global CDN.",
        description: "Blazing-fast static hosting for Astro, Hugo, Jekyll, Vite, and SvelteKit. Auto-deploy from Git, instant rollbacks, and edge caching worldwide.",
        image: "/images/subcategories/static.png",
        icon: "/images/subcategories/static-icon.png",
        tags: ["Astro", "Hugo", "Jekyll", "Vite", "CDN"],
      },
    ],
  },
  {
    slug: "application-hosting",
    name: "Application Hosting",
    shortDescription: "Deploy APIs, workers, and microservices with auto-scaling.",
    description: "Host APIs, background workers, and microservices with automatic scaling, health checks, and instant rollbacks. Git-based deploys with zero downtime.",
    image: "/images/categories/application-hosting.png",
    icon: "/images/icon-app.png",
    tags: ["APIs", "Workers", "Microservices", "Auto-scaling", "Git Deploy"],
    subcategories: [
      {
        slug: "nodejs",
        name: "Node.js Application Hosting",
        shortDescription: "Host Express, Fastify, NestJS, and Hono APIs with zero config.",
        description: "Deploy Node.js apps from Git with automatic builds, health checks, and horizontal scaling. Perfect for Express, Fastify, NestJS, Hono, and tRPC backends.",
        image: "/images/subcategories/app-nodejs.png",
        icon: "/images/subcategories/app-nodejs-icon.png",
        tags: ["Express", "Fastify", "NestJS", "Hono", "tRPC"],
      },
      {
        slug: "python",
        name: "Python Application Hosting",
        shortDescription: "Deploy FastAPI, Django, and Flask apps with one command.",
        description: "Full Python app hosting with FastAPI, Django, Flask, and Starlette support. Automatic dependency installs, WSGI/ASGI support, and worker scaling built-in.",
        image: "/images/subcategories/app-python.png",
        icon: "/images/subcategories/app-python-icon.png",
        tags: ["FastAPI", "Django", "Flask", "Starlette", "ASGI"],
      },
      {
        slug: "docker",
        name: "Docker Container Hosting",
        shortDescription: "Deploy any Docker image with persistent volumes.",
        description: "Run any Docker container on our infrastructure. Bring your own image, define environment variables and volumes, and we'll handle the rest with automatic restarts and health checks.",
        image: "/images/subcategories/docker.png",
        icon: "/images/subcategories/docker-icon.png",
        tags: ["Docker", "Compose", "Volumes", "Health Checks"],
      },
    ],
  },
  {
    slug: "vps-hosting",
    name: "VPS & Cloud Hosting",
    shortDescription: "Full-root virtual servers with NVMe storage and IPv6.",
    description: "Full control virtual servers with root access, NVMe storage, dedicated CPU cores, and IPv6. Perfect for custom projects that need more than shared hosting.",
    image: "/images/categories/vps-hosting.png",
    icon: "/images/icon-vps.png",
    tags: ["Root Access", "NVMe", "IPv6", "Dedicated CPU", "Custom OS"],
    subcategories: [],
  },
  {
    slug: "language-hosting",
    name: "Language Runtime Hosting",
    shortDescription: "First-class runtimes for Node, Python, Go, Rust, Java, and PHP.",
    description: "Deploy code in your favorite language with persistent storage and automatic HTTPS. We support every major runtime — pick your language and start building.",
    image: "/images/categories/language-hosting.png",
    icon: "/images/icon-language.png",
    tags: ["Node.js", "Python", "Go", "Rust", "Java", "PHP", ".NET"],
    subcategories: [
      {
        slug: "nodejs",
        name: "Node.js Runtime",
        shortDescription: "Node 18, 20, and 22 with persistent storage.",
        description: "Run any Node.js project with full npm and pnpm support. Choose from Node 18, 20, or 22 — we keep them patched and ready.",
        image: "/images/subcategories/lang-nodejs.png",
        icon: "/images/subcategories/lang-nodejs-icon.png",
        tags: ["Node 18", "Node 20", "Node 22", "npm", "pnpm"],
      },
      {
        slug: "python",
        name: "Python Runtime",
        shortDescription: "Python 3.10, 3.11, and 3.12 with pip and poetry.",
        description: "Run Python projects with pip, poetry, and virtualenv support. Choose from Python 3.10, 3.11, or 3.12.",
        image: "/images/subcategories/lang-python.png",
        icon: "/images/subcategories/lang-python-icon.png",
        tags: ["Python 3.10", "3.11", "3.12", "pip", "poetry"],
      },
      {
        slug: "go",
        name: "Go Runtime",
        shortDescription: "Go 1.21, 1.22, and 1.23 with module support.",
        description: "Deploy Go binaries with full module support. Pre-installed versions include Go 1.21, 1.22, and 1.23.",
        image: "/images/subcategories/lang-go.png",
        icon: "/images/subcategories/lang-go-icon.png",
        tags: ["Go 1.21", "1.22", "1.23", "Modules"],
      },
      {
        slug: "rust-lang",
        name: "Rust Runtime",
        shortDescription: "Rust stable and nightly with cargo support.",
        description: "Build and run Rust projects with full cargo support. Both stable and nightly toolchains are available.",
        image: "/images/subcategories/lang-rust.png",
        icon: "/images/subcategories/lang-rust-icon.png",
        tags: ["Stable", "Nightly", "Cargo", "Rustup"],
      },
      {
        slug: "java",
        name: "Java Runtime",
        shortDescription: "Java 17, 21, and 23 with Maven and Gradle.",
        description: "Run Java apps with JDK 17, 21, or 23. Full Maven and Gradle build support with dependency caching.",
        image: "/images/subcategories/lang-java.png",
        icon: "/images/subcategories/lang-java-icon.png",
        tags: ["JDK 17", "21", "23", "Maven", "Gradle"],
      },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return catalog.find((c) => c.slug === slug);
}

export function getSubCategory(
  categorySlug: string,
  subSlug: string
): { category: Category; subcategory: SubCategory } | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const subcategory = category.subcategories.find((s) => s.slug === subSlug);
  if (!subcategory) return undefined;
  return { category, subcategory };
}

export function getAllCategorySlugs(): string[] {
  return catalog.map((c) => c.slug);
}

export function getAllSubCategoryPaths(): { category: string; sub: string }[] {
  const paths: { category: string; sub: string }[] = [];
  for (const c of catalog) {
    for (const s of c.subcategories) {
      paths.push({ category: c.slug, sub: s.slug });
    }
  }
  return paths;
}