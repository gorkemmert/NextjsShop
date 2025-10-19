import { NextResponse } from "next/server";

const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME || "session";

// Korumalı sayfalar ve API
const protectedPages = ["/profile", "/wishlist"];
const protectedApiPrefixes = ["/api/orders"]; 

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const session = req.cookies.get(SESSION_COOKIE)?.value;

  if (protectedPages.some((p) => pathname.startsWith(p))) {
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (protectedApiPrefixes.some((p) => pathname.startsWith(p))) {
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    "/profile/:path*",
    "/wishlist/:path*",
    "/api/orders/:path*", 
  ],
};
