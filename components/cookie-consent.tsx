"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cookie, Settings, X, Check, Ban, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ventanodes-cookie-consent";
const NEVER_KEY = "ventanodes-cookie-never-show";

type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: number;
};

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [showIcon, setShowIcon] = useState(false);
  const [neverShow, setNeverShow] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: true, marketing: false });

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const never = localStorage.getItem(NEVER_KEY);

      if (never === "true") {
        setShowIcon(true);
        return;
      }

      if (saved) {
        const parsed: Consent = JSON.parse(saved);
        setPrefs({
          analytics: parsed.analytics,
          marketing: parsed.marketing,
        });
        setShowIcon(true);
      } else {
        const timer = setTimeout(() => setShowBanner(true), 700);
        return () => clearTimeout(timer);
      }
    } catch {
      setShowBanner(true);
    }
  }, []);

  const saveConsent = useCallback(
    (analytics: boolean, marketing: boolean, never = false) => {
      const consent: Consent = {
        necessary: true,
        analytics,
        marketing,
        timestamp: Date.now(),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
        if (never) localStorage.setItem(NEVER_KEY, "true");
      } catch {
        /* ignore */
      }
      setShowBanner(false);
      setShowPanel(false);
      setShowIcon(true);
    },
    []
  );

  const handleAcceptAll = () => saveConsent(true, true, neverShow);
  const handleDenyAll = () => saveConsent(false, false, neverShow);
  const handleSavePrefs = () =>
    saveConsent(prefs.analytics, prefs.marketing, neverShow);
  const handleOpenPanel = () => {
    setShowBanner(true);
    setShowPanel(true);
  };
  const handleClosePanel = () => {
    setShowBanner(false);
    setShowPanel(false);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating cookie icon */}
      {showIcon && !showBanner && (
        <button
          type="button"
          aria-label="Cookie settings"
          onClick={handleOpenPanel}
          className="fixed bottom-4 right-4 z-50 grid place-items-center h-11 w-11 rounded-full bg-card/95 backdrop-blur border border-border/60 shadow-lg hover:border-lavender-300/60 hover:shadow-xl transition-all hover:scale-105"
        >
          <Cookie className="h-5 w-5 text-lavender-600 dark:text-lavender-300" />
        </button>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          className="fixed bottom-4 inset-x-4 sm:inset-x-6 lg:inset-x-8 z-50 mx-auto max-w-6xl animate-fade-in-up"
        >
          {!showPanel ? (
            /* ─── Landscape banner ─── */
            <div className="rounded-2xl border border-border/60 bg-card/95 backdrop-blur-xl shadow-2xl shadow-lavender-500/10 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="shrink-0 grid place-items-center h-10 w-10 rounded-xl bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200/60 dark:border-lavender-700/40">
                    <Cookie className="h-5 w-5 text-lavender-600 dark:text-lavender-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      id="cookie-title"
                      className="text-sm font-semibold tracking-tight"
                    >
                      We value your privacy
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                      We use cookies to enhance your experience. Read our{" "}
                      <Link
                        href="/privacy"
                        className="text-lavender-600 hover:text-lavender-500 underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none shrink-0">
                  <input
                    type="checkbox"
                    checked={neverShow}
                    onChange={(e) => setNeverShow(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span className="grid place-items-center h-4 w-4 rounded border border-border bg-background peer-checked:bg-lavender-500 peer-checked:border-lavender-500 transition-colors">
                    <Check className="h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </span>
                  <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                    Never show again
                  </span>
                </label>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    onClick={handleAcceptAll}
                    size="sm"
                    className="rounded-full glow-primary text-xs h-9 px-4"
                  >
                    Accept all
                  </Button>
                  <Button
                    type="button"
                    onClick={handleDenyAll}
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs h-9 px-4"
                  >
                    Deny
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowPanel(true)}
                    size="icon"
                    variant="ghost"
                    className="rounded-full h-9 w-9 shrink-0"
                    aria-label="Customize cookies"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={handleClosePanel}
                    className="grid place-items-center h-8 w-8 rounded-full hover:bg-secondary/70 transition-colors shrink-0"
                  >
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ─── Compact preferences panel ─── */
            <div className="rounded-2xl border border-border/60 bg-card/95 backdrop-blur-xl shadow-2xl shadow-lavender-500/10 p-4 max-w-md ml-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Settings className="h-3.5 w-3.5 text-lavender-600 dark:text-lavender-300" />
                  <h3 className="text-xs font-semibold tracking-tight">
                    Cookie preferences
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={handleClosePanel}
                  className="grid place-items-center h-6 w-6 rounded-full hover:bg-secondary/70 transition-colors"
                >
                  <X className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>

              {/* Preferences rows */}
              <div className="divide-y divide-border/60 rounded-xl border border-border/60 overflow-hidden">
                {/* Necessary */}
                <div className="flex items-center justify-between px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-lavender-600 dark:text-lavender-300" />
                    <span className="text-[11px] font-medium">Necessary</span>
                  </div>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                    Always on
                  </span>
                </div>

                {/* Analytics */}
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-[11px] font-medium">Analytics</span>
                  <Toggle
                    checked={prefs.analytics}
                    onChange={(v) =>
                      setPrefs((p) => ({ ...p, analytics: v }))
                    }
                    small
                  />
                </div>

                {/* Marketing */}
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-[11px] font-medium">Marketing</span>
                  <Toggle
                    checked={prefs.marketing}
                    onChange={(v) =>
                      setPrefs((p) => ({ ...p, marketing: v }))
                    }
                    small
                  />
                </div>
              </div>

              {/* Never show again */}
              <label className="mt-3 flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={neverShow}
                  onChange={(e) => setNeverShow(e.target.checked)}
                  className="peer sr-only"
                />
                <span className="grid place-items-center h-3.5 w-3.5 rounded border border-border bg-background peer-checked:bg-lavender-500 peer-checked:border-lavender-500 transition-colors">
                  <Check className="h-2.5 w-2.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Never show again
                </span>
              </label>

              {/* Actions */}
              <div className="mt-3 flex items-center gap-2">
                <Button
                  type="button"
                  onClick={handleSavePrefs}
                  size="sm"
                  className="flex-1 rounded-full glow-primary text-[11px] h-8"
                >
                  Save
                </Button>
                <Button
                  type="button"
                  onClick={handleAcceptAll}
                  size="sm"
                  variant="outline"
                  className="flex-1 rounded-full text-[11px] h-8"
                >
                  Accept all
                </Button>
                <button
                  type="button"
                  onClick={handleDenyAll}
                  aria-label="Deny all"
                  className="grid place-items-center h-8 w-8 rounded-full hover:bg-secondary/70 transition-colors shrink-0 text-muted-foreground"
                >
                  <Ban className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* Toggle switch — supports small variant */
function Toggle({
  checked,
  onChange,
  small = false,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative shrink-0 rounded-full transition-colors",
        small ? "h-4 w-7" : "h-5 w-9",
        checked ? "bg-lavender-500" : "bg-secondary"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 rounded-full bg-white shadow transition-transform",
          small ? "h-3 w-3" : "h-4 w-4",
          checked && (small ? "translate-x-3" : "translate-x-4")
        )}
      />
    </button>
  );
}