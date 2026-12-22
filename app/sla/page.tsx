import type { Metadata } from "next";
import { PageMoved } from "@/components/page-moved";

export const metadata: Metadata = {
  title: "Page Moved",
  description: "This page has moved.",
  robots: { index: false, follow: false },
};

export default function MovedPage() {
  return <PageMoved newHref="/aup" newLabel="Acceptable Use Policy" />;
}