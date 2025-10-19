"use client";
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const p = action.payload || {};
      const add = typeof p.qty === "number" && p.qty > 0 ? p.qty : 1;
      const idx = state.findIndex((it) => it.id === p.id);
      if (idx >= 0) {
        state[idx].qty = (state[idx].qty || 1) + add;
      } else {
        state.push({ ...p, qty: add });
      }
    },
    setQty: (state, action) => {
      const { id, qty } = action.payload || {};
      const idx = state.findIndex((it) => it.id === id);
      if (idx >= 0) state[idx].qty = Math.max(1, Number(qty) || 1);
    },
    increment: (state, action) => {
      const id = action.payload;
      const idx = state.findIndex((it) => it.id === id);
      if (idx >= 0) state[idx].qty = (state[idx].qty || 1) + 1;
    },
    decrement: (state, action) => {
      const id = action.payload;
      const idx = state.findIndex((it) => it.id === id);
      if (idx >= 0) state[idx].qty = Math.max(1, (state[idx].qty || 1) - 1);
    },
    removeFromCart: (state, action) => {
      const id = action.payload?.id ?? action.payload;
      return state.filter((it) => it.id !== id);
    },
    toggleCart: (state, action) => {
      const item = action.payload;
      const exist = state.find((p) => p.id === item.id);
      if (exist) {
        return state.filter((p) => p.id !== item.id);
      }
      state.push({ ...item, qty: item.qty ?? 1 });
    },
    clearCart: () => [],
  },
});

export const { addToCart, setQty, increment, decrement, removeFromCart, clearCart, toggleCart } =
  cartSlice.actions;
export default cartSlice.reducer;
