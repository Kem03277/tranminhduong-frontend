"use client";
import Loading from "@/components/common/loading";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getOrderById,
  updateOrderStatus,
} from "@/services/orderService";
import { formatCurrency } from "@/utils/formatCurrency";

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    order_id: "",
    customer_name: "",
    email: "",
    phone: "",
    address: "",
    total: 0,
    status: 1,
    note: "",
    created_at: "",
    updated_at: "",
  });

  // Fetch order data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setErrors({});
        const data = await getOrderById(id);
        console.log("Raw API response:", data);
        

        let orderData = data;
        

        if (Array.isArray(data)) {
          orderData = data[0];
          console.log("Response was array, got first element:", orderData);
        }
        

        if (data?.data && !data?.order_id) {
          orderData = data.data;
          console.log("Response was wrapped in data property:", orderData);
        }
        
        if (!orderData) {
          throw new Error("Không tìm thấy dữ liệu đơn hàng");
        }
        
        console.log("Final processed order data:", orderData);
        
        const safeString = (value) => value ?? "";
        setFormData({
          order_id: orderData.order_id ?? "",
          customer_name: safeString(orderData.customer_name),
          email: safeString(orderData.email),
          phone: safeString(orderData.phone),
          address: safeString(orderData.address),
          total: orderData.total ?? 0,
          status: orderData.status ?? 1,
          note: safeString(orderData.note),
          created_at: safeString(orderData.created_at),
          updated_at: safeString(orderData.updated_at),
        });
      } catch (e) {
        console.error("Error fetching order:", e);
        setErrors({
          message: e.data?.error || e.message || "Lấy thông tin đơn hàng thất bại",
        });
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    if (type === "number") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");
      console.log("Updating order with data:", { id, status: formData.status });
      const response = await updateOrderStatus(id, {
        status: formData.status
      });
      console.log("Update response:", response);
      setSuccess("Cập nhật đơn hàng thành công");
    } catch (e) {
      console.error("Update error:", e);
      setErrors({ message: e.data?.error || e.message || "Cập nhật thất bại" });
    } finally {
      setLoading(false);
    }
  };

  if (loading && !formData.customer_name) {
    return <Loading />;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <button
        onClick={() => router.back()}
        className="mb-4 text-blue-600 hover:text-blue-800 font-semibold"
      >
        ← Quay lại
      </button>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
      >
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Chi Tiết Đơn Hàng #{id}
          </h2>
          {success && <p className="text-green-600 text-sm font-semibold">✅ {success}</p>}
          {errors.message && (
            <p className="text-red-600 text-sm font-semibold">❌ {errors.message}</p>
          )}
          {!formData.customer_name && !loading && !errors.message && (
            <p className="text-orange-600 text-sm font-semibold">⚠️ Không có dữ liệu đơn hàng</p>
          )}
        </div>

        {/* Thông tin khách hàng */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Thông Tin Khách Hàng</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên Khách Hàng
              </label>
              <input
                type="text"
                name="customer_name"
                value={formData.customer_name}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số Điện Thoại
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tổng Tiền
              </label>
              <input
                type="text"
                value={formatCurrency(formData.total)}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 font-semibold cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Địa Chỉ
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Trạng thái đơn hàng */}
        <div className="border-t pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trạng Thái Đơn Hàng
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={0}>Hủy</option>
                <option value={1}>Chờ xác nhận</option>
                <option value={2}>Đã xác nhận</option>
                <option value={3}>Đang giao</option>
                <option value={4}>Đã giao</option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="border-t pt-6 flex gap-4 justify-end">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Đang cập nhật..." : "Cập Nhật"}
          </button>
        </div>
      </form>
    </div>
  );
}
