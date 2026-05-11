import axiosInstance from "@/lib/axiosInstance";

// 1. Lay danh sach order

export const getOrders = async (params = {}) => {
const res = await axiosInstance.get("/orders", {
params: params
});
return res.data;
};

// 2. Lấy chi tiết order

export const getOrderById = async (id) => {
const res = await axiosInstance.get(`/orders/${id}`);
return res.data;
};

// 3. Tạo order mới

export const createOrder = async (data) => {
const res = await axiosInstance.post("/orders", data);
return res.data;
};

// 4. Cập nhật trạng thái order
export const updateOrderStatus = async (id, data) => {
try {
  const res = await axiosInstance.put(`/orders/${id}`, data);
  return res.data;
} catch (error) {
  // Nếu PUT không hỗ trợ, thử PATCH
  if (error.response?.status === 404 || error.response?.status === 405) {
    const res = await axiosInstance.patch(`/orders/${id}`, data);
    return res.data;
  }
  throw error;
}
};
// 5. Xoá order 

export const deleteOrder = async (id) => {
const res = await axiosInstance.delete(`/orders/${id}`);
return res.data;
};
