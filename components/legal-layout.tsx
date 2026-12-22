import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

type Props = {
  title: string;
  updated: string;
  description: string;
  children: React.ReactNode;
};

export function LegalLayout({
  title,
  updated,
  description,
  children,
}: Props) {
  return (
    <>
      <Navbar />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground mb-8"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">{title}</span>
        </nav>

        <header className="mb-12 pb-8 border-b border-border/60">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient-hero">
            {title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{description}</p>
          <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
            Last updated: {updated}
          </p>
        </header>

        <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-a:text-lavender-600 dark:prose-a:text-lavender-400 hover:prose-a:text-lavender-500 prose-strong:text-foreground">
          {children}
        </div>
      </article>
      <Footer />
    </>
  );
}