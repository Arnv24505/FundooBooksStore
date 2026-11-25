import { jwtVerify } from "jose";
import { requireJwtSecret } from "@/backend/lib/env";

export type SessionTokenPayload = {
  sub: string;
  role: "user" | "admin";
  tv: number;
};

export async function verifySessionToken(token: string): Promise<SessionTokenPayload | null> {
  try {
    const secret = new TextEncoder().encode(requireJwtSecret());
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    return {
      sub: payload.sub,
      role: payload.role === "admin" ? "admin" : "user",
      tv: typeof payload.tv === "number" ? payload.tv : 0,
    };
  } catch {
    return null;
  }
}
