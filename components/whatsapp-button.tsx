"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Send, MessageCircle, User, Phone, MessageSquare, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "917541974480"; // +91 7541974480

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function toggle() {
    setOpen((v) => !v);
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanNumber = number.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanNumber || !cleanMessage) {
      setError("Please fill in all fields.");
      return;
    }

    const digits = cleanNumber.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }

    const text =
      `Hi VentaNodes! 👋%0A%0A` +
      `*Name:* ${encodeURIComponent(cleanName)}%0A` +
      `*My Number:* ${encodeURIComponent(cleanNumber)}%0A` +
      `*How I need help:*%0A${encodeURIComponent(cleanMessage)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setName("");
      setNumber("");
      setMessage("");
      setOpen(false);
    }, 300);
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-400/50 transition-shadow";

  return (
    <>
      {/* Floating WhatsApp button — bottom left, toggles panel */}
      <button
        type="button"
        aria-label={open ? "Close WhatsApp contact form" : "Contact us on WhatsApp"}
        aria-expanded={open}
        onClick={toggle}
        className={cn(
          "fixed bottom-4 left-4 z-50 grid place-items-center h-12 w-12 sm:h-14 sm:w-14 rounded-full",
          "shadow-xl transition-all hover:scale-105 active:scale-95",
          open
            ? "bg-foreground text-background hover:bg-foreground/90"
            : "bg-[#25D366] text-white hover:bg-[#1EBE5B] shadow-emerald-500/30 hover:shadow-emerald-500/50"
        )}
      >
        {open ? (
          <X className="h-6 w-6 sm:h-7 sm:w-7" />
        ) : (
          <svg
            viewBox="0 0 32 32"
            className="h-6 w-6 sm:h-7 sm:w-7"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.003 2C8.28 2 2 8.28 2 16c0 2.45.64 4.85 1.86 6.96L2 30l7.22-1.83A13.94 13.94 0 0016.003 30C23.72 30 30 23.72 30 16S23.72 2 16.003 2zm0 25.5c-2.14 0-4.24-.57-6.07-1.65l-.43-.26-4.28 1.08 1.13-4.14-.28-.44A11.44 11.44 0 014.5 16c0-6.34 5.16-11.5 11.5-11.5S27.5 9.66 27.5 16 22.34 27.5 16.003 27.5zM22.4 19.2c-.36-.18-2.13-1.05-2.46-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.79-1.07-.95-1.79-2.13-2-2.49-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.6-.81-.61-.21-.01-.45-.01-.69-.01-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3 0 1.77 1.29 3.48 1.47 3.72.18.24 2.54 3.88 6.16 5.44.86.37 1.53.59 2.05.76.86.27 1.65.23 2.27.14.69-.1 2.13-.87 2.43-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42z" />
          </svg>
        )}
      </button>

      {/* Compact panel — anchored bottom-left, no overlay */}
      <div
        className={cn(
          "fixed bottom-20 sm:bottom-24 left-4 z-50 w-[calc(100vw-2rem)] max-w-[340px]",
          "rounded-2xl border border-border/60 bg-card shadow-2xl shadow-black/20 overflow-hidden",
          "transition-all duration-300 origin-bottom-left",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-3 pointer-events-none"
        )}
        role="dialog"
        aria-modal="false"
        aria-hidden={!open}
        aria-labelledby="wa-title"
      >
        {/* Header */}
        <div className="bg-[#25D366] text-white px-4 py-3 flex items-center gap-2.5">
          <div className="shrink-0 grid place-items-center h-8 w-8 rounded-lg bg-white/20 backdrop-blur border border-white/30">
            <MessageCircle className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 id="wa-title" className="text-sm font-semibold tracking-tight">
              Chat on WhatsApp
            </h2>
            <p className="text-[10px] text-white/90 truncate">
              Fill the form → we open WhatsApp ready to send
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="shrink-0 grid place-items-center h-6 w-6 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
          <div>
            <label className="block text-[11px] font-medium mb-1 inline-flex items-center gap-1">
              <User className="h-3 w-3" />
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rahul Sharma"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium mb-1 inline-flex items-center gap-1">
              <Phone className="h-3 w-3" />
              Your Number
            </label>
            <input
              type="tel"
              required
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="+91 9876543210"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium mb-1 inline-flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              What help do you need?
            </label>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="e.g. Best plan for 20 Minecraft players?"
              className={inputClass + " resize-none"}
            />
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-[11px] text-red-500">
              <AlertCircle className="h-3 w-3 shrink-0" />
              {error}
            </div>
          )}

          <Button
            type="submit"
            size="sm"
            className="w-full rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-lg shadow-emerald-500/20 h-9"
          >
            <Send className="mr-1.5 h-3.5 w-3.5" />
            Open WhatsApp
          </Button>

          <p className="text-[10px] text-center text-muted-foreground">
            We usually reply within minutes
          </p>
        </form>
      </div>
    </>
  );
}