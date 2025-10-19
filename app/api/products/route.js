import { proxyJsonServer } from "../_utils/jsonProxy";

export async function GET(req) {
  const { search } = new URL(req.url);
  return proxyJsonServer(`/products${search || ""}`);
}

export async function POST(req) {
  const body = await req.json();
  return proxyJsonServer("/products", { method: "POST", body: JSON.stringify(body) });
}