// app/wishlist/page.jsx
"use client";

import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { removeFromWishlist, clearWishlist } from "../../lib/store/wishlistSlice";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.wishlist ?? []);

  if (!items.length) {
    return (
      <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow mt-2">
        <h1 className="text-2xl font-semibold mb-4">Wishlist</h1>
        <p className="text-gray-600">Listeniz boş.</p>
        <Link href="/products" className="text-blue-600 hover:underline mt-3 inline-block">
          Ürünlere göz at
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow mt-2">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Wishlist ({items.length})</h1>
        <button
          onClick={() => dispatch(clearWishlist())}
          className="text-sm px-3 py-1 border rounded hover:bg-gray-50"
        >
          Tümünü Temizle
        </button>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.id} className="border rounded-2xl overflow-hidden bg-white">
            <Link href={`/products/${p.id}`} className="block">
              <img src={p.image} alt={p.title} className="aspect-[3/2] w-full object-cover" />
              <div className="p-4">
                <div className="text-sm text-gray-500">#{p.id}</div>
                <h3 className="font-semibold line-clamp-2">{p.title}</h3>
                <div className="mt-1 text-sm text-gray-500">{p.category}</div>
                <div className="mt-2 font-medium">£{Number(p.price).toFixed(2)}</div>
              </div>
            </Link>

            <div className="p-4 pt-0 flex gap-2">
              <Link
                href={`/products/${p.id}`}
                className="px-4 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Görüntüle
              </Link>
              <button
                onClick={() => dispatch(removeFromWishlist(p.id))}
                className="px-4 py-2 rounded border text-sm hover:bg-gray-50"
              >
                Kaldır
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
