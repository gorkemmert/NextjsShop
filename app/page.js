import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import { getFeaturedProducts } from "../services/products";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="space-y-8">
      <section>
        <Banner />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Products List</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {featuredProducts?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
