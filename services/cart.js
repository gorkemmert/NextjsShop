import { http } from "@/lib/http";
export const getCart = async () => (await http.get("/cart")).data;
export const patchCart = async (items) =>
  (await http.patch("/cart", { items })).data;