import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  Mail,
  Receipt,
  Server,
  LayoutDashboard,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description:
    "Your VentaNodes order has been received. Check your email for your invoice and use the panel links below to get started.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
          {/* Decorative glow orbs */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-32 -left-32 h-[320px] w-[320px] sm:h-[520px] sm:w-[520px] rounded-full bg-lavender-400/25 blur-[80px] animate-blob" />
            <div className="absolute -top-20 right-[-10%] h-[260px] w-[260px] sm:h-[420px] sm:w-[420px] rounded-full bg-lavender-300/30 blur-[80px] animate-blob delay-300" />
          </div>

          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            {/* Big animated tick */}
            <div className="relative mx-auto mb-10 grid place-items-center">
              {/* Pulse rings */}
              <span className="absolute inline-block h-28 w-28 rounded-full bg-lavender-400/30 animate-pulse-ring" />
              <span className="absolute inline-block h-28 w-28 rounded-full bg-lavender-400/20 animate-pulse-ring-slow" />

              {/* Tick circle */}
              <div className="relative grid place-items-center h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-gradient-to-br from-lavender-500 to-lavender-600 shadow-2xl shadow-lavender-500/40 glow-primary-strong">
                <Check
                  className="h-12 w-12 sm:h-14 sm:w-14 text-white"
                  strokeWidth={3.5}
                />
              </div>
            </div>

            {/* Badge */}
            <Badge
              variant="secondary"
              className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1.5 text-lavender-600" />
              Order Confirmed
            </Badge>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Thank you for your{" "}
              <span className="text-gradient-hero">order!</span>
            </h1>

            {/* Subtext */}
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Your purchase was successful and your server is being prepared.
              We&apos;ve sent your invoice and setup details to your email.
            </p>

            {/* Invoice + email note */}
            <div className="mt-10 mx-auto max-w-lg rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-5 flex items-start gap-3 text-left">
              <div className="shrink-0 grid place-items-center h-10 w-10 rounded-xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
                <Mail className="h-5 w-5 text-lavender-600 dark:text-lavender-300" />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Invoice sent to your email
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Check your inbox (and spam folder) for your invoice,
                  credentials, and setup instructions. It usually arrives within
                  a few minutes.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="rounded-full glow-primary group"
              >
                <a href={site.links.panel} target="_blank" rel="noopener noreferrer">
                  <Server className="mr-2 h-4 w-4" />
                  Open Game Panel
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-full">
                <a
                  href={site.links.billing}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Billing Panel
                </a>
              </Button>
            </div>

            {/* Secondary help links */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <Link
                href="/contact"
                className="group rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-4 text-left hover:border-lavender-300/60 transition-colors"
              >
                <Receipt className="h-5 w-5 text-lavender-600 dark:text-lavender-300 mb-2" />
                <p className="text-sm font-semibold">View invoice</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Available in your billing panel
                </p>
              </Link>

              <a
                href={site.links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-4 text-left hover:border-lavender-300/60 transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-lavender-600 dark:text-lavender-300 mb-2" />
                <p className="text-sm font-semibold">Need help?</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Join our Discord for 24/7 support
                </p>
              </a>

              <Link
                href="/"
                className="group rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-4 text-left hover:border-lavender-300/60 transition-colors"
              >
                <Sparkles className="h-5 w-5 text-lavender-600 dark:text-lavender-300 mb-2" />
                <p className="text-sm font-semibold">Back to home</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Explore more VentaNodes services
                </p>
              </Link>
            </div>

            {/* Bottom note */}
            <p className="mt-14 text-xs text-muted-foreground">
              Didn&apos;t receive the email? Check spam or{" "}
              <Link
                href="/contact"
                className="text-lavender-600 hover:text-lavender-500 underline"
              >
                contact us
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}