/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import ProductCard from "../../components/ProductCard";
import { filterProducts } from "../../services/products";

export default function ProductsClient() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); 
  const [items, setItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function run() {
      setError(false);
      setFetching(true);
      if (loading) setLoading(true);
      try {
        const data = await filterProducts({
          q: searchTerm,
          sort: "price",
          order: sortOrder,
        });
        if (!mounted) return;
        setItems(data);
      } catch {
        if (mounted) setError(true);
      } finally {
        if (!mounted) return;
        setLoading(false);
        setFetching(false);
      }
    }
    run();
    return () => { mounted = false; };
  }, [searchTerm, sortOrder]); // ✅ page/limit yok

  const handleSortChange = useCallback((e) => {
    setSortOrder(e.target.value);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">All Products</h1>
          <p className="text-sm text-gray-600">{items.length} products</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap justify-end">
          {/* Search */}
          <div className="relative w-full sm:w-[280px]">
            <Image
              src="/search.svg"
              alt="search"
              width={18}
              height={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70"
            />
            <input
              type="text"
              placeholder="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 pl-9 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          {/* Sort */}
          <select
            value={sortOrder}
            onChange={handleSortChange}
            className="border border-gray-300 rounded px-3 py-1 bg-white"
          >
            <option value="asc">By Price ↑</option>
            <option value="desc">By Price ↓</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-full text-blue-700 animate-pulse">Loading…</div>
        ) : error ? (
          <div className="col-span-full text-red-600">Failed to load products.</div>
        ) : items.length === 0 ? (
          <div className="col-span-full text-gray-500">No results.</div>
        ) : (
          items.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>

      {fetching && !loading ? (
        <div className="fixed bottom-4 right-4 text-xs bg-black text-white px-2 py-1 rounded">
          Updating…
        </div>
      ) : null}
    </div>
  );
}
