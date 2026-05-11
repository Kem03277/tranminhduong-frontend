"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { changePassword } from "@/services/authService";
import { isEmpty } from "@/utils/validators";

export default function ChangePasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");

    // Validation
    if (isEmpty(formData.oldPass)) {
      setErrors({ message: "Vui lòng nhập mật khẩu cũ" });
      return;
    }

    if (isEmpty(formData.newPass)) {
      setErrors({ message: "Vui lòng nhập mật khẩu mới" });
      return;
    }

    if (formData.newPass.length < 6) {
      setErrors({ message: "Mật khẩu mới phải có ít nhất 6 ký tự" });
      return;
    }

    
    if (formData.newPass !== formData.confirmPass) {
      setErrors({ message: "Mật khẩu mới không khớp" });
      return;
    }

    if (formData.oldPass === formData.newPass) {
      setErrors({ message: "Mật khẩu mới không được giống mật khẩu cũ" });
      return;
    }

    try {
      setLoading(true);
      await changePassword({
        oldPass: formData.oldPass,
        newPass: formData.newPass,
      });
      setSuccess("Đổi mật khẩu thành công!");
      setFormData({
        oldPass: "",
        newPass: "",
        confirmPass: "",
      });
      setTimeout(() => {
        router.push("/profile");
      }, 2000);
    } catch (e) {
      setErrors({
        message: e.data?.error || "Đổi mật khẩu thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-8 text-white">
            <h1 className="text-3xl font-bold">Đổi Mật Khẩu</h1>
            <p className="text-blue-100 mt-2">Cập nhật mật khẩu tài khoản của bạn</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Messages */}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-700 font-semibold">{success}</p>
              </div>
            )}
            {errors.message && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 font-semibold">{errors.message}</p>
              </div>
            )}

            {/* Old Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Mật Khẩu Cũ *
              </label>
              <input
                type="password"
                name="oldPass"
                value={formData.oldPass}
                onChange={handleChange}
                placeholder="Nhập mật khẩu cũ"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Mật Khẩu Mới *
              </label>
              <input
                type="password"
                name="newPass"
                value={formData.newPass}
                onChange={handleChange}
                placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Xác Nhận Mật Khẩu *
              </label>
              <input
                type="password"
                name="confirmPass"
                value={formData.confirmPass}
                onChange={handleChange}
                placeholder="Nhập lại mật khẩu mới"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              
            </div>

            
            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-2 bg-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-400 transition"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? "Đang xử lý..." : "Đổi Mật Khẩu"}
              </button>
            </div>
          </form>
        </div>

        {/* Back to Profile Link */}
        <div className="text-center mt-6">
          <button
            onClick={() => router.push("/profile")}
            className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
          >
            ← Quay lại hồ sơ
          </button>
        </div>
      </div>
    </div>
  );
}
