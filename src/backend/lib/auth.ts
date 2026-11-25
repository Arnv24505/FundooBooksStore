import { SignJWT } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { connectDB } from "@/backend/lib/db";
import { env, requireJwtSecret } from "@/backend/lib/env";
import { verifySessionToken } from "@/backend/lib/sessionToken";
import { ApiError } from "@/backend/lib/apiError";
import { User, toSafeUser, type SafeUser } from "@/backend/models/User";

export const SESSION_COOKIE = "bookstore_session";
const BCRYPT_ROUNDS = 12;

function secretKey(): Uint8Array {
  return new TextEncoder().encode(requireJwtSecret());
}

function durationToSeconds(value: string): number {
  const match = /^(\d+)\s*([smhd])$/.exec(value.trim());
  if (!match) return 60 * 60 * 24 * 7;
  const amount = Number(match[1]);
  const unit = match[2];
  const multipliers: Record<string, number> = { s: 1, m: 60, h: 3600, d: 86400 };
  return amount * (multipliers[unit] ?? 86400);
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(user: {
  _id: unknown;
  role: "user" | "admin";
  tokenVersion?: number | null;
}): Promise<string> {
  return new SignJWT({
    role: user.role,
    tv: user.tokenVersion ?? 0,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(user._id))
    .setIssuedAt()
    .setExpirationTime(env.jwtExpiresIn)
    .sign(secretKey());
}

export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    maxAge: durationToSeconds(env.jwtExpiresIn),
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set({
    name: SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    maxAge: 0,
  });
}

/** Validate a supplied session token and load the current user from MongoDB. */
export async function getCurrentUserFromToken(token: string | undefined): Promise<SafeUser | null> {
  if (!token) return null;

  const payload = await verifySessionToken(token);
  if (!payload) return null;

  await connectDB();
  const user = await User.findById(payload.sub).lean();
  if (!user) return null;
  if ((user.tokenVersion ?? 0) !== payload.tv) return null;

  return toSafeUser(user);
}

/** Returns the signed-in user, or null. Always validates against the DB. */
export async function getCurrentUser(): Promise<SafeUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return getCurrentUserFromToken(token);
}

export async function requireUser(): Promise<SafeUser> {
  const user = await getCurrentUser();
  if (!user) throw new ApiError(401, "Please sign in to continue");
  return user;
}

export async function requireAdmin(): Promise<SafeUser> {
  const user = await requireUser();
  if (user.role !== "admin") throw new ApiError(403, "Admin access required");
  return user;
}
