/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group rounded-2xl border bg-white overflow-hidden hover:shadow-md transition"
    >
      <img
        src={product.image}
        alt={product.title}
        className="aspect-[3/2] w-full object-cover"
      />
      <div className="p-4">
        <div className="text-sm text-gray-500">#{product.id}</div>
        <h3 className="text-lg font-semibold line-clamp-2 group-hover:underline">
          {product.title}
        </h3>
        <div className="mt-2 font-medium">£{Number(product.price).toFixed(2)}</div>
        <div className="mt-1 text-xs text-gray-500">{product.category}</div>
      </div>
    </Link>
  );
}
