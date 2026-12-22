import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Coupon Policy",
  description:
    "VentaNodes Coupon Policy — valid usage, restrictions, and terms.",
  alternates: { canonical: "/coupon" },
};

export default function CouponPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("coupon", "Coupon Policy", "Coupon Policy")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Coupon Policy"
        updated="October 2026"
        description="Rules for using promotional coupons at VentaNodes."
      >
        <h2>1. Eligibility</h2>
        <p>
          Coupons are valid for the specified duration and may be limited to new
          customers, specific services, or regions as stated on the coupon.
        </p>

        <h2>2. One per order</h2>
        <p>
          Only one coupon may be applied per order. Coupons cannot be combined
          with other promotions unless explicitly stated.
        </p>

        <h2>3. Non-transferable</h2>
        <p>
          Coupons are non-transferable, cannot be exchanged for cash, and may
          expire without notice.
        </p>

        <h2>4. Misuse</h2>
        <p>
          Coupons obtained through fraud, leaked lists, or unauthorized channels
          will be voided and may result in account termination.
        </p>

        <h2>5. Refunds and coupons</h2>
        <p>
          If a service purchased with a coupon is refunded, the refunded amount
          reflects the discounted price paid, not the original price.
        </p>

        <h2>6. Cancellation</h2>
        <p>
          VentaNodes may cancel or modify coupons at any time without prior
          notice.
        </p>
      </LegalLayout>
    </>
  );
}