"use client";

import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import CartItem from "../../components/CartItem";
import Summary from "../../components/Summary";

export default function CartPage() {
  const cartItems = useSelector((state) => state.cart ?? []);
  const itemCount = useMemo(
    () => cartItems.reduce((c, it) => c + (it.qty || 1), 0),
    [cartItems]
  );

  return (
    <div className="w-full flex flex-col min-h-screen">
      <div className="w-full p-4 mt-[40px]">
        <div className="max-w-[1240px] mx-auto flex flex-col ss:flex-row py-4 justify-between">
          <div className="flex flex-col w-full justify-start">
            <h1 className="text-2xl font-semibold mb-4">
              My Cart ({itemCount} Product)
            </h1>

            {cartItems.length === 0 ? (
              <div className="text-gray-500">Sepet boş.</div>
            ) : (
              cartItems.map((item) => <CartItem key={item.id} item={item} />)
            )}
          </div>

          <div className="flex flex-col ss:flex-row w-[340px] mt-4 md:mt-0 md:ml-4 justify-end">
            <Summary items={cartItems} />
          </div>
        </div>
      </div>
    </div>
  );
}
