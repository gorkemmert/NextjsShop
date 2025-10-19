import { cookies } from "next/headers";
const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "session";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return Response.json({ ok: true });
}