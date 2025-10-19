import { proxyJsonServer } from "../../_utils/jsonProxy";

export async function PATCH(req, { params }) {
  const body = await req.json(); // { status: "paid" } gibi
  return proxyJsonServer(`/orders/${params.id}`, { method: "PATCH", body: JSON.stringify(body) });
}