import { product } from "@/components/data/product";
import ProductCard from "./ProductCard";

export default function ProductList({ products, title }) {
  // const list = Array.isArray(products) ? products : products?.data || [];

  return (
    <div className="space-y-6 mb-12">
      <h2 className="text-3xl md:text-4xl font-black text-gray-800">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.product_id || p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
 