"use client";
import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {
    toggleWishlist(state, action) {
      const p = action.payload; 
      const idx = state.findIndex((it) => it.id === p.id);
      if (idx >= 0) state.splice(idx, 1);
      else state.push(p);
    },
    removeFromWishlist(state, action) {
      const id = action.payload?.id ?? action.payload;
      return state.filter((it) => it.id !== id);
    },
    clearWishlist: () => [],
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
