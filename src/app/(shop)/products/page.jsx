"use client";
import Loading from "@/components/common/loading";
import Pagination from "@/components/common/Pagination";
import ProductList from "@/components/shop/product/ProductList";
import { getCategories } from "@/services/categoryService";
import { getProducts } from "@/services/productService";
import { useEffect, useState } from "react";
import CategoryMenu from './../../../components/shop/product/CategoryMenu';
import Search from './../../../components/shop/product/Search';
import ResetFilter from './../../../components/shop/product/ResetFilter';
import FilterPanel from './../../../components/shop/product/FilterPanel';

export default function Page() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [totalPages, setTotalpages] = useState(0);
       const [params, setParams] = useState({
      page: 1,
      limit: 12,
      trash: 0,
      status: 1
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    
   // goi api
   useEffect(() => {
     // ham fetchdada
     const fetchData = async () => {
       try {
         setLoading(true);
         const data = await getProducts(params);
         console.log("Shop API Response:", data);
         console.log("totalPage:", data.totalPage);
         console.log("totalPages:", data.totalPages);
         setProducts(data.data);
         setTotalpages(data.totalPage || data.totalPages);
         
         const data1 = await getCategories({ trash: 0, status: 1 });
        setCategories(data1);
          

       } catch (e) {
         setErrors({ message: e.data });
       } finally {
         setLoading(false);
       }
       
     };
     fetchData();
   }, [params]);
  return (
    <>
      <div className="min-h-[70vh] bg-white py-8">
        <div className="max-w-7xl mx-auto p-4">
          <div className="mb-10 text-center">
            <h1 className="text-5xl md:text-6xl font-black text-gray-800 mb-2">Danh sách sản phẩm</h1>
            <div className="h-1 w-32 bg-blue-600 mx-auto rounded-full"></div>
          </div>



        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <ResetFilter setParams={setParams} />
            <Search setParams={setParams} params={params} />
            <CategoryMenu categories={categories} params={params} setParams={setParams} />
            <FilterPanel params={params} setParams={setParams} />
          </div>
       
          {/* Main content */}
          <div className="lg:col-span-3">
             {loading ? <Loading/> : <ProductList products={products} title="Danh sách sản phẩm"/>}
               {loading ? ``:<Pagination
                        totalPages={totalPages}
                        params={params}
                        onChangeParams={setParams}
                      />}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
 
