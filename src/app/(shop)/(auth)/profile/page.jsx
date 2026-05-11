"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Loading from "@/components/common/loading";
import { me, updateProfile } from "@/services/authService";
import { isEmpty } from "@/utils/validators";

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    user_id: "",
    username: "",
    fullname: "",
    email: "",
    avatar: "",
    user_type: "user",
  });

  // Fetch user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await me();
        const safeString = (value) => value ?? "";
        setFormData({
          user_id: data.user_id ?? "",
          username: safeString(data.username),
          fullname: safeString(data.fullname),
          email: safeString(data.email),
          avatar: safeString(data.avatar),
          user_type: data.user_type ?? "user",
        });
      } catch (e) {
        setErrors({
          message:
            e.data?.error || e.message || "Lấy thông tin profile thất bại",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUploadSuccess = (fileName) => {
    setFormData((prev) => ({
      ...prev,
      avatar: fileName,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (isEmpty(formData.fullname?.trim())) {
      setErrors({ message: "Vui lòng nhập họ tên" });
      return;
    }

    if (isEmpty(formData.email?.trim())) {
      setErrors({ message: "Vui lòng nhập email" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrors({ message: "Email không hợp lệ" });
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      const updateData = {
        fullname: formData.fullname,
        email: formData.email,
        avatar: formData.avatar,
      };
      await updateProfile(updateData);
      setSuccess("Cập nhật thông tin thành công!");
      // Update localStorage
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          fullname: formData.fullname,
          email: formData.email,
          avatar: formData.avatar,
        }),
      );
      setTimeout(() => setSuccess(""), 3000);
    } catch (e) {
      setErrors({
        message: e.data?.error || "Cập nhật thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading && !formData.user_id) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loading />
      </div>
    );
  }

  const isAdmin = formData.user_type === "admin" || formData.user_type === "1";

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Hồ Sơ Cá Nhân</h1>
            <p className="text-blue-100">{isAdmin ? "Admin" : "User"}</p>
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

            {/* User Type (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Loại Tài Khoản
              </label>
              <input
                type="text"
                value={isAdmin ? "Admin" : "User"}
                disabled
                className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500"
              />
            </div>

            {/* Username (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tên Đăng Nhập
              </label>
              <input
                type="text"
                value={formData.username || ""}
                disabled
                className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500"
              />
            </div>
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Họ Tên *
              </label>
              <input
                type="text"
                name="fullname"
                value={formData.fullname || ""}
                onChange={handleChange}
                placeholder="Nhập họ tên"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                placeholder="Nhập email"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            {/* Buttons */}
            <div className="border-t pt-6 flex gap-4 justify-between">
              <button
                type="button"
                onClick={() => router.push("/change-password")}
                className="px-6 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition"
              >
                Đổi Mật Khẩu
              </button>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-6 py-2 bg-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-400 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? "Đang cập nhật..." : "Lưu Thay Đổi"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
