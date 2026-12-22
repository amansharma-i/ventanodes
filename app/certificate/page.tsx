import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Award, ExternalLink, FileCheck } from "lucide-react";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Certificate — Udyam Registered & Verified",
  description:
    "View VentaNodes' official Udyam Registration Certificate — Government of India recognition proving we are a legally registered and verified company.",
  alternates: { canonical: "/certificate" },
  openGraph: {
    title: "VentaNodes Certificate — Udyam Registered & Verified",
    description:
      "Official Udyam Registration Certificate from the Government of India. VentaNodes is a legally registered and verified company.",
    images: ["/images/certi.png"],
  },
};

export default function CertificatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema(
              "certificate",
              "Certificate",
              "Udyam Registration Certificate of VentaNodes — Government of India."
            )
          ).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="relative">
        <section
          aria-labelledby="certificate-heading"
          className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground mb-8"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Certificate</span>
          </nav>

          {/* Header */}
          <header className="text-center mb-14">
            <Badge
              variant="secondary"
              className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
            >
              <Award className="h-3.5 w-3.5 mr-1.5 text-lavender-600" />
              Official Certificate
            </Badge>

            <h1
              id="certificate-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gradient-hero"
            >
              Udyam Registered &amp; Verified
            </h1>

            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
              VentaNodes is officially recognized by the Government of India
              under the Udyam Registration scheme — proof that we are a legally
              registered and verified company.
            </p>
          </header>

          {/* Certificate card */}
          <div className="relative rounded-3xl border border-border/60 bg-card/60 backdrop-blur overflow-hidden shadow-2xl shadow-lavender-500/10">
            <div className="p-4 sm:p-8">
              <Image
                src="/images/certi.png"
                alt="VentaNodes Udyam Registration Certificate issued by the Government of India"
                width={1200}
                height={1600}
                priority
                sizes="(min-width: 1024px) 900px, 100vw"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>

          {/* Trust highlights */}
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                Icon: ShieldCheck,
                title: "Government Recognized",
                body: "Registered under India's Ministry of MSME",
              },
              {
                Icon: FileCheck,
                title: "Legally Verified",
                body: "Business identity verified and documented",
              },
              {
                Icon: Award,
                title: "Trusted Hosting",
                body: "Serving customers with full accountability",
              },
            ].map(({ Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-5"
              >
                <div className="grid place-items-center h-11 w-11 rounded-2xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40 mb-3">
                  <Icon className="h-5 w-5 text-lavender-600 dark:text-lavender-300" />
                </div>
                <h2 className="text-base font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild className="rounded-full glow-primary">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-full">
              <Link href="/about">
                More About VentaNodes
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}