"use client";
import Userinfo from "./auth/userinfo";
import Menu from "./Menu";
import { shopMenu } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
export default function Header() {
  const { totalItems } = useCart();
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 text-2xl font-bold text-blue-600">
            <Image
              src="/images/logo/LogoShop.jpg"
              alt="Logo Shop"
              width={40}
              height={40}
              className="rounded-lg object-cover"
            />
            <span>Tran Minh
              Duong Shop</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 font-medium">
          <a
            href="/"
            className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
          >
            Trang chủ
          </a>
          <a
            href="/products"
            className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
          >
            Sản phẩm
          </a>
          <a
            href="/pages"
            className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
          >
            Trang
          </a>
          <a
            href="/posts"
            className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
          >
            Bài viết
          </a>
        </nav>
        <div className="md:hidden border-l border-gray-200 pl-4">
          <Menu items={shopMenu} />
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/cart"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-blue-300"
          >
            🛒 ({totalItems})
          </a>
        </div>
        <Userinfo />
      </div>
    </header>
  );
}
