import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link href={'/products/' + product.product_id} className="h-full">
      <article className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 hover:border-blue-400 p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
        <div className="flex flex-col h-full">
          {/* Product Image */}
          <div className="h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center mb-4 border border-gray-200 group-hover:border-blue-300 transition-colors duration-300">
            <img 
              src={process.env.NEXT_PUBLIC_IMG_URL + product.image || '/images/placeholder.png'} 
              alt={product.product_name} 
              className="max-h-full object-contain group-hover:scale-110 transition-transform duration-300" 
            />
          </div>

          {/* Product Name */}
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 mb-2 line-clamp-2">{product.product_name}</h3>
          
          {/* Price */}
          <p className="text-2xl font-black text-blue-600 mb-4">{product.price.toLocaleString('vi-VN')} ₫</p>
          
          {/* Add to cart button */}
          <button onClick={handleAddToCart} className="mt-auto w-full bg-blue-600 text-white text-sm font-bold py-2 px-3 rounded-lg hover:bg-blue-700 transition-all duration-300 group-hover:shadow-lg">
            🛒 Thêm vào giỏ
          </button>
        </div>
      </article>
    </Link>
  );
}