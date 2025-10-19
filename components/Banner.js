/* eslint-disable react/display-name */
"use client";

import React from "react";
import Link from "next/link";

const Banner = React.memo(() => {
  return (
    <div
      className="relative w-full h-[400px] bg-auto bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80')",
      }}
    >
      {/* Arka plan karartması */}
      <div className="absolute inset-0 bg-black opacity-30"></div>

      {/* İçerik */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4">
        <h2 className="text-white text-sm uppercase mb-2">Epic Offers Await You</h2>
        <h1 className="text-white text-4xl font-bold mb-4">
          Find Your Perfect Deal
        </h1>

        <Link
          href="/products"
          className="inline-block text-white bg-black hover:bg-gray-700 px-6 py-2 rounded-full mt-4 transition-all"
        >
          Shop Now →
        </Link>
      </div>
    </div>
  );
});

export default Banner;
