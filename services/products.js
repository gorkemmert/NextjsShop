import { http } from "../lib/http";

export const getProducts = async () =>
  (await http.get("/products")).data;

export const getProduct = async (id) =>
  (await http.get(`/products/${id}`)).data;

export const createProduct = async (payload) =>
  (await http.post("/products", payload)).data;

export const updateProduct = async (id, patch) =>
  (await http.patch(`/products/${id}`, patch)).data;

export const getFeaturedProducts = async () =>
  (await http.get("/products?featured=true")).data;

export const filterProducts = async ({
  q = "",
  sort = "price",
  order = "asc",
  featured, // opsiyonel
} = {}) => {
  const params = {
    q: q || undefined,
    _sort: sort,
    _order: order,
    featured: typeof featured !== "undefined" ? featured : undefined,
  };
  const res = await http.get("/products", { params });
  return res.data;
};