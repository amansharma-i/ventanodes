import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronRight } from "lucide-react";
import { catalog, getCategory } from "@/lib/catalog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return catalog.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.shortDescription,
    alternates: { canonical: `/${category.slug}` },
    openGraph: {
      title: `${category.name} | VentaNodes`,
      description: category.shortDescription,
      images: [category.image],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: category.name,
            description: category.description,
            url: `https://ventanodes.com/${category.slug}`,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative pt-16 pb-12 sm:pt-24 sm:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-muted-foreground mb-10 flex-wrap justify-center"
            >
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/categories" className="hover:text-foreground">Categories</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">{category.name}</span>
            </nav>

            <div className="max-w-2xl mx-auto text-center">
              <Badge
                variant="secondary"
                className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
              >
                {category.name}
              </Badge>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Choose Your <span className="text-gradient-lavender">Platform</span>
              </h1>

              <p className="mt-5 text-lg text-muted-foreground">
                {category.shortDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Subcategories grid */}
        <section className="relative pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {category.subcategories.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/${category.slug}/${sub.slug}`}
                    className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-3xl"
                  >
                    <Card className="relative h-full overflow-hidden rounded-3xl border border-border/60 bg-card/90 transition-all group-hover:-translate-y-1 group-hover:border-lavender-300/60 group-hover:shadow-2xl group-hover:shadow-lavender-500/10">
                      <CardContent className="p-7">
                        <div className="flex items-start justify-between">
                          <div className="grid place-items-center h-14 w-14 rounded-2xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
                            <Image
                              src={sub.icon}
                              alt=""
                              width={32}
                              height={32}
                              className="h-8 w-8 object-contain"
                            />
                          </div>
                          <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-lavender-600" />
                        </div>

                        <h2 className="mt-5 text-xl font-semibold tracking-tight">
                          {sub.name}
                        </h2>
                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                          {sub.shortDescription}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {sub.tags.slice(0, 4).map((t) => (
                            <li key={t}>
                              <Badge variant="outline" className="rounded-full text-[11px]">
                                {t}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-border/60 bg-card/40 backdrop-blur p-10 sm:p-14 text-center max-w-2xl mx-auto">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {category.name} — plans coming soon
                </h2>
                <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                  We&apos;re finalizing plans for this category. Join our Discord to be notified first.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button size="lg" asChild className="rounded-full glow-primary">
                    <a href={site.links.discord}>Join Discord</a>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-full">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            )}

            {/* Bottom CTA */}
            {category.subcategories.length > 0 && (
              <div className="mt-16 rounded-3xl border border-border/60 bg-gradient-to-br from-lavender-100/60 via-card/60 to-lavender-200/40 dark:from-lavender-900/30 dark:via-card/60 dark:to-lavender-800/20 backdrop-blur p-10 sm:p-14 text-center max-w-4xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Ready to get started?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Deploy your {category.name.toLowerCase()} in under 60 seconds.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button size="lg" asChild className="rounded-full glow-primary">
                    <a href="/#services">
                      Buy Now <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="rounded-full">
                    <a href={site.links.discord}>Ask in Discord</a>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}