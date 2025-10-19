export const API_BASE = process.env.JSON_SERVER_BASE_URL || "http://localhost:4000";

export async function proxyJsonServer(path, init = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return new Response(text || res.statusText, { status: res.status });
  }
  const data = await res.json().catch(() => ({}));
  return Response.json(data, { status: res.status });
}
