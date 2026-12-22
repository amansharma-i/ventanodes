import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "VentaNodes Privacy Policy — how we collect, use, and protect your personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("privacy", "Privacy Policy", "Privacy Policy")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Privacy Policy"
        updated="October 2026"
        description="How we handle your data — clearly and honestly."
      >
        <h2>1. Information we collect</h2>
        <ul>
          <li>Account info (name, email, Discord ID)</li>
          <li>Billing info (processed by PCI-compliant partners)</li>
          <li>Server logs (IP, timestamps, actions)</li>
          <li>Support conversations</li>
        </ul>

        <h2>2. How we use your data</h2>
        <ul>
          <li>Provide and maintain hosting services</li>
          <li>Process payments and invoices</li>
          <li>Respond to support requests</li>
          <li>Prevent fraud and abuse</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>3. Data sharing</h2>
        <p>We do not sell your data. We share information only with:</p>
        <ul>
          <li>Payment processors (for billing)</li>
          <li>Law enforcement (when legally required)</li>
          <li>Service providers essential to operations</li>
        </ul>

        <h2>4. Data retention</h2>
        <p>
          Account data is retained while your account is active and for up to
          12 months after closure, unless legally required longer.
        </p>

        <h2>5. Your rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal data</li>
          <li>Correct inaccurate data</li>
          <li>Request deletion (subject to legal retention)</li>
          <li>Export your data</li>
        </ul>

        <h2>6. Cookies</h2>
        <p>
          Our website uses essential cookies for authentication and preferences.
          We do not use third-party advertising cookies.
        </p>

        <h2>7. Security</h2>
        <p>
          We use industry-standard encryption, firewalls, and access controls to
          protect your data. No system is 100% secure — report incidents to our
          support team.
        </p>

        <h2>8. Children</h2>
        <p>
          Our services are not directed to children under 13. We do not
          knowingly collect data from them.
        </p>

        <h2>9. Changes</h2>
        <p>
          We may update this policy. Material changes will be announced via
          Discord and email.
        </p>

        <h2>10. Contact</h2>
        <p>Privacy questions? Contact us via Discord or the Contact page.</p>
      </LegalLayout>
    </>
  );
}