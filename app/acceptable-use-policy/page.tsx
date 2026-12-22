import type { Metadata } from "next";
import { PageMoved } from "@/components/page-moved";

export const metadata: Metadata = {
  title: "Page Moved",
  description: "Acceptable Use Policy has moved to /aup.",
  robots: { index: false, follow: false },
};

export default function MovedPage() {
  return <PageMoved newHref="/aup" newLabel="Acceptable Use Policy" />;
}