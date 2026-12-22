import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { Separator } from "@/components/ui/separator";
import { ShieldCheck, Heart } from "lucide-react";

import { PaymentMethods } from "@/components/payment-methods";
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
    <footer className="relative mt-24 border-t border-border/60 bg-background/60 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Image
              src="/images/logo.png"
              alt="VentaNodes"
              width={160}
              height={40}
              className="h-9 w-auto"
            />
          <span className="text-lg font-bold tracking-tight text-gradient-lavender">
            VentaNodes
          </span>
            <p className="text-sm text-muted-foreground max-w-sm">
              VentaNodes is a premium game server hosting provider that offers
              high-performance servers for popular games like Minecraft, Rust,
              GTA5, and more. Our mission is to provide gamers with the best
              possible hosting experience.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-lavender-600" />
              Udyam Registered &amp; Verified Company
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Services</h3>
            <ul className="space-y-2.5">
              {site.footer.services.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <ul className="space-y-2.5">
              {site.footer.company.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    target={"external" in l && l.external ? "_blank" : undefined}
                    rel={
                      "external" in l && l.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {site.footer.legal.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            Â© {year} VentaNodes. All rights reserved..
          </p>
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
            Venta Services.
          </p>
        </div>
      </div>
    </footer>
      <PaymentMethods />
    </>
  );
}
