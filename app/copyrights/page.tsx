import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Copyrights",
  description:
    "VentaNodes Copyrights — DMCA, content ownership, and IP notices.",
  alternates: { canonical: "/copyrights" },
};

export default function CopyrightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("copyrights", "Copyrights", "Copyrights")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Copyrights"
        updated="October 2026"
        description="Intellectual property, DMCA, and takedown information."
      >
        <h2>1. Ownership</h2>
        <p>
          All content on ventanodes.com — including logos, text, graphics, and
          code — is owned by VentaNodes or licensed to us and protected by
          copyright law.
        </p>

        <h2>2. Customer content</h2>
        <p>
          You retain ownership of content you upload to your servers. By using
          our services, you grant us a limited license to host, process, and
          back up that content as necessary to provide the service.
        </p>

        <h2>3. DMCA / Takedown</h2>
        <p>
          If you believe content hosted on VentaNodes infringes your copyright,
          send a notice to our support email with:
        </p>
        <ul>
          <li>Your contact info</li>
          <li>Description of the copyrighted work</li>
          <li>URL of the infringing content</li>
          <li>A statement of good-faith belief</li>
          <li>
            A statement under penalty of perjury that the info is accurate
          </li>
          <li>Your physical or electronic signature</li>
        </ul>

        <h2>4. Counter-notice</h2>
        <p>
          If your content was removed and you believe it was lawful, you may
          file a counter-notice. We will forward it to the original complainant.
        </p>

        <h2>5. Repeat infringers</h2>
        <p>Accounts with repeated infringement reports will be terminated.</p>

        <h2>6. Trademarks</h2>
        <p>
          "VentaNodes" and our logo are trademarks of VentaNodes. Do not use
          them without written permission.
        </p>
      </LegalLayout>
    </>
  );
}