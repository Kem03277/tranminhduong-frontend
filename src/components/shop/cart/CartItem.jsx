import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
    const { removeFromCart, updateQuantity } = useCart();
  return (
    <div className="flex items-center justify-between bg-white border-b border-gray-200 pb-4">
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {item.product_name}
        </h3>
        <div className="flex items-center gap-4 text-gray-600">
          <span className="text-sm">
            Đơn giá:{" "}
            <span className="font-semibold text-blue-600">
              {item.price.toLocaleString("vi-VN")} ₫
            </span>
          </span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center">
          <label className="text-xs text-gray-600 font-semibold mb-2">
            Số lượng
          </label>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-1 px-3 transition-colors duration-200"
            >
              -
            </button>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.product_id, parseInt(e.target.value) || 1)}
              min="1"
              className="w-12 border-l border-r border-gray-300 px-2 py-1 text-center text-gray-800 font-semibold focus:outline-none"
            />
            <button
              onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-1 px-3 transition-colors duration-200"
            >
              +
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-600 font-semibold mb-1">Thành tiền</p>
          <p className="text-xl font-black text-blue-600">
            {(item.price * item.quantity).toLocaleString("vi-VN")} ₫
          </p>
          <button 
            onClick={() => removeFromCart(item.product_id)}
            className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95 text-sm"
          >
            🗑️ Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
