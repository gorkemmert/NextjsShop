import { cookies } from "next/headers";
import { API_BASE } from "../_utils/jsonProxy";

const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "session";
const MAX_AGE = Number(process.env.SESSION_MAX_AGE || 604800);

export async function POST(req) {
  const { email } = await req.json(); // basit e-posta ile giriş
  // json-server'daki users listesini kontrol et
  const res = await fetch(`${API_BASE}/users?email=${encodeURIComponent(email)}`, { cache: "no-store" });
  const users = await res.json();
  const user = users?.[0];
  if (!user) {
    return Response.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, String(user.id), {
    httpOnly: true,
    path: "/",
    maxAge: MAX_AGE,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return Response.json({ ok: true, user });
}