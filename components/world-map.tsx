import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function WorldMap() {
  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <Badge
            variant="secondary"
            className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
          >
            Locations
          </Badge>
          <h2
            id="locations-heading"
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            One cozy node.{" "}
            <span className="text-gradient-lavender">Built in Delhi.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Low-latency connections across India and South Asia from our primary
            Delhi datacenter.
          </p>
        </header>

        <div className="relative mx-auto max-w-6xl rounded-3xl border border-border/60 bg-card/60 backdrop-blur overflow-hidden">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/world-map.png"
              alt="World map highlighting the VentaNodes Delhi, India node"
              fill
              sizes="(min-width: 1024px) 1200px, 100vw"
              className="object-cover opacity-90 dark:opacity-75"
            />

            {/* Delhi pulse overlay — positioned over India region */}
            <div
              className="absolute"
              style={{ top: "46%", left: "68%" }}
              aria-hidden
            >
              <div className="relative">
                <span className="absolute -translate-x-1/2 -translate-y-1/2 inline-block h-4 w-4 rounded-full bg-lavender-500 animate-pulse-ring" />
                <span className="absolute -translate-x-1/2 -translate-y-1/2 inline-block h-4 w-4 rounded-full bg-lavender-500/50 animate-pulse-ring-slow" />
                <span className="relative inline-block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender-500 ring-4 ring-lavender-300/60" />
              </div>
            </div>

            {/* Label card */}
            <div
              className="absolute rounded-2xl glass border border-border/60 px-4 py-2.5 text-left shadow-xl"
              style={{ top: "52%", left: "68%" }}
            >
              <div className="text-xs font-semibold text-foreground">
                Delhi, India
              </div>
              <div className="text-[11px] text-muted-foreground">
                Primary Node · 28.6139°N, 77.2090°E
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { label: "Region", value: "South Asia" },
            { label: "Latency", value: "10–40 ms (India)" },
            { label: "Expansion", value: "More nodes soon" },
          ].map((i) => (
            <li
              key={i.label}
              className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur px-5 py-4 text-center"
            >
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {i.label}
              </div>
              <div className="mt-1 text-lg font-semibold">{i.value}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}