import { PublicChrome } from "./public-chrome";

/**
 * Public site layout (route group: no URL segment). Reads no request
 * headers or cookies, so its pages can be prerendered and CDN-cached.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <PublicChrome analytics>{children}</PublicChrome>;
}
