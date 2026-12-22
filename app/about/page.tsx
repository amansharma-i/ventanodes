import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/lib/site";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VentaNodes — an Udyam Registered hosting company from Delhi, India, providing cozy game and application hosting.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema(
              "about",
              "About Us",
              "Learn about VentaNodes — an Udyam Registered hosting company from Delhi, India."
            )
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="About Us"
        updated="October 2026"
        description="The story behind VentaNodes — cozy hosting, built in Delhi."
      >
        <h2>Who we are</h2>
        <p>
          <strong>VentaNodes</strong> is an Udyam Registered and Verified
          company based in Delhi, India. We provide low-latency game hosting,
          Discord bot hosting, web hosting, application hosting, and VPS
          solutions for creators, gamers, and small businesses across South
          Asia.
        </p>

        <h2>Our mission</h2>
        <p>
          Hosting should feel cozy, not corporate. We built VentaNodes to give
          gamers and developers a friendly, reliable home for their projects —
          without the noisy upsells or confusing dashboards.
        </p>

        <h2>Where we operate</h2>
        <p>
          Our primary node is located in <strong>Delhi, India</strong>, offering
          low-latency connections throughout India and neighboring regions.
        </p>

        <h2>What makes us different</h2>
        <ul>
          <li>Udyam Registered &amp; Verified company</li>
          <li>Real, human support on Discord</li>
          <li>Transparent, cozy pricing</li>
          <li>Instant deployment via our panel</li>
        </ul>

        <h2>Get in touch</h2>
        <p>
          Join our{" "}
          <a href={site.links.discord} target="_blank" rel="noopener noreferrer">
            Discord server
          </a>{" "}
          or email us at{" "}
          <a href={`mailto:${site.links.email}`}>{site.links.email}</a>.
        </p>
      </LegalLayout>
    </>
  );
}