import { handleRouteError } from "@/backend/lib/apiError";
import { getCurrentUser } from "@/backend/lib/auth";
import { noStoreHeaders } from "@/backend/lib/security";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getCurrentUser();
    return NextResponse.json({ success: true, data: user }, { headers: noStoreHeaders() });
  } catch (error) {
    return handleRouteError(error);
  }
}
