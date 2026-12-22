import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Sparkles, Clock } from "lucide-react";
import { getAllSubCategoryPaths, getSubCategory } from "@/lib/catalog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ category: string; sub: string }> };

export async function generateStaticParams() {
  return getAllSubCategoryPaths().map((p) => ({
    category: p.category,
    sub: p.sub,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: cSlug, sub: sSlug } = await params;
  const result = getSubCategory(cSlug, sSlug);
  if (!result) return {};
  return {
    title: result.subcategory.name,
    description: result.subcategory.shortDescription,
    alternates: { canonical: `/${cSlug}/${sSlug}` },
    openGraph: {
      title: `${result.subcategory.name} | VentaNodes`,
      description: result.subcategory.shortDescription,
    },
  };
}

export default async function SubCategoryPage({ params }: Props) {
  const { category: cSlug, sub: sSlug } = await params;
  const result = getSubCategory(cSlug, sSlug);
  if (!result) notFound();
  const { category, subcategory } = result;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: subcategory.name,
            description: subcategory.description,
            brand: { "@type": "Brand", name: "VentaNodes" },
            category: category.name,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-muted-foreground mb-10 flex-wrap justify-center"
            >
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/categories" className="hover:text-foreground">
                Categories
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                href={`/${category.slug}`}
                className="hover:text-foreground"
              >
                {category.name}
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">
                {subcategory.name}
              </span>
            </nav>

            {/* Header */}
            <div className="text-center">
              <Badge
                variant="secondary"
                className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
              >
                {category.name}
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                {subcategory.name}
              </h1>

              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                {subcategory.description}
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-2">
                {subcategory.tags.map((t) => (
                  <li key={t}>
                    <Badge variant="outline" className="rounded-full text-xs">
                      {t}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coming Soon card */}
            <div className="mt-16 rounded-3xl border border-border/60 bg-gradient-to-br from-lavender-100/60 via-card/60 to-lavender-200/40 dark:from-lavender-900/30 dark:via-card/60 dark:to-lavender-800/20 backdrop-blur p-10 sm:p-16 text-center shadow-xl shadow-lavender-500/5">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-lavender-100 dark:bg-lavender-900/60 border border-lavender-200/60 dark:border-lavender-700/40 mb-6">
                <Clock className="h-7 w-7 text-lavender-600 dark:text-lavender-300" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                <span className="text-gradient-lavender">Coming Soon</span>
              </h2>

              <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
                We&apos;re putting the finishing touches on our{" "}
                {subcategory.name.toLowerCase()} plans. Pricing, specs, and
                instant deployment are on the way.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Button
                  size="lg"
                  asChild
                  className="rounded-full glow-primary"
                >
                  <a href={site.links.discord}>
                    Join Discord for updates
                    <Sparkles className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-full"
                >
                  <Link href={`/${category.slug}`}>
                    Back to {category.name}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Other platforms */}
            {category.subcategories.length > 1 && (
              <div className="mt-16">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground text-center mb-6">
                  Other {category.name} platforms
                </h3>
                <ul className="flex flex-wrap justify-center gap-2">
                  {category.subcategories
                    .filter((s) => s.slug !== subcategory.slug)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${category.slug}/${s.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/60 backdrop-blur px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-lavender-300/60 transition-colors"
                        >
                          {s.name}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}