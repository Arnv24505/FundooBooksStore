import { ApiError, handleRouteError } from "@/backend/lib/apiError";
import { requireUser } from "@/backend/lib/auth";
import { assertSameHost, getClientIp, noStoreHeaders, rateLimit } from "@/backend/lib/security";
import { createOrder, listOrders } from "@/backend/services/orderService";
import { createOrderSchema } from "@/backend/validators/order";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser();
    const sp = request.nextUrl.searchParams
    const page = Math.max(1, Math.floor(Number(sp.get("page"))) || 1)
    const limit = Math.min(20, Math.max(1, Math.floor(Number(sp.get("limit"))) || 5))
    const { items, total } = await listOrders(user.id, page, limit)
    // (data[0] as any).items = null;
    return NextResponse.json(
      { success: true, data:items, pagination:{page, limit, total} }, 
      { headers: noStoreHeaders() }
    );
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    assertSameHost(request);
    rateLimit(`order:${getClientIp(request)}`, 20, 10 * 60 * 1000);
    const user = await requireUser();
    const body = await request.json().catch(() => {
      throw new ApiError(400, "Invalid JSON body");
    });
    const input = createOrderSchema.parse(body);
    const data = await createOrder(user.id, input);
    return NextResponse.json({ success: true, data }, { status: 201, headers: noStoreHeaders() });
  } catch (error) {
    return handleRouteError(error);
  }
}
