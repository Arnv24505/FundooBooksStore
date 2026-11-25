"use client";


import { usePathname } from "next/navigation";
import SiteHeader from "@/frontend/components/layout/SiteHeader";
import SiteFooter from "@/frontend/components/layout/SiteFooter";

const BARE_ROUTES = ["/login", "/signup", "/forgot-password", "/reset-password"];
const PASSWORD_RECOVERY_ROUTES = ["/forgot-password", "/reset-password"];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = BARE_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
  const isPasswordRecovery = PASSWORD_RECOVERY_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return <>{children}</>;
  if (bare) {
    if (!isPasswordRecovery) return <>{children}</>;

    return (
      <div className="app-shell">
        <SiteHeader brandOnly={pathname === "/forgot-password"} />
        <main className="app-main auth-main">{children}</main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="app-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
