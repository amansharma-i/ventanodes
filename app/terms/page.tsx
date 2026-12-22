import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "VentaNodes Terms of Service — rules, obligations, and conditions for using our hosting services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("terms", "Terms of Service", "Terms of Service")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Terms of Service"
        updated="October 2026"
        description="The rules that govern your use of VentaNodes services."
      >
        <h2>1. Acceptance of terms</h2>
        <p>
          By purchasing or using any VentaNodes service, you agree to these
          Terms. If you do not agree, do not use our services.
        </p>

        <h2>2. Eligibility</h2>
        <p>
          You must be at least 13 years old (or the minimum legal age in your
          jurisdiction) to use our services. Users under 18 require guardian
          consent.
        </p>

        <h2>3. Acceptable use</h2>
        <p>You agree NOT to use VentaNodes to:</p>
        <ul>
          <li>Host illegal content or engage in criminal activity</li>
          <li>Distribute malware, phishing, or spam</li>
          <li>Attack, DDoS, or scan third-party networks</li>
          <li>Host child sexual abuse material (CSAM)</li>
          <li>Violate any applicable Indian or international law</li>
          <li>Infringe intellectual property rights</li>
        </ul>

        <h2>4. Payments &amp; billing</h2>
        <p>
          All payments are processed via our billing portal. Services renew
          automatically unless cancelled. Failure to pay may result in
          suspension or termination.
        </p>

        <h2>5. Refunds</h2>
        <p>Refunds are governed by our Refund Policy.</p>

        <h2>6. Service availability</h2>
        <p>
          We aim for 99.9% uptime but do not guarantee uninterrupted service.
          Scheduled maintenance will be announced via Discord.
        </p>

        <h2>7. Termination</h2>
        <p>
          We reserve the right to suspend or terminate accounts that violate
          these Terms, with or without notice.
        </p>

        <h2>8. Limitation of liability</h2>
        <p>
          VentaNodes is not liable for indirect, incidental, or consequential
          damages arising from use of our services. Our maximum liability is
          limited to the amount you paid in the last 30 days.
        </p>

        <h2>9. Changes to terms</h2>
        <p>
          We may update these Terms at any time. Continued use of our services
          after changes constitutes acceptance.
        </p>

        <h2>10. Governing law</h2>
        <p>
          These Terms are governed by the laws of India. Disputes will be
          resolved in the courts of Delhi.
        </p>
      </LegalLayout>
    </>
  );
}