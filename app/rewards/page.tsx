import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Rewards Policy",
  description:
    "VentaNodes Rewards Policy — earn, redeem, and manage loyalty rewards.",
  alternates: { canonical: "/rewards" },
};

export default function RewardsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("rewards", "Rewards Policy", "Rewards Policy")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Rewards Policy"
        updated="October 2026"
        description="Our loyalty program — built to say thank you."
      >
        <h2>1. How rewards work</h2>
        <p>
          Active customers earn rewards through purchases, referrals, and
          participation in our Discord community. Rewards may be applied as
          account credit toward future services.
        </p>

        <h2>2. Earning rewards</h2>
        <ul>
          <li>Purchases (percentage back as credit)</li>
          <li>Referrals (credit when referee makes a first purchase)</li>
          <li>Community events and giveaways</li>
        </ul>

        <h2>3. Redemption</h2>
        <p>
          Rewards are redeemable at checkout via our billing portal. Minimum
          redemption thresholds may apply.
        </p>

        <h2>4. Expiration</h2>
        <p>
          Rewards expire 12 months from the date earned, unless otherwise
          stated.
        </p>

        <h2>5. Abuse</h2>
        <p>
          Fraudulent activity (fake accounts, referral manipulation) will result
          in forfeiture of rewards and possible account termination.
        </p>

        <h2>6. Program changes</h2>
        <p>
          We reserve the right to modify, pause, or discontinue the rewards
          program at any time. Existing earned rewards will be honored for 30
          days after any discontinuation notice.
        </p>
      </LegalLayout>
    </>
  );
}