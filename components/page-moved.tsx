import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, AlertCircle } from "lucide-react";

type Props = {
  newHref: string;
  newLabel: string;
};

export function PageMoved({ newHref, newLabel }: Props) {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="grid place-items-center h-20 w-20 mx-auto mb-8 rounded-3xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
              <AlertCircle className="h-10 w-10 text-lavender-600 dark:text-lavender-300" />
            </div>

            <Badge
              variant="secondary"
              className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
            >
              Page Moved
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              This page has{" "}
              <span className="text-gradient-lavender">moved.</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              We&apos;ve updated our site structure. You can find this content
              at its new location by clicking the button below.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="rounded-full glow-primary group"
              >
                <Link href={newHref}>
                  Visit {newLabel}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full"
              >
                <Link href="/">Back to home</Link>
              </Button>
            </div>

            <p className="mt-12 text-xs text-muted-foreground">
              You&apos;ll be able to find this content at{" "}
              <span className="font-mono text-foreground">{newHref}</span>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}