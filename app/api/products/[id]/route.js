import { proxyJsonServer } from "../../_utils/jsonProxy";

export async function GET(_req, { params }) {
  return proxyJsonServer(`/products/${params.id}`);
}

export async function PATCH(req, { params }) {
  const body = await req.json();
  return proxyJsonServer(`/products/${params.id}`, { method: "PATCH", body: JSON.stringify(body) });
}

export async function PUT(req, { params }) {
  const body = await req.json();
  return proxyJsonServer(`/products/${params.id}`, { method: "PUT", body: JSON.stringify(body) });
}