import { handleRouteError } from "@/backend/lib/apiError";
import { requireAdmin } from "@/backend/lib/auth";
import { noStoreHeaders } from "@/backend/lib/security";
import { getAdminStats } from "@/backend/services/orderService";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await requireAdmin();
    const data = await getAdminStats();
    return NextResponse.json({ success: true, data }, { headers: noStoreHeaders() });
  } catch (error) {
    return handleRouteError(error);
  }
}
