import "server-only";

import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "criativa-admin-session";
const ISSUER = "criativa-store";
const AUDIENCE = "criativa-store-admin";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

type AdminTokenPayload = JWTPayload & {
  username: string;
  role: "admin";
};

const sessionSecret = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? "criativa-store-local-secret",
);

export type AdminSession = {
  username: string;
  role: "admin";
};

export function validateAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME ?? "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "admin";

  return username === expectedUsername && password === expectedPassword;
}

export async function createAdminSession(username: string) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);

  const token = await new SignJWT({
    username,
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(sessionSecret);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, sessionSecret, {
      issuer: ISSUER,
      audience: AUDIENCE,
    });

    const session = payload as AdminTokenPayload;

    if (!session.username || session.role !== "admin") {
      return null;
    }

    return {
      username: session.username,
      role: "admin",
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}
