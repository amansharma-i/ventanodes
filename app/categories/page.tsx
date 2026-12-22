import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Categories",
  description:
    "Browse all VentaNodes hosting categories — game server hosting, Discord bot hosting, web hosting, application hosting, VPS, and language runtime hosting.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "All Hosting Categories | VentaNodes",
    description:
      "Game servers, Discord bots, web hosting, apps, VPS, and language runtimes — all from our Delhi, India node.",
  },
};

export default function CategoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "All Hosting Categories",
            description:
              "Browse all VentaNodes hosting categories and subcategories.",
            url: "https://ventanodes.com/categories",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-muted-foreground mb-8"
            >
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">Categories</span>
            </nav>

            <div className="max-w-3xl">
              <Badge
                variant="secondary"
                className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
              >
                <Layers className="h-3.5 w-3.5 mr-1.5 text-lavender-600" />
                All Categories
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Every category.{" "}
                <span className="text-gradient-lavender">One cozy home.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
                From game servers to language runtimes — pick your category and
                drill into the platform you need. All plans deploy instantly
                from our Delhi, India node.
              </p>
            </div>
          </div>
        </section>

        {/* Categories grid */}
        <section className="relative pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {catalog.map((cat) => (
                <Card
                  key={cat.slug}
                  className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/90 transition-all hover:-translate-y-1 hover:border-lavender-300/60 hover:shadow-2xl hover:shadow-lavender-500/10"
                >
                  <Link
                    href={`/${cat.slug}`}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-3xl"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                    </div>

                    <CardContent className="relative p-7 -mt-16">
                      <div className="grid place-items-center h-14 w-14 rounded-2xl bg-lavender-100 dark:bg-lavender-900/60 border border-lavender-200/60 dark:border-lavender-700/40 backdrop-blur mb-4">
                        <Image
                          src={cat.icon}
                          alt=""
                          width={32}
                          height={32}
                          className="h-8 w-8 object-contain"
                        />
                      </div>

                      <h2 className="text-2xl font-semibold tracking-tight">
                        {cat.name}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {cat.shortDescription}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {cat.tags.slice(0, 5).map((t) => (
                          <li key={t}>
                            <Badge
                              variant="outline"
                              className="rounded-full text-[11px]"
                            >
                              {t}
                            </Badge>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-lavender-600 group-hover:text-lavender-500">
                          {cat.subcategories.length > 0
                            ? `${cat.subcategories.length} platform${
                                cat.subcategories.length > 1 ? "s" : ""
                              }`
                            : "Full root VPS"}
                        </span>
                        <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-lavender-600" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-16 rounded-3xl border border-border/60 bg-gradient-to-br from-lavender-100/60 via-card/60 to-lavender-200/40 dark:from-lavender-900/30 dark:via-card/60 dark:to-lavender-800/20 backdrop-blur p-10 sm:p-14 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Not sure what you need?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
                Ask us on Discord — our team helps you pick the right plan in
                under a minute.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" asChild className="rounded-full glow-primary">
                  <a href={site.links.discord}>Join Discord</a>
                </Button>
                <Button size="lg" variant="outline" asChild className="rounded-full">
                  <a href="/#services">Browse Plans</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}