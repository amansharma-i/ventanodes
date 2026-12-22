import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What services does VentaNodes offer?",
    a: "We offer game hosting (Minecraft, Rust, GTA5, Palworld), Discord bot hosting, web hosting, application hosting, VPS, and language runtime hosting.",
  },
  {
    q: "Where are your servers located?",
    a: "Our primary node is in Delhi, India, delivering low latency across India and South Asia.",
  },
  {
    q: "Is VentaNodes a registered company?",
    a: "Yes — VentaNodes is an Udyam Registered and Verified company based in Delhi, India.",
  },
  {
    q: "How fast is setup?",
    a: "Instant. Game servers, bots, and apps deploy automatically after checkout.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes. Refunds are available within 72 hours of the initial purchase. See our Refund Policy for details.",
  },
  {
    q: "How do I get support?",
    a: "The fastest way is our Discord server — the team is available 24/7. You can also email support@ventanodes.com.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-14">
          <Badge
            variant="secondary"
            className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
          >
            FAQ
          </Badge>
          <h2
            id="faq-heading"
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            Questions,{" "}
            <span className="text-gradient-lavender">answered.</span>
          </h2>
        </header>

        <div className="divide-y divide-border/60 rounded-3xl border border-border/60 bg-card/60 backdrop-blur overflow-hidden">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 hover:bg-secondary/40 transition-colors">
                <h3 className="text-base sm:text-lg font-medium">{f.q}</h3>
                <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
              </summary>
              <div className="px-6 pb-6 -mt-1">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}