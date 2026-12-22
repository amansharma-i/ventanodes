import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { getLegalPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Discord",
  description:
    "Join the VentaNodes Discord community — support, announcements, and cozy gaming chat.",
  alternates: { canonical: "/discord" },
};

export default function DiscordPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getLegalPageSchema("discord", "Discord", "Join VentaNodes Discord")
          ).replace(/</g, "\\u003c"),
        }}
      />
      <LegalLayout
        title="Discord"
        updated="October 2026"
        description="Join our cozy community — support, updates, and friends."
      >
        <h2>What you'll find in our Discord</h2>
        <ul>
          <li>Instant support from our team</li>
          <li>Service announcements and status updates</li>
          <li>Community events, giveaways, and rewards</li>
          <li>
            Channels for Minecraft, Rust, GTA5, and Palworld players
          </li>
          <li>Bot development help and dev chat</li>
        </ul>

        <h2>Rules</h2>
        <ul>
          <li>Be kind and respectful — cozy vibes only</li>
          <li>No spam, self-promotion, or NSFW content</li>
          <li>Use the correct channels for your questions</li>
          <li>Follow Discord's Terms of Service</li>
        </ul>

        <div className="not-prose mt-12 flex flex-wrap gap-3">
          <Button size="lg" asChild className="rounded-full glow-primary">
            <a
              href={site.links.discord}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Discord
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full">
            <a href="/contact">Other ways to reach us</a>
          </Button>
        </div>
      </LegalLayout>
    </>
  );
}