import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { CopyHexButton } from "@/components/copy-hex-button";
import { Palette, Type, Image as ImageIcon, CheckCircle2, XCircle, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Brand Guidelines",
  description:
    "VentaNodes brand guidelines — official logos, color palette, typography, and usage rules for press, partners, and developers.",
  alternates: { canonical: "/brand" },
};

const colors = [
  { name: "Lavender 50",  hex: "#F8F7FC", bg: "bg-[#F8F7FC]", fg: "text-[#1A1326]" },
  { name: "Lavender 100", hex: "#EDE9FE", bg: "bg-[#EDE9FE]", fg: "text-[#1A1326]" },
  { name: "Lavender 200", hex: "#DDD6FE", bg: "bg-[#DDD6FE]", fg: "text-[#1A1326]" },
  { name: "Lavender 300", hex: "#C4B5FD", bg: "bg-[#C4B5FD]", fg: "text-[#1A1326]" },
  { name: "Lavender 400", hex: "#A78BFA", bg: "bg-[#A78BFA]", fg: "text-white"     },
  { name: "Lavender 500", hex: "#8B5CF6", bg: "bg-[#8B5CF6]", fg: "text-white"     },
  { name: "Lavender 600", hex: "#7C3AED", bg: "bg-[#7C3AED]", fg: "text-white"     },
  { name: "Lavender 700", hex: "#6D28D9", bg: "bg-[#6D28D9]", fg: "text-white"     },
  { name: "Lavender 800", hex: "#5B21B6", bg: "bg-[#5B21B6]", fg: "text-white"     },
  { name: "Lavender 900", hex: "#4C1D95", bg: "bg-[#4C1D95]", fg: "text-white"     },
];

const accents = [
  { name: "Foreground",  hex: "#1A1326", bg: "bg-[#1A1326]", fg: "text-white" },
  { name: "Background",  hex: "#F8F7FC", bg: "bg-[#F8F7FC]", fg: "text-[#1A1326]", border: true },
  { name: "Card",        hex: "#FFFFFF", bg: "bg-white",     fg: "text-[#1A1326]", border: true },
  { name: "WhatsApp",    hex: "#25D366", bg: "bg-[#25D366]", fg: "text-white" },
  { name: "Success",     hex: "#10B981", bg: "bg-emerald-500", fg: "text-white" },
  { name: "Danger",      hex: "#EF4444", bg: "bg-red-500",   fg: "text-white" },
];

