import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";

const description =
  "Check the status of your USVC birth, death, marriage or divorce certificate order with your order number and email address.";

export const metadata: Metadata = {
  title: "Track Your Certificate Order",
  description,
  alternates: { canonical: "https://usvitalcertificates.org/track-order" },
  ...socialMetadata({
    title: "Track Your Certificate Order",
    description,
    url: "https://usvitalcertificates.org/track-order",
    type: "website",
  }),
  // Order lookup tool: kept out of search results.
  robots: { index: false, follow: false },
};
export default function TrackOrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
