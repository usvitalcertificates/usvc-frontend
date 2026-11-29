import type { Metadata } from "next";
import { PublicChrome } from "@/app/(site)/public-chrome";
export const metadata: Metadata = {
  title: "Resume your saved application",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export const dynamic = "force-dynamic";
/** Private recovery area: public chrome, but never analytics, and rendered
 *  per request (middleware also sends no-store, no-referrer and noindex). */
export default function RecoveryLayout({ children }: { children: React.ReactNode }) {
  return <PublicChrome analytics={false}>{children}</PublicChrome>;
}
