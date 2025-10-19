import { cookies } from "next/headers";
const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "session";

export async function GET() {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!session) return Response.json({ loggedIn: false }, { status: 200 });

  return Response.json({
    loggedIn: true,
    user: {
      id: Number(session),
      name: "Demo User",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
  });
}
