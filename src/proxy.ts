import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken } from "@/backend/lib/sessionToken";

const AUTH_PAGES = new Set(["/login", "/signup"]);
const SESSION_COOKIE = "bookstore_session";

function safeNextPath(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

/**
 * Lightweight page-level guard. API Route Handlers additionally validate the
 * token version against MongoDB and enforce authorization on every operation.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (AUTH_PAGES.has(pathname)) {
    if (session) {
      return NextResponse.redirect(
        new URL(safeNextPath(request.nextUrl.searchParams.get("next")), request.url)
      );
    }
    return NextResponse.next();
  }

  if (!session) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname + search);
    return NextResponse.redirect(login);
  }

  if (pathname.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/signup",
    "/profile/:path*",
    "/orders/:path*",
    "/admin/:path*",
    "/checkout/:path*",
  ],
};
