import { StaffShell } from "@/components/staff/StaffShell";

// Staff pages keep per-request rendering (never prerendered or CDN-cached).
export const dynamic = "force-dynamic";

/**
 * Staff area (route group: no URL segment) for /auth and /staff/*. One shared
 * StaffShell persists across sign-in and dashboard navigation. No public
 * header/footer and no analytics. Middleware adds noindex on every host and
 * rewrites the flow host root to /staff.
 */
export default function StaffAreaLayout({ children }: { children: React.ReactNode }) {
  return <StaffShell>{children}</StaffShell>;
}
