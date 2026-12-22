"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { catalog } from "@/lib/catalog";
import { Menu, X, ArrowRight, ChevronDown, Server } from "lucide-react";
import { NavbarNode } from "@/components/navbar-node";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = () => setActiveDropdown(null);
    if (activeDropdown) {
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
    }
  }, [activeDropdown]);

  const mainLinks = site.nav.filter(
    (item) => !["Services", "Locations", "Reviews", "Legal", "About", "Contact", "Company"].includes(item.label)
  );

  const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Discord Community", href: "/discord" },
    { label: "Brand Guidelines", href: "/brand" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-in-out",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 h-14 px-4 sm:px-6 rounded-full transition-all duration-500",
              scrolled
                ? "bg-black/60 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_-10px_rgba(124,58,237,0.3)]"
                : "bg-transparent border-transparent"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="relative grid place-items-center h-8 w-8">
                <div className="absolute inset-0 bg-primary/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Image
                  src="/images/logo-mark.png"
                  alt="VentaNodes"
                  width={32}
                  height={32}
                  priority
                  className="relative h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="text-[17px] font-extrabold tracking-tight text-metallic-chrome">
                Venta<span className="text-primary-foreground drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]">Nodes</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-1">
              
              {/* Main Links (Home) */}
              {mainLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative block px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 rounded-full",
                        isActive ? "text-white bg-white/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}

              {/* SERVICES DROPDOWN */}
              <li className="relative group">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === "services" ? null : "services");
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 rounded-full",
                    activeDropdown === "services" ? "text-white bg-white/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  Services
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", activeDropdown === "services" && "rotate-180")} />
                </button>
                
                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[420px] transition-all duration-300",
                    activeDropdown === "services" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  )}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="rounded-2xl border border-white/10 bg-black/90 backdrop-blur-2xl shadow-2xl p-3 grid grid-cols-2 gap-1">
                    {catalog.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/${cat.slug}`}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group/item"
                      >
                        <div className="grid place-items-center h-8 w-8 rounded-lg bg-white/5 border border-white/10 shrink-0 group-hover/item:border-primary/50 transition-colors">
                          <Server className="h-4 w-4 text-muted-foreground group-hover/item:text-primary transition-colors" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{cat.name}</p>
                          <p className="text-[10px] text-muted-foreground line-clamp-1">{cat.shortDescription}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </li>

              {/* COMPANY DROPDOWN */}
              <li className="relative group">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === "company" ? null : "company");
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 rounded-full",
                    activeDropdown === "company" ? "text-white bg-white/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  Company
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", activeDropdown === "company" && "rotate-180")} />
                </button>

                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[220px] transition-all duration-300",
                    activeDropdown === "company" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  )}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="rounded-2xl border border-white/10 bg-black/90 backdrop-blur-2xl shadow-2xl p-2 flex flex-col gap-0.5">
                    {companyLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-colors group/link"
                      >
                        {link.label}
                        <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              </li>

              {/* LEGAL DROPDOWN */}
              <li className="relative group">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === "legal" ? null : "legal");
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 rounded-full",
                    activeDropdown === "legal" ? "text-white bg-white/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  Legal
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", activeDropdown === "legal" && "rotate-180")} />
                </button>

                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[240px] transition-all duration-300",
                    activeDropdown === "legal" ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  )}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="rounded-2xl border border-white/10 bg-black/90 backdrop-blur-2xl shadow-2xl p-2 flex flex-col gap-0.5">
                    {site.footer.legal.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-colors group/link"
                      >
                        {link.label}
                        <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              </li>

              {/* NODE STATUS INDICATOR (Right next to Legal) */}
              <li>
                <NavbarNode />
              </li>

            </ul>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="h-4 w-px bg-white/10 mx-1" />
              <Button
                variant="ghost"
                asChild
                className="rounded-full h-9 px-4 text-xs font-semibold text-muted-foreground hover:text-white transition-colors"
              >
                <a href="https://billing.ventanodes.com/login" target="_blank" rel="noopener noreferrer">
                  Login
                </a>
              </Button>
              <Button
                variant="ghost"
                asChild
                className="rounded-full h-9 px-4 text-xs font-semibold text-muted-foreground hover:text-white transition-colors"
              >
                <a href={site.links.panel} target="_blank" rel="noopener noreferrer">
                  Client Area
                </a>
              </Button>
              <Button
                asChild
                className="rounded-full h-9 px-5 text-xs font-bold tracking-wide glow-primary group"
              >
                <a href="/#services">
                  Deploy Now
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Button>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-white/10 bg-black/95 backdrop-blur-2xl transition-transform duration-500 ease-out lg:hidden flex flex-col shadow-2xl",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <span className="text-lg font-extrabold tracking-tight text-metallic-chrome">
            Menu
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
          <ul className="space-y-1">
            {mainLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-muted-foreground hover:bg-white/5 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {/* Mobile Node Status */}
            <li>
              <Link href="#" className="block px-4 py-3 rounded-xl text-base font-semibold text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                System Status
              </Link>
            </li>
          </ul>

          <div>
             <p className="px-4 text-xs font-bold text-primary uppercase tracking-wider mb-2">Services</p>
             <div className="grid grid-cols-2 gap-1">
               {catalog.map((cat) => (
                  <Link key={cat.slug} href={`/${cat.slug}`} onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-colors truncate">
                    {cat.name}
                  </Link>
               ))}
             </div>
          </div>

          <div>
             <p className="px-4 text-xs font-bold text-primary uppercase tracking-wider mb-2">Company</p>
             <ul className="space-y-1">
               {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
               ))}
             </ul>
          </div>

          <div>
             <p className="px-4 text-xs font-bold text-primary uppercase tracking-wider mb-2">Legal</p>
             <ul className="space-y-1">
               {site.footer.legal.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
               ))}
             </ul>
          </div>
        </div>

        <div className="p-6 border-t border-white/10 space-y-3 bg-black/50">
          <Button variant="outline" asChild className="w-full h-12 rounded-xl text-sm font-semibold border-white/10">
            <a href="https://billing.ventanodes.com/login" target="_blank" rel="noopener noreferrer">Login</a>
          </Button>
          <Button variant="outline" asChild className="w-full h-12 rounded-xl text-sm font-semibold border-white/10">
            <a href={site.links.panel} target="_blank" rel="noopener noreferrer">Client Area</a>
          </Button>
          <Button asChild className="w-full h-12 rounded-xl text-sm font-bold glow-primary">
            <a href="/#services" onClick={() => setMobileOpen(false)}>
              Deploy Now
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}