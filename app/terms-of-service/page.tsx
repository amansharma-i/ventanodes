import type { Metadata } from "next";
import { PageMoved } from "@/components/page-moved";

export const metadata: Metadata = {
  title: "Page Moved",
  description: "Terms of Service has moved to /terms.",
  robots: { index: false, follow: false },
};

export default function MovedPage() {
  return <PageMoved newHref="/terms" newLabel="Terms of Service" />;
}