import Footer from "@/components/shop/Footer";
import Header from "@/components/shop/Header";
import { CartProvider } from "@/context/CartContext";

export default function ShopLayout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <CartProvider>
        <Header />
        <main>{children}</main>
        <Footer />
      </CartProvider>
    </div>
  );
} 