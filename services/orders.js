import { http } from "../lib/http";
export const getMyOrders = async () => (await http.get("/orders")).data;
export const createOrder = async (payload) =>
  (await http.post("/orders", payload)).data; // { userId, items, total }
export const updateOrderStatus = async (id, status) =>
  (await http.patch(`/orders/${id}`, { status })).data;