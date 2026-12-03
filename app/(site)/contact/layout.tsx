import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact US Vital Certificates Support",
  description:
    "Contact USVC support for help with an existing order, eligibility, fees or a new certificate request. Keep your order number ready.",
  alternates: { canonical: "https://usvitalcertificates.org/contact" },
  ...socialMetadata({
    title: "Contact US Vital Certificates Support",
    description: "Message USVC support for help with an existing order or a certificate request.",
    url: "https://usvitalcertificates.org/contact",
    type: "website",
  }),
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
