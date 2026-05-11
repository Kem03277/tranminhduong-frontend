import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";
export default function ProductDetail({ product }) {
  const {addToCart}=useCart();
  if (!product || Object.keys(product).length === 0) {
    return <p className="text-red-500">Không tìm thấy sản phẩm.</p>;
  }

  const priceValue = Number(product.price ?? 0);
  const formattedPrice = !isNaN(priceValue) ? formatCurrency(priceValue) : "0 ₫";

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-10">
      <div className="md:w-1/2 rounded-xl bg-white p-6 border border-gray-200">
        <div className="rounded-xl bg-gray-100 p-6 flex items-center justify-center overflow-hidden">
          <img
            src={product.image ? process.env.NEXT_PUBLIC_IMG_URL + product.image : "/images/placeholder.png"}
            alt={product.product_name || "Sản phẩm"}
            className="max-h-80 object-contain hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>

      <div className="md:w-1/2 flex flex-col justify-between">
        <div>
          <p className="text-sm text-blue-600 uppercase tracking-[0.2em] font-bold">✨ Chi tiết sản phẩm</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mt-3 mb-2">{product.product_name}</h2>
          <p className="text-4xl font-black text-blue-600 mt-4">{formattedPrice}</p>
          <p className="text-gray-700 mt-6 leading-7 text-base">{product.description ?? "Sản phẩm cao cấp, chất lượng tốt."}</p>
        </div>

        <button onClick={() => addToCart(product)} className="mt-8 w-full bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-blue-300 text-lg">
          🛒 Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
