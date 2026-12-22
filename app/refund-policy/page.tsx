import type { Metadata } from "next";
import { PageMoved } from "@/components/page-moved";

export const metadata: Metadata = {
  title: "Page Moved",
  description: "Refund Policy has moved to /refund.",
  robots: { index: false, follow: false },
};

export default function MovedPage() {
  return <PageMoved newHref="/refund" newLabel="Refund Policy" />;
}