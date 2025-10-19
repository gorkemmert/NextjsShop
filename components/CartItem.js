/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback } from "react";
import { useDispatch } from "react-redux";
import { removeFromCart, increment, decrement, setQty } from "../lib/store/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemoveFromCart = useCallback(() => {
    dispatch(removeFromCart(item.id));
  }, [dispatch, item]);

  const onInc = () => dispatch(increment(item.id));
  const onDec = () => dispatch(decrement(item.id));
  const onChange = (e) => {
    const v = Math.max(1, Number(e.target.value) || 1);
    dispatch(setQty({ id: item.id, qty: v }));
  };

  const title = item.title || item.name; // her iki alana da uyum
  const lineTotal = (Number(item.price || 0) * (item.qty || 1)).toFixed(2);

  return (
    <div className="border rounded-md p-4 mb-4" data-testid="cart-item">
      <div className="flex items-center">
        <h2 className="text-lg font-semibold mr-2">{title}</h2>
        {item.category && (
          <span className="bg-blue-100 text-blue-500 px-2 py-1 text-xs rounded">
            {item.category}
          </span>
        )}
      </div>

      <div className="flex items-start mt-4">
        <img
          src={item.image}
          alt={title}
          className="w-20 h-20 object-cover mr-4"
          loading="lazy"
        />

        <div className="flex-1">
          <div className="text-sm text-gray-600">Unit: ${Number(item.price || 0).toFixed(2)}</div>

          {/* Adet kontrolü */}
          <div className="mt-2 flex items-center">
            <div className="flex items-center border rounded overflow-hidden">
              <button
                type="button"
                onClick={onDec}
                className="px-3 py-1 hover:bg-gray-50"
                aria-label="Adedi azalt"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                value={item.qty || 1}
                onChange={onChange}
                className="w-16 text-center outline-none py-1"
              />
              <button
                type="button"
                onClick={onInc}
                className="px-3 py-1 hover:bg-gray-50"
                aria-label="Adedi artır"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xl font-semibold">${lineTotal}</p>
          <button
            onClick={handleRemoveFromCart}
            className="text-red-500 text-sm mt-2"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(CartItem);
