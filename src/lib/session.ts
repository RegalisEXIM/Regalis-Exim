// Edge-safe session helpers (used by middleware and server code)
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "rx_admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) {
    throw new Error("AUTH_SECRET is missing or too short (use at least 32 random characters).");
  }
  return new TextEncoder().encode(s);
}

export async function createSessionToken(email: string) {
  return new SignJWT({ sub: email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
}

export async function verifySessionToken(token?: string | null) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    if (payload.role !== "admin" || !payload.sub) return null;
    // Invalidate sessions if the admin email in .env changes
    if (process.env.ADMIN_EMAIL && payload.sub.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()) return null;
    return { email: payload.sub };
  } catch {
    return null;
  }
}

export const SESSION_MAX_AGE = MAX_AGE;
