import Image from "next/image";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export function DiscordCTA() {
  return (
    <section
      id="discord"
      aria-labelledby="discord-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/60">
          <Image
            src="/images/discord-banner.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-lavender-500/70 via-lavender-400/50 to-lavender-600/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />

          <div className="relative px-6 py-16 sm:px-12 sm:py-24 text-center">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-white/20 backdrop-blur border border-white/30 mb-6">
              <MessageCircle className="h-7 w-7 text-white" />
            </div>
            <h2
              id="discord-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow"
            >
              Join the coziest hosting community.
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-lg text-white/90">
              Support, giveaways, development help, and friendly chat â€” all on
              Discord.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="rounded-full h-12 px-7 bg-white text-lavender-700 hover:bg-white/90 shadow-xl"
              >
                <a
                  href={site.links.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Discord
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full h-12 px-7 border-white/60 text-white bg-white/10 hover:bg-white/20 backdrop-blur"
              >
                <a href="/#services">Buy Now</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}