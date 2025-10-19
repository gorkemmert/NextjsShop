// lib/http.js
import axios from "axios";

function getApiBase() {
  // SSR (Node) ise mutlak origin üret
  if (typeof window === "undefined") {
    const vercel = process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`;
    const local  = process.env.NEXT_PUBLIC_SITE_URL || `http://localhost:${process.env.PORT || 3000}`;
    const origin = vercel || local;
    return `${origin}/api`;
  }
  // Client tarafında relative kalsın
  return "/api";
}

export const http = axios.create({
  baseURL: getApiBase(),
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

