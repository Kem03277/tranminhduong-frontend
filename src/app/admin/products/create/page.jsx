"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CategorySelect from "@/components/common/CategorySelect";
import BrandSelect from "@/components/common/BrandSelect";
import { isEmpty, validateProduct } from "@/utils/validators";
import { createProduct } from "@/services/productService";
import UploadSingleFile from "@/components/admin/Upload";
const CreateForm = (props) => {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: 1,
    brand_id: 1,
    detail: "",
    price: 200,
    sale_price: "",
    image: "",
    launch_date: "",
    tag: "",
    summary: "",
    status: 1,
    trash: 0,
    view: 50,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;
    // checkbox → 0 | 1
    if (type === "checkbox") {
      newValue = checked ? 1 : 0;
    }

    // number → convert sang number
    else if (type === "number") {
      newValue = value === "" ? "" : Number(value);
    }
    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    //validation
    const validateErrors = validateProduct(formData);
    setErrors(validateErrors);
    if (!isEmpty(validateErrors)) return;
    // gọi API bằng axios
    try {
      setLoading(true);
      let res = await createProduct(formData);
      console.log(res);
      setSuccess("Tạo sản phẩm thành công");
    } catch (e) {
      setErrors({ message: e.data.error });
    } finally {
      setLoading(false);
    }
  };
  const handleUploadSuccess = (fileName) => {
    setFormData((prev) => ({
      ...prev,
      image: fileName,
    }));
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 py-8">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <button
          onClick={() => router.back()}
          className="mb-4 text-blue-600 hover:text-blue-800 font-semibold"
        >
          ← Quay lại
        </button>
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Tạo Sản Phẩm
          </h2>
          {success && (
            <p className="text-green-600 font-semibold bg-green-50 p-3 rounded-lg border border-green-200">
              {success}
            </p>
          )}
          {errors.message && (
            <p className="text-red-600 font-semibold bg-red-50 p-3 rounded-lg border border-red-200">
              {errors.message}
            </p>
          )}
          {/* Tên sản phẩm */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Tên sản phẩm:
            </label>
            {errors.product_name && (
              <p className="text-red-600 text-sm font-medium">
                {errors.product_name}
              </p>
            )}
            <input
              type="text"
              name="product_name"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập tên sản phẩm"
              value={formData.product_name}
              onChange={handleChange}
            />
          </div>

          {/* Alias (slug URL) */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Alias:
            </label>
            {errors.alias && (
              <p className="text-red-600 text-sm font-medium">{errors.alias}</p>
            )}
            <input
              type="text"
              name="alias"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập slug URL"
              value={formData.alias}
              onChange={handleChange}
            />
          </div>

          {/* Cat_id và Brand_id in 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* cat_id */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Danh mục
              </label>
              {errors.cat_id && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.cat_id}
                </p>
              )}
              <CategorySelect
                name="cat_id"
                value={formData.cat_id}
                onChange={handleChange}
              />
            </div>

            {/* brand_id */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Thương hiệu
              </label>
              {errors.brand_id && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.brand_id}
                </p>
              )}
              <BrandSelect
                name="brand_id"
                value={formData.brand_id}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Chi tiết ngắn:
            </label>
            {errors.summary && (
              <p className="text-red-600 text-sm font-medium">
                {errors.summary}
              </p>
            )}
            <input
              type="text"
              name="summary"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập chi tiết ngắn"
              value={formData.summary}
              onChange={handleChange}
            />
          </div>

          {/* Detail */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Mô tả chi tiết
            </label>
            {errors.detail && (
              <p className="text-red-600 text-sm font-medium">
                {errors.detail}
              </p>
            )}
            <textarea
              name="detail"
              rows="5"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-vertical"
              placeholder="Nhập mô tả chi tiết sản phẩm"
              value={formData.detail}
              onChange={handleChange}
            />
          </div>

          {/* Price & Sale Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Giá
              </label>
              {errors.price && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.price}
                </p>
              )}
              <input
                type="number"
                name="price"
                step="0.01"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Nhập giá sản phẩm"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Giá khuyến mãi
              </label>
              {errors.sale_price && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.sale_price}
                </p>
              )}
              <input
                type="number"
                name="sale_price"
                step="1"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Nhập giá khuyến mãi"
                value={formData.sale_price}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Hình ảnh:
            </label>
            {errors.image && (
              <p className="text-red-600 text-sm font-medium">{errors.image}</p>
            )}
            <input
              type="text"
              name="image"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập tên file hình ảnh"
              value={formData.image}
              onChange={handleChange}
            />
          </div>
          <UploadSingleFile onUploadSuccess={handleUploadSuccess} />
          {/* Trash và Status in 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* trash */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Trash
              </label>
              {errors.trash && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.trash}
                </p>
              )}
              <select
                name="trash"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
                value={formData.trash}
                onChange={handleChange}
              >
                <option value="0">Chưa xóa</option>
                <option value="1">Đã xóa</option>
              </select>
            </div>

            {/* status */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Trạng thái
              </label>
              {errors.status && (
                <p className="text-red-600 text-sm font-medium">
                  {errors.status}
                </p>
              )}
              <select
                name="status"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="1">Hiển thị</option>
                <option value="0">Ẩn</option>
              </select>
            </div>
          </div>

          {/* Ngày ra mắt */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Ngày ra mắt:
            </label>
            {errors.launch_date && (
              <p className="text-red-600 text-sm font-medium">
                {errors.launch_date}
              </p>
            )}
            <input
              type="datetime-local"
              name="launch_date"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.launch_date}
              onChange={handleChange}
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Tag:
            </label>
            {errors.tag && (
              <p className="text-red-600 text-sm font-medium">{errors.tag}</p>
            )}
            <input
              type="text"
              name="tag"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập tag (phân cách bằng dấu phẩy)"
              value={formData.tag}
              onChange={handleChange}
            />
          </div>

          {/* Lượt xem */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Lượt xem:
            </label>
            {errors.view && (
              <p className="text-red-600 text-sm font-medium">{errors.view}</p>
            )}
            <input
              type="number"
              name="view"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Nhập số lượt xem"
              value={formData.view}
              onChange={handleChange}
            />
          </div>

          {/* Nút submit */}
          <div className="pt-4 flex gap-4 justify-end">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
