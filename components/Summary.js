"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { clearCart } from "../lib/store/cartSlice";
import { createOrder } from "../services/orders";

const Summary = ({ items }) => {

  const router = useRouter();
  const dispatch = useDispatch();

  const subtotal = useMemo(
    () =>
      (items ?? []).reduce(
        (sum, it) => sum + Number(it.price || 0) * (it.qty || 1),
        0
      ),
    [items]
  );
  const shipping = (items ?? []).length > 0 ? 39.99 : 0;
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);

  const totalCount = useMemo(
    () => (items ?? []).reduce((c, it) => c + (it.qty || 1), 0),
    [items]
  );

  async function handleCheckout() {
    if (!items?.length) return;

    const payload = {
      items: items.map((it) => ({ productId: it.id, qty: it.qty || 1 })),
      total: Number(total.toFixed(2)),
    };

    try {
      const order = await createOrder(payload);
      dispatch(clearCart());
      router.push(`/profile?order=${order.id ?? ""}`);
    } catch (err) {
      const status = err?.response?.status;
      if (status === 401) {
        router.push(`/login?redirect=/cart&intent=checkout`);
      } else {
        alert("Sipariş oluşturulamadı. Lütfen tekrar deneyin.");
      }
    }
  }




  return (
    <div className="p-4 border rounded-md">
      <h2 className="text-xl font-semibold mb-4">Summary</h2>

      <div className="flex justify-between text-gray-700 mb-2">
        <span>Total items</span>
        <span>{totalCount}</span>
      </div>

      <div className="flex justify-between text-gray-700 mb-2 mr-1">
        <span>Total product price</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-gray-700 mb-2">
        <span>Shipping price</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-xl font-semibold mt-4">
        <span>Total price</span>
        <span>${total.toFixed(2)}</span>
      </div>

       <button
        onClick={handleCheckout}
        className="w-full bg-orange-500 text-white py-2 rounded mt-4"
      >
        Sepeti Onayla
      </button>
    </div>
  );
};

export default React.memo(Summary);
