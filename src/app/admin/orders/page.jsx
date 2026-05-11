"use client";
import Loading from "@/components/common/loading";
import AdminTable from "@/components/table/AdminTable";
import { useEffect, useState } from "react";
import { deleteOrder, getOrders } from "@/services/orderService";
import { useRouter } from "next/navigation";
import Pagination from "@/components/common/Pagination";
import { formatCurrency } from "@/utils/formatCurrency";

const columns = [
  { key: "order_id", label: "ID" },
  { key: "customer_name", label: "Tên Khách" },
  { key: "email", label: "Email" },
  { key: "total", label: "Tổng Tiền" },
  { key: "status", label: "Trạng Thái" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [totalPages, setTotalpages] = useState(0);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    trash: 0,
  });

  const handleDelete = async (order) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa đơn hàng "${order.order_id}" không?`,
    );
    if (!confirmDelete) return;
    try {
      setLoading(true);
      setErrors({});
      setSuccess("");
      await deleteOrder(order.order_id);
      setSuccess("Xóa đơn hàng thành công!");
      // Refresh data
      const data = await getOrders(params);
      setOrders(Array.isArray(data) ? data : data?.data || []);
      setTotalpages(data?.totalPage || data?.totalPages || 0);
    } catch (error) {
      setErrors({
        message: "Xóa thất bại!",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (order) => {
    router.push(`/admin/orders/${order.order_id}`);
  };

  // goi api
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getOrders(params);
        const formattedOrders = (Array.isArray(data) ? data : data?.data || []).map(
          (order) => ({
            ...order,
            total: formatCurrency(order.total),
          })
        );
        setOrders(formattedOrders);
        setTotalpages(data?.totalPage || data?.totalPages || 0);
      } catch (e) {
        setErrors({
          message: e.message || e.data?.message || "Lấy danh sách đơn hàng thất bại",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params]);

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Quản Lý Đơn Hàng</h1>
          {success ? <p className="text-sm text-green-500">{success}</p> : ""}
          {errors ? (
            <p className="text-sm text-red-500">{errors.message}</p>
          ) : (
            ""
          )}
          <p className="text-sm text-slate-500">Danh sách đơn hàng của cửa hàng</p>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        {loading ? (
          <Loading />
        ) : (
          <>
            <AdminTable
              columns={columns}
              data={orders}
              onEdit={handleEdit}
              onDelete={handleDelete}
              editButtonLabel="Xem"
            />
            <Pagination
              totalPages={totalPages}
              onPageChange={(page) => setParams({ ...params, page })}
            />
          </>
        )}
      </div>
    </div>
  );
}
