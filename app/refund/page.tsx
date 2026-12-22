import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "VentaNodes Refund Policy — eligibility, timelines, and process for refunds.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("refund", "Refund Policy", "Refund Policy")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Refund Policy"
        updated="October 2026"
        description="Our promise on refunds — fair, clear, and simple."
      >
        <h2>1. Eligibility window</h2>
        <p>
          Refunds may be requested within <strong>72 hours</strong> of your
          first purchase, provided the service has not been extensively used.
        </p>

        <h2>2. Non-refundable cases</h2>
        <ul>
          <li>Renewals (only initial purchases are eligible)</li>
          <li>Services used beyond 72 hours</li>
          <li>Custom setups and dedicated resources</li>
          <li>Accounts terminated for Terms violations</li>
          <li>Domain registrations (non-refundable by registrar policy)</li>
        </ul>

        <h2>3. How to request a refund</h2>
        <ol>
          <li>Open a ticket in our Discord or email support</li>
          <li>Provide your invoice number and reason</li>
          <li>Our team reviews within 2 business days</li>
        </ol>

        <h2>4. Processing time</h2>
        <p>
          Approved refunds are processed within 5–10 business days to the
          original payment method. Bank/processor fees may apply.
        </p>

        <h2>5. Partial refunds</h2>
        <p>
          In some cases (e.g., partial service outage), we may offer credit or
          partial refunds at our discretion.
        </p>

        <h2>6. Chargebacks</h2>
        <p>
          Please contact us before initiating a chargeback. Chargebacks filed
          without prior contact may result in account suspension.
        </p>

        <h2>7. Contact</h2>
        <p>For refund questions, contact support via Discord or email.</p>
      </LegalLayout>
    </>
  );
}