"use client";

import { useEffect, useState } from "react";
import { getMyOrders } from "../../services/orders";
import Link from "next/link";

export default function ProfilePage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getMyOrders(); 
        setOrders(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  if (loading) return <div className="p-6">Siparişler yükleniyor...</div>;
  if (error) return <div className="p-6 text-red-600">Siparişler alınamadı.</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow mt-2">
      <h1 className="text-2xl font-semibold mb-4">Sipariş Geçmişi</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">Henüz bir siparişiniz yok.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Order #{o.id}</div>
                  <div className="text-lg font-medium">
                    Toplam: ${Number(o.total).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">
                    Ürün adedi: {(o.items || []).reduce((s, it) => s + (it.qty || 1), 0)}
                  </div>
                  {o.createdAt && (
                    <div className="text-xs text-gray-500">
                      Tarih: {new Date(o.createdAt).toLocaleString()}
                    </div>
                  )}
                </div>
              </div>

              {Array.isArray(o.items) && o.items.length > 0 && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="text-sm text-gray-700 flex items-center justify-between">
                      <span>Product #{it.productId}</span>
                      
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6">
        <Link href="/products" className="text-blue-600 hover:underline">
          Alışverişe devam et
        </Link>
      </div>
    </div>
  );
}
