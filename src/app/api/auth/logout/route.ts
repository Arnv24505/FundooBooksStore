import { clearSessionCookie } from "@/backend/lib/auth";
import { assertSameHost, noStoreHeaders } from "@/backend/lib/security";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    assertSameHost(request);
  } catch {
    // Still clear the session cookie for same-site requests that may fail
    // host checks in proxied/local edge cases.
  }
  const response = NextResponse.json(
    { success: true, message: "Signed out" },
    { headers: noStoreHeaders() }
  );
  clearSessionCookie(response);
  return response;
}
