"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export function BlootrueReviews() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // BlooTrue script scans DOM for .blootrue-widget-* elements on load.
    // On Next.js SPA navigation, if the script already loaded, we need to
    // nudge it to re-scan. BlooTrue exposes a global reinit in most cases,
    // but if not, we re-inject the script tag for the new element.
    const existing = document.querySelector(
      'script[src="https://api.blootrue.com/api/widgets/platform.js"]'
    );
    if (existing && containerRef.current) {
      // Remove and re-add to force re-scan
      existing.remove();
      const s = document.createElement("script");
      s.src = "https://api.blootrue.com/api/widgets/platform.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge
          variant="secondary"
          className="rounded-full px-4 py-1.5 text-xs font-medium mb-5 border border-lavender-300/60 bg-lavender-100/70 text-lavender-800 dark:bg-lavender-900/40 dark:text-lavender-200 dark:border-lavender-700/50"
        >
          <Star className="h-3.5 w-3.5 mr-1.5 fill-lavender-500 text-lavender-500" />
          Trustpilot Reviews
        </Badge>

        <h2
          id="reviews-heading"
          className="text-4xl sm:text-5xl font-bold tracking-tight"
        >
          Loved by{" "}
          <span className="text-gradient-lavender">cozy communities.</span>
        </h2>

        <p className="mt-5 text-lg text-muted-foreground">
          Real reviews from real customers — verified on Trustpilot.
        </p>

        {/* BlooTrue widget container */}
        <div
          ref={containerRef}
          className="mt-12 mx-auto w-full max-w-4xl"
        >
          <div className="blootrue-widget-YHGILaAAYCro">
            <noscript>
              <a
                href="https://www.blootrue.com/widgets/trustpilot?utm_source=widget&utm_medium=embed&utm_campaign=powered_by"
                rel="nofollow noopener"
                target="_blank"
              >
                BlooTrue
              </a>
            </noscript>
          </div>
        </div>
      </div>

      {/* BlooTrue widget bootstrap script */}
      <Script
        src="https://api.blootrue.com/api/widgets/platform.js"
        strategy="afterInteractive"
      />
    </section>
  );
}