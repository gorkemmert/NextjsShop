import { proxyJsonServer } from "../_utils/jsonProxy";

const CART_ID = 1;

export async function GET() {
  return proxyJsonServer(`/carts/${CART_ID}`);
}

export async function PATCH(req) {
  const body = await req.json();
  return proxyJsonServer(`/carts/${CART_ID}`, { method: "PATCH", body: JSON.stringify(body) });
}