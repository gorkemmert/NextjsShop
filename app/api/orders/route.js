import { cookies } from "next/headers";
import { proxyJsonServer } from "../_utils/jsonProxy";

const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "session";

export async function GET() {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });
  const userId = Number(session);
  return proxyJsonServer(`/orders?userId=${userId}`);
}

export async function POST(req) {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  body.userId = Number(session);
  return proxyJsonServer(`/orders`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

