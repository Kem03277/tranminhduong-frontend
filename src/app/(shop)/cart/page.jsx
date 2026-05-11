"use client";
import CartItem from "@/components/shop/cart/CartItem";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
export default function CartPage() {
  const { cart, total } = useCart();
  console.log(cart);
  return (
    <div className="min-h-[70vh] bg-white py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">🛒 Giỏ hàng của bạn</h1>
        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Giỏ hàng trống</p>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {cart.map((item) => (
                <CartItem key={item.product_id} item={item} />
              ))}
            </div>
            <div className="border-t-2 border-gray-300 pt-6">
              <div className="flex items-center justify-between">
                <div></div>
                <div className="text-right">
                  <p className="text-sm text-red-500 font-semibold mb-2">Tổng cộng</p>
                  <p className="text-4xl font-black text-blue-600 mb-6">{total.toLocaleString("vi-VN")} ₫</p>
                </div>
              </div>
              <Link href="/checkout">
                <button className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Thanh toán
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}