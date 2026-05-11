"use client";
import React, {  useState } from "react";
import CartPage from "../cart/page";
import { useAuth } from "@/context/AuthProvider";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orderService";
import { Loading } from "@/components/common/loading";
/**
 * Page component
 */
const Page = (props) => {
  const { user } = useAuth();
  const { cart , setCart} = useCart();
  const [Loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    user_id: user.user_id ? user.user_id : "",
    customer_name: user.fullname ? user.fullname : "",
    address: "",
    phone: "",
    email: user.email ? user.email : "",
    total: cart.total ? cart.total : 0,
    note: "",
    status: 1,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(formData);
  };

  const handleSubmit = async (e) => {
    // CHAN GUI DU LIEU
    e.preventDefault();
    // GOI API
    let data = {
      order: formData,
      detail: cart,
    };
    try {
      setLoading(true);
      const res = await createOrder(data);
      setSuccess("Tạo đơn thành công");
      setCart([]);
    } catch (e) {
      console.log(e);
      setError("Lỗi xử lý đơn hàng");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="bg-white shadow-lg rounded-2xl p-8 ">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Thông Tin Khách Hàng
        </h2>
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg flex items-center gap-3">
            <svg className="w-8 h-8 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-lg font-semibold text-green-700">{success}</span>
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-center gap-3">
            <svg className="w-8 h-8 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-lg font-semibold text-red-700">{error}</span>
          </div>
        )}
        <div className="flex gap-6">
          <form className="w-1/2" onSubmit={handleSubmit}>
            {/* Customer Name */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Tên khách hàng</label>
              <input
                type="text"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Địa chỉ</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Số điện thoại</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Note */}
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Ghi chú</label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {Loading ? "Đang xử lý..." : "Xác nhận đặt hàng"}
            </button>
          </form>
          <div className="w-1/2">
            <CartPage />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
