import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Heart, Zap, LifeBuoy } from "lucide-react";

const points = [
  {
    Icon: ShieldCheck,
    title: "Udyam Registered & Verified",
    body: "A legally registered Indian company. Real accountability, real support.",
  },
  {
    Icon: Zap,
    title: "Instant deployment",
    body: "Order, spin up, and start playing in under 60 seconds via our panel.",
  },
  {
    Icon: LifeBuoy,
    title: "24/7 human support",
    body: "Real humans on Discord — not canned responses or wait queues.",
  },
  {
    Icon: Heart,
    title: "Cozy by design",
    body: "Friendly dashboards, clear pricing, and a community that feels like home.",
  },
];

export function WhyUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Badge
            variant="secondary"
            className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
          >
            Why VentaNodes
          </Badge>
          <h2
            id="why-heading"
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            Built like a friend{" "}
            <span className="text-gradient-lavender">would build it.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            We're gamers, developers, and bot builders ourselves. Everything we
            ship is what we'd want to use.
          </p>

          <ul className="mt-10 space-y-5">
            {points.map(({ Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <div className="shrink-0 grid place-items-center h-11 w-11 rounded-2xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
                  <Icon className="h-5 w-5 text-lavender-600 dark:text-lavender-300" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-to-br from-lavender-300/40 via-lavender-200/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 backdrop-blur">
            <Image
              src="/images/cozy-support.png"
              alt="Cozy customer support illustration"
              width={1024}
              height={1024}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}