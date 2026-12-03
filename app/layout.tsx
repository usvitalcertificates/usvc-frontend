import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { SITE_URL, socialMetadata } from "@/lib/seo";

/**
 * Inter is staff-only in practice (referenced solely by staff.css), but the
 * variable must live on <html> so it scopes the whole staff tree including
 * StaffShell chrome. Disable root preloading: public pages use Times,
 * while staff styles fetch Inter on demand.
 */
const flowFont = Inter({
  subsets: ["latin"],
  variable: "--font-flow",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "US Vital Certificates | Order Vital Records Online", template: "%s | USVC" },
  description:
    "US Vital Certificates (USVC) helps you order certified birth, death, marriage and divorce certificates online, with application review and tracking.",
  ...socialMetadata({
    url: SITE_URL,
    title: "US Vital Certificates | Order Vital Records Online",
    description:
      "US Vital Certificates (USVC) helps you order certified birth, death, marriage and divorce certificates online, with application review and tracking.",
  }),
};

/**
 * Root layout: document shell only. It reads no request data, so public pages
 * under `(site)` can be prerendered and served from the CDN. Each area adds
 * its own chrome: `(site)/layout.tsx` (public header/footer + analytics),
 * `resume/layout.tsx` (public chrome, no analytics, never cached) and
 * `staff/` + `auth/` layouts (StaffShell, no analytics).
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={flowFont.variable}>
      <body>{children}</body>
    </html>
  );
}
