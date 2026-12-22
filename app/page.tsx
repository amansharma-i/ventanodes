import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { WorldMap } from "@/components/world-map";
import { WhyUs } from "@/components/why-us";
import { BlootrueReviews } from "@/components/blootrue-reviews";
import { FAQ } from "@/components/faq";
import { DiscordCTA } from "@/components/discord-cta";
import { Footer } from "@/components/footer";
import {
  getFAQSchema,
  getServiceSchema,
  getBreadcrumbSchema,
} from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFAQSchema()).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getServiceSchema()).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getBreadcrumbSchema([
              { name: "Home", url: "https://ventanodes.com" },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />
      <main>
        <Hero />
        <Services />
        <WorldMap />
        <WhyUs />
        <BlootrueReviews />
        <FAQ />
                <DiscordCTA />
      </main>
      <Footer />
    </>
  );
}