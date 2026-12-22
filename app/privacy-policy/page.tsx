import type { Metadata } from "next";
import { PageMoved } from "@/components/page-moved";

export const metadata: Metadata = {
  title: "Page Moved",
  description: "Privacy Policy has moved to /privacy.",
  robots: { index: false, follow: false },
};

export default function MovedPage() {
  return <PageMoved newHref="/privacy" newLabel="Privacy Policy" />;
}