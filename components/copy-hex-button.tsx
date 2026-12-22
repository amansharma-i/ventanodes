"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyHexButton({
  hex,
  className,
}: {
  hex: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-2.5 w-2.5" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-2.5 w-2.5" />
          Click to copy
        </>
      )}
    </button>
  );
}