export default function BrandPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Brand Guidelines",
            description:
              "VentaNodes official brand assets, colors, typography, and usage rules.",
            url: "https://ventanodes.com/brand",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-16 pb-12 sm:pt-24 sm:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-muted-foreground mb-10"
            >
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">Brand Guidelines</span>
            </nav>

            <div className="max-w-2xl">
              <Badge
                variant="secondary"
                className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
              >
                Brand Kit
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                VentaNodes{" "}
                <span className="text-gradient-lavender">brand guidelines.</span>
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                Official logos, colors, and typography for press, partners, and
                developers. Use these assets consistently to keep our brand
                cohesive.
              </p>
            </div>
          </div>
        </section>

        {/* Logos */}
        <section className="relative pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="mb-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <ImageIcon className="h-5 w-5 text-lavender-600" />
                <h2 className="text-2xl font-bold tracking-tight">Logos</h2>
              </div>
              <p className="text-muted-foreground max-w-2xl">
                Use the primary logo on light backgrounds. Keep clear space
                around the logo equal to the height of the &quot;V&quot; mark.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Primary logo */}
              <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur p-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                  Primary Logo — Light
                </p>
                <div className="rounded-2xl bg-white p-8 grid place-items-center min-h-[160px]">
                  <Image
                    src="/images/logo.png"
                    alt="VentaNodes primary logo"
                    width={260}
                    height={64}
                    className="h-14 w-auto"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    /images/logo.png
                  </p>
                  <a
                    href="/images/logo.png"
                    download
                    className="text-xs font-medium text-lavender-600 hover:text-lavender-500"
                  >
                    Download
                  </a>
                </div>
              </div>

              {/* Dark logo */}
              <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur p-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                  Primary Logo — Dark
                </p>
                <div className="rounded-2xl bg-[#0F0D1A] p-8 grid place-items-center min-h-[160px]">
                  <Image
                    src="/images/logo.png"
                    alt="VentaNodes dark logo"
                    width={260}
                    height={64}
                    className="h-14 w-auto brightness-0 invert"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Same file, inverted
                  </p>
                  <span className="text-xs text-muted-foreground">For dark UI</span>
                </div>
              </div>

              {/* Icon mark */}
              <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur p-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                  Icon Mark
                </p>
                <div className="rounded-2xl bg-white p-8 grid place-items-center min-h-[160px]">
                  <Image
                    src="/images/logo-mark.png"
                    alt="VentaNodes icon mark"
                    width={96}
                    height={96}
                    className="h-20 w-20 object-contain"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    /images/logo-mark.png
                  </p>
                  <a
                    href="/images/logo-mark.png"
                    download
                    className="text-xs font-medium text-lavender-600 hover:text-lavender-500"
                  >
                    Download
                  </a>
                </div>
              </div>

              {/* Favicon */}
              <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur p-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                  Favicon
                </p>
                <div className="rounded-2xl bg-white p-8 grid place-items-center min-h-[160px] gap-4">
                  <Image
                    src="/favicon.ico"
                    alt="VentaNodes favicon"
                    width={48}
                    height={48}
                    className="h-12 w-12"
                    unoptimized
                  />
                  <div className="flex gap-2">
                    <span className="h-8 w-8 rounded bg-white border" />
                    <span className="h-8 w-8 rounded bg-[#0F0D1A]" />
                    <span className="h-8 w-8 rounded bg-[#8B5CF6]" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">/favicon.ico</p>
                  <a
                    href="/favicon.ico"
                    download
                    className="text-xs font-medium text-lavender-600 hover:text-lavender-500"
                  >
                    Download
                  </a>
                </div>
              </div>
            </div>

            {/* Usage rules */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <h3 className="font-semibold">Do</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Use the provided logo files as-is</li>
                  <li>• Maintain clear space equal to the &quot;V&quot; height</li>
                  <li>• Use light logo on light backgrounds</li>
                  <li>• Use inverted logo on dark backgrounds</li>
                  <li>• Use the icon mark when space is tight</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-red-500/30 bg-red-500/5 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <h3 className="font-semibold">Don&apos;t</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Recolor, distort, or rotate the logo</li>
                  <li>• Add effects, shadows, or gradients</li>
                  <li>• Place on low-contrast backgrounds</li>
                  <li>• Crop or alter proportions</li>
                  <li>• Use outdated versions of the logo</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="relative pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="mb-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <Palette className="h-5 w-5 text-lavender-600" />
                <h2 className="text-2xl font-bold tracking-tight">Color Palette</h2>
              </div>
              <p className="text-muted-foreground max-w-2xl">
                Our primary palette is lavender — cozy, calm, and modern.
                Lavender 500 is the brand&apos;s signature color.
              </p>
            </header>

            {/* Primary lavender scale */}
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Lavender Scale
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
              {colors.map((c) => (
                <div
                  key={c.name}
                  className="group rounded-2xl overflow-hidden border border-border/60"
                >
                  <div className={`aspect-square ${c.bg} grid place-items-end p-3`}>
                    <span className={`text-[10px] font-mono ${c.fg} opacity-70`}>
                      {c.hex}
                    </span>
                  </div>
                  <div className="p-3 bg-card">
                    <p className="text-xs font-medium">{c.name}</p>
                    <div className="mt-1">
                      <CopyHexButton hex={c.hex} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Accents */}
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Accent &amp; Semantic
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {accents.map((c) => (
                <div
                  key={c.name}
                  className="group rounded-2xl overflow-hidden border border-border/60"
                >
                  <div className={`aspect-square ${c.bg} grid place-items-end p-3 ${c.border ? "border-b border-border/60" : ""}`}>
                    <span className={`text-[10px] font-mono ${c.fg} opacity-70`}>
                      {c.hex}
                    </span>
                  </div>
                  <div className="p-3 bg-card">
                    <p className="text-xs font-medium">{c.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="relative pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="mb-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <Type className="h-5 w-5 text-lavender-600" />
                <h2 className="text-2xl font-bold tracking-tight">Typography</h2>
              </div>
              <p className="text-muted-foreground max-w-2xl">
                We use <strong>Quicksand</strong> — a rounded geometric sans
                that feels cozy yet modern.
              </p>
            </header>

            <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur p-8 space-y-8">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  Display · 48–72px · 700
                </p>
                <p className="text-4xl sm:text-5xl font-bold tracking-tight">
                  Hosting that feels cozy.
                </p>
              </div>

              <div className="border-t border-border/60 pt-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  Heading · 24–32px · 600
                </p>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  Performance that feels unfair.
                </p>
              </div>

              <div className="border-t border-border/60 pt-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  Body · 16–18px · 400
                </p>
                <p className="text-base text-muted-foreground max-w-2xl">
                  Low-latency game servers for Minecraft, Rust, GTA5, Palworld,
                  Discord bots, apps, and more — hosted from our cozy Delhi,
                  India node.
                </p>
              </div>

              <div className="border-t border-border/60 pt-8">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  Mono · 12–14px
                </p>
                <code className="text-sm font-mono text-lavender-600 dark:text-lavender-400">
                  npm install @ventanodes/cli
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="relative pb-24 sm:pb-32">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-border/60 bg-gradient-to-br from-lavender-100/60 via-card/60 to-lavender-200/40 dark:from-lavender-900/30 dark:via-card/60 dark:to-lavender-800/20 backdrop-blur p-10 sm:p-14 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Need custom brand assets?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
                For press kits, partner logos, or marketing materials — reach
                out and we&apos;ll help you out.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="https://discord.gg/Venta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors glow-primary"
                >
                  Ask in Discord
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 backdrop-blur px-6 py-3 text-sm font-medium hover:bg-secondary/70 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}