import "./globals.css";
import Navbar from "../components/Navbar";
import Providers from "./provider";

export const metadata = {
  title: "NextShop",
  description: "Simple Next.js 15 shop demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="min-h-dvh bg-gray-50 text-gray-900">
        <Providers>
          <header>
            <Navbar />
          </header>
          <main className="mx-auto max-w-7xl px-4 pt-[64px] pb-6">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}

