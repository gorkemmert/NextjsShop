/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProduct } from "../../../services/products";
import { useDispatch, useSelector  } from "react-redux";
import { toggleCart } from "../../../lib/store/cartSlice";
import { toggleWishlist } from "../../../lib/store/wishlistSlice";

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const inCart = useSelector((s) =>
    s.cart?.some((c) => String(c.id) === String(id))
  );
  const wished = useSelector((s) =>
    s.wishlist?.some((w) => String(w.id) === String(id))
  );
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProduct(id);
        setProduct(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error || !product) return <div className="p-6 text-red-600">Product not found.</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow mt-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       
        <div className="relative w-full h-96">
          <img
            src={product.image}
            alt={product.title}
            className="object-contain w-full h-full"
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold mb-2">{product.title}</h1>

          {product.category && (
            <div className="text-sm text-gray-500 mb-4 capitalize">
              {product.category}
            </div>
          )}

          <div className="text-3xl font-bold mb-4">£{product.price}</div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description || "Bu ürün için açıklama bulunmamaktadır."}
          </p>

          <button
            onClick={() => dispatch(toggleCart({ ...product, qty: 1 }))}
            className={`px-5 py-2 rounded text-white mr-2 ${
              inCart ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {inCart ? "Remove from Cart" : "Add to Cart"}
          </button>
          <button
            onClick={() => dispatch(toggleWishlist(product))}
            className={`px-4 py-2 rounded border hover:bg-gray-50 ${wished ? "border-pink-500 text-pink-600" : ""}`}
          >
            {wished ? "In Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
