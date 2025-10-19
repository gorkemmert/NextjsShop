import { API_BASE } from "../_utils/jsonProxy";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const url = email ? `${API_BASE}/users?email=${encodeURIComponent(email)}` : `${API_BASE}/users`;
  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();
  return Response.json(data, { status: res.status });
}