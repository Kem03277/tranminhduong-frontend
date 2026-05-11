"use client";
import { register } from "@/services/authService";
import { validateRegister, isEmpty } from "@/utils/validators";
import { useRouter } from "next/navigation";

import React, { useState } from "react";

export const RegisterForm = (props) => {
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm_password, setConfirm_password] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validateErrors = validateRegister({
      username,
      fullname,
      email,
      pass,
      confirm_password,
    });
    setErrors(validateErrors);
    if (!isEmpty(validateErrors)) return;
    // goi API đăng ký ở đây
    let data = {
      username: username,
      fullname: fullname,
      email: email,
      pass: pass,
    };
    try {
      setLoading(true);
      let res = await register(data);
      console.log(res);
      setSuccess("Register success");
      setTimeout(() => {
        router.push('/login');
      }, 2000);

    } catch (e) {
      setErrors({ message: e.data.error })
    }
    finally {
      setLoading(false);
    }
  };

  return (
  <div
    suppressHydrationWarning
    className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300"
  >
    {errors.message && (
      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3 mb-4">
        {errors.message}
      </p>
    )}
    {success && (
      <p className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-200 rounded p-3 mb-4">
        {success}
      </p>
    )}

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          👤 Tên người dùng
        </label>
        {errors.username && (
          <p className="text-sm text-red-500 mb-1">{errors.username}</p>
        )}
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập tên người dùng"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          📝 Họ và tên
        </label>
        {errors.fullname && (
          <p className="text-sm text-red-500 mb-1">{errors.fullname}</p>
        )}
        <input
          type="text"
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập họ và tên"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ✉️ Email
        </label>
        {errors.email && (
          <p className="text-sm text-red-500 mb-1">{errors.email}</p>
        )}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập email"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          🔐 Mật khẩu
        </label>
        {errors.pass && (
          <p className="text-sm text-red-500 mb-1">{errors.pass}</p>
        )}
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập mật khẩu"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          🔒 Xác nhận mật khẩu
        </label>
        {errors.confirm_password && (
          <p className="text-sm text-red-500 mb-1">
            {errors.confirm_password}
          </p>
        )}
        <input
          type="password"
          value={confirm_password}
          onChange={(e) => setConfirm_password(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập lại mật khẩu"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold py-3 px-6 hover:from-blue-600 hover:to-emerald-600 disabled:opacity-60 transition-all duration-300 shadow-md hover:shadow-lg mt-6 text-base tracking-wide hover:scale-[1.02] active:scale-95"
      >
        {loading ? "⏳ Đang kết nối..." : "🚀 Đăng Ký"}
      </button>
    </form>
  </div>
);
};

export default RegisterForm;
