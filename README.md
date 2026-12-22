<div align="center">

# VentaNodes Landing

**Cozy game & application hosting, powered from Delhi, India.**

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-149eca?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Website](https://ventanodes.com) · [Client Panel](https://panel.ventanodes.com) · [Billing](https://billing.ventanodes.com) · [Discord](https://discord.gg/Venta)

</div>

---

## Overview

`ventanodes-landing` is the official marketing website and service catalog for **VentaNodes**, built with the Next.js App Router. It showcases game server hosting (Minecraft, Rust, GTA5, Palworld), Discord bot hosting, web & application hosting, VPS/cloud plans, and company/legal documentation.

## Features

- **Hosting Catalog & Dynamic Routes** — Category and sub-service pages under `app/categories` and `app/[category]/[sub]`.
- **Interactive Global Node Map** — Server location visualization powered by `react-simple-maps`.
- **Theme Support** — Light and dark mode switching via `next-themes`.
- **SEO & Structured Data** — Built-in `robots.ts`, `sitemap.ts`, `manifest.tsx`, OpenGraph metadata, and JSON-LD schemas (`Organization`, `WebSite`, `LocalBusiness`, `FAQ`, `Service`, `Breadcrumb`).
- **Legal & Trust Pages** — Dedicated pages for Terms of Service, Privacy Policy, Refund Policy, SLA, Acceptable Use Policy, Cookie Policy, Copyrights, Brand Guidelines, and Udyam Verification Certificate.
- **Performance Optimized** — AVIF/WebP image optimization, `lucide-react` package import optimization, and `poweredByHeader: false`.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **UI Library:** [React 19](https://react.dev)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) & [shadcn/ui](https://ui.shadcn.com) (`@base-ui/react`)
- **Icons:** [Lucide React](https://lucide.dev)
- **Maps:** [react-simple-maps](https://www.react-simple-maps.io)

## Project Structure

```text
├── app/                # Next.js App Router pages, API routes, metadata & legal routes
├── components/         # Page sections, layout components, and shadcn/ui primitives
├── data/               # Static JSON data (e.g., node status)
├── lib/                # Site config, catalog definitions, and JSON-LD helpers
├── public/             # Static assets and images
└── next.config.ts      # Next.js configuration and domain redirects
```

## Getting Started

### Prerequisites

- **Node.js** 20+ (recommended LTS)
- **npm** (or `pnpm` / `yarn` / `bun`)

### Installation

```bash
git clone https://github.com/ventanodes/ventanodes-landing.git
cd ventanodes-landing
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the codebase |

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before submitting a pull request.

## Security

If you discover a security vulnerability, please do not open a public issue. Review [SECURITY.md](SECURITY.md) for responsible disclosure instructions.

## License

This project is licensed under the [MIT License](LICENSE).
