import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { ArrowRight } from "lucide-react";

type Service = (typeof site.services)[number] & { featured?: boolean };

export function Services() {
  const services = site.services as readonly Service[];
  const featured = services.filter((s) => s.featured);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <Badge
            variant="secondary"
            className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
          >
            Services
          </Badge>
          <h2
            id="services-heading"
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            Everything you need.{" "}
            <span className="text-gradient-lavender">Nothing you don&apos;t.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Our most popular hosting products. All deployed from our cozy Delhi
            node in seconds.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((s) => (
            <Link
              key={s.slug}
              href={s.href}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-3xl"
            >
              <Card className="relative h-full overflow-hidden rounded-3xl border border-border/60 bg-card/90 transition-all group-hover:-translate-y-1 group-hover:border-lavender-300/60 group-hover:shadow-2xl group-hover:shadow-lavender-500/10">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-lavender-100/0 via-lavender-100/0 to-lavender-200/0 opacity-0 transition-opacity group-hover:opacity-100 dark:from-lavender-900/0 dark:to-lavender-800/20" />
                <CardContent className="relative p-7">
                  <div className="flex items-start justify-between">
                    <div className="grid place-items-center h-14 w-14 rounded-2xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
                      <Image
                        src={s.icon}
                        alt=""
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-lavender-600" />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t}>
                        <Badge
                          variant="outline"
                          className="rounded-full text-[11px] font-medium border-border/70"
                        >
                          {t}
                        </Badge>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant="ghost"
                    className="mt-6 w-full justify-between rounded-full border border-border/60 hover:bg-lavender-50 dark:hover:bg-lavender-900/30"
                    tabIndex={-1}
                  >
                    <span>
                      Explore {s.title}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button size="lg" asChild className="rounded-full glow-primary">
            <Link href="/categories">
              Show more categories
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full">
            <a href="/#services">Browse all plans</a>
          </Button>
        </div>
      </div>
    </section>
  );
}