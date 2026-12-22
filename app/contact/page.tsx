import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/lib/site";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with VentaNodes support via Discord, email, or our billing portal.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema(
              "contact",
              "Contact Us",
              "Get in touch with VentaNodes support."
            )
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Contact Us"
        updated="October 2026"
        description="We're here to help — reach out anytime."
      >
        <h2>Discord (fastest)</h2>
        <p>
          Join our community and open a ticket:{" "}
          <a href={site.links.discord} target="_blank" rel="noopener noreferrer">
            discord.gg/Venta
          </a>
        </p>

        <h2>Email</h2>
        <p>
          For billing, legal, or general inquiries:{" "}
          <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
        </p>

        <h2>Billing &amp; Panel</h2>
        <ul>
          <li>
            <a href={site.links.billing} target="_blank" rel="noopener noreferrer">
              Billing Portal
            </a>{" "}
            — invoices, renewals, payment methods
          </li>
          <li>
            <a href={site.links.panel} target="_blank" rel="noopener noreferrer">
              Control Panel
            </a>{" "}
            — manage your servers
          </li>
        </ul>

        <h2>Registered address</h2>
        <p>
          VentaNodes
          <br />
          Delhi, India
          <br />
          Udyam Registered &amp; Verified
        </p>

        <h2>Support hours</h2>
        <p>
          Our Discord support team is available 24/7. Email responses are
          usually within 24 hours.
        </p>
      </LegalLayout>
    </>
  );
}