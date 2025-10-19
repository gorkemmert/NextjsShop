/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useCallback, useMemo, useEffect } from "react";
import Image from "next/image";
import { useFetchProducts } from "../lib/hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Sidebar from "../components/Sidebar";

export default function ProductList() {
  const [filters, setFilters] = useState({});
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const limit = 12;

  useEffect(() => { setPage(1); }, [filters, searchTerm]);

  const { data, isLoading, isError, isFetching } =
    useFetchProducts(filters, searchTerm, page, limit);

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const handleFilterChange = useCallback((f) => setFilters(f), []);
  const handleSortChange = useCallback((e) => setSortOrder(e.target.value), []);
  const handlePageChange = useCallback(
    (p) => setPage(Math.max(1, Math.min(totalPages, p))),
    [totalPages]
  );

  const sortedItems = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));
    return copy;
  }, [items, sortOrder]);

  return (
    <div className="w-full bg-gray-100 min-h-screen">
      <div className="max-w-[1240px] mx-auto py-4 px-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold">Products</h2>

          <div className="flex items-center gap-2">
            <button onClick={() => handlePageChange(page - 1)} disabled={page <= 1}
              className="px-2 py-1 border rounded disabled:opacity-50">Prev</button>
            <span className="text-sm">Page {page} / {totalPages}</span>
            <button onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages || total === 0}
              className="px-2 py-1 border rounded disabled:opacity-50">Next</button>
          </div>

          <div className="relative w-full max-w-[300px]">
            <Image src="/search.svg" alt="search" width={20} height={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
            <input
              type="text"
              placeholder="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          <select value={sortOrder} onChange={handleSortChange}
            className="border border-gray-300 rounded px-3 py-1 bg-white">
            <option value="asc">By Price Increasing</option>
            <option value="desc">By Price Declining</option>
          </select>
        </div>

        <div className="flex gap-6">
          <Sidebar onFilterChange={handleFilterChange} />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
            {isLoading ? (
              <div className="col-span-full text-blue-700 animate-pulse">Yükleniyor…</div>
            ) : isError ? (
              <div className="col-span-full text-red-700">Bir hata oluştu!</div>
            ) : sortedItems.length === 0 ? (
              <div className="col-span-full text-gray-500">Sonuç bulunamadı.</div>
            ) : (
              sortedItems.map((p) => <ProductCard key={p.id} product={p} />)
            )}
          </div>

          {isFetching && !isLoading ? (
            <div className="fixed bottom-4 right-4 text-xs bg-black text-white px-2 py-1 rounded">
              Güncelleniyor…
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
