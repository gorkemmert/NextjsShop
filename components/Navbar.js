/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { http } from "../lib/http";
import { CartIcon, HeartIcon, UserIcon, ProfileIcon, MenuIcon, CloseIcon } from "./icons";


const NavLink = ({ href, children, className = "" }) => {
  const pathname = usePathname();
  const isActive = useMemo(() => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  }, [pathname, href]);

  return (
    <Link
      href={href}
      className={[
        "px-2 py-1 rounded-md transition-colors",
        isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-black",
        className,
      ].join(" ")}
    >
      {children}
    </Link>
  );
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const toggle = () => setOpen((s) => !s);

  const cartItems = useSelector((state) => state.cart ?? []);
  const cartItemCount = Array.isArray(cartItems) ? cartItems.length : 0;

  const wishlistItems = useSelector((state) => state.wishlist ?? []);
  const wishlistCount = Array.isArray(wishlistItems) ? wishlistItems.length : 0;

  useEffect(() => {
    http.get("/auth/me")
      .then(res => { if (res.data.loggedIn) setUser(res.data.user); })
      .catch(() => {});
  }, []);

  return (
    <div className="w-full z-20 bg-white fixed top-0 left-0 right-0 border-b">
      <div className="mx-auto max-w-6xl px-4">
        <div className="h-[64px] flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.svg" 
              alt="NextShop"
              width={90}
              height={60}
              className="opacity-80"
              priority
            />
            {/* <span className="hidden sm:inline font-semibold text-gray-800">
              NextShop
            </span> */}
          </Link>

          {/* Desktop links */}
          <nav className="hidden sm:flex items-center gap-4 ml-2">
            <NavLink href="/products">Products</NavLink>
          </nav>

          {/* Desktop right icons */}
          <div className="hidden sm:flex items-center gap-5 ml-auto">
            {/* Login */}
            {/* <NavLink href="/login" className="flex items-center gap-2">
              <UserIcon className="size-5 text-gray-500" />
              <span>Login</span>
            </NavLink> */}
            {!user ? (
              <Link href="/login" className="flex items-center gap-2">Login</Link>
            ) : (
              <Link href="/profile" className="flex items-center gap-2">
                <img src={user.avatar} className="w-8 h-8 rounded-full border" alt="avatar" />
                <span>{user.name}</span>
              </Link>
            )}

            {/* Wishlist */}
            <NavLink href="/wishlist" className="flex items-center gap-2 relative">
              <HeartIcon className="size-5 text-gray-500" />
              <span>Wishlist</span>
              {!!wishlistCount && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full px-1 text-xs">
                  {wishlistCount}
                </span>
              )}
            </NavLink>

            {/* Cart */}
            <NavLink href="/cart" className="flex items-center gap-2 relative">
              <CartIcon className="size-5 text-gray-500" />
              <span>Cart</span>
              {!!cartItemCount && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs">
                  {cartItemCount}
                </span>
              )}
            </NavLink>

            {/* Profile */}
            <NavLink href="/profile" className="flex items-center gap-2">
              <ProfileIcon className="size-5 text-gray-500" />
              <span>Profile</span>
            </NavLink>
          </div>

          {/* Mobile */} 
          <button
            onClick={toggle}
            className="sm:hidden ml-auto inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-100"
            aria-label="Open menu"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="sm:hidden pb-3">
            <div className="flex flex-col gap-1 border-t pt-3">
              <NavLink href="/products" className="py-2">Products</NavLink>
              <NavLink href="/login" className="py-2 flex items-center gap-2">
                <UserIcon className="size-5 text-gray-500" /> <span>Login</span>
              </NavLink>
              <NavLink href="/wishlist" className="py-2 flex items-center gap-2 relative">
                <HeartIcon className="size-5 text-gray-500" /> <span>Wishlist</span>
                {!!wishlistCount && (
                  <span className="ml-auto bg-pink-500 text-white rounded-full px-2 text-xs">
                    {wishlistCount}
                  </span>
                )}
              </NavLink>
              <NavLink href="/cart" className="py-2 flex items-center gap-2 relative">
                <CartIcon className="size-5 text-gray-500" /> <span>Cart</span>
                {!!cartItemCount && (
                  <span className="ml-auto bg-red-500 text-white rounded-full px-2 text-xs">
                    {cartItemCount}
                  </span>
                )}
              </NavLink>
              <NavLink href="/profile" className="py-2 flex items-center gap-2">
                <ProfileIcon className="size-5 text-gray-500" /> <span>Profile</span>
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}