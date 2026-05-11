"use client";
import Loading from "@/components/common/loading";
import ProductList from "@/components/shop/product/ProductList";
import {
  getNewProducts,
  getBestSellerProducts,
  getByViewProducts,
  getHotProducts,
} from "@/services/productService";
import { useEffect, useState } from "react";

export default function Home() {
  const [newProducts, setNewProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [mostViewedProducts, setByViewProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // goi api
  useEffect(() => {
    // ham fetchdada
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getNewProducts();
        const bestSellerData = await getBestSellerProducts();
        const getByViewData = await getByViewProducts();
        const hotData = await getHotProducts();
        
        console.log('newProducts data:', data);
        console.log('bestSellerData:', bestSellerData);
        console.log('getByViewData:', getByViewData);
        console.log('hotData:', hotData);
        
        setNewProducts(data.data || data);
        setBestSellerProducts(bestSellerData.data || bestSellerData);
        setByViewProducts(getByViewData.data || getByViewData);
        setHotProducts(hotData.data || hotData);

      } catch (e) {
        setErrors({ message: e.data });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <>
      {errors.message ? <p className="text-sm text-red-700 bg-red-100 border border-red-300 p-3 rounded-lg mb-6 max-w-6xl mx-auto">{errors.message}</p> : ""}
      <div className="max-w-6xl mx-auto px-4 py-12 bg-white">
        <ProductList products={newProducts} title="✨ Sản phẩm mới" />
        <ProductList products={bestSellerProducts} title="🔥 Sản phẩm bán chạy" />
        <ProductList products={mostViewedProducts} title="👀 Sản phẩm xem nhiều" /> 
        <ProductList products={hotProducts} title="⚡ Sản phẩm hot" /> 
      </div>
    </>
  );
}