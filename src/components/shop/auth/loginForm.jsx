"use client";
import { AuthContext } from "@/context/AuthProvider";
import { login } from "@/services/authService";
import { validateLogin, isEmpty } from "@/utils/validators";
import { useRouter } from "next/navigation";
import React, { useContext, useState } from "react";

export const LoginForm = (props) => {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const { user, setUser } = useContext(AuthContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validateErrors = validateLogin({
      username,
      pass,
    });
    setErrors(validateErrors);
    if (!isEmpty(validateErrors)) return;
    // goi API đăng nhập ở đây
    let data = {
      username: username,
      pass: pass,
    };
    try {
      setLoading(true);
      let res = await login(data);
      console.log(res);
      setSuccess("Login success");
      setUser(res.user);
      setTimeout(() => {
        if (res.user.user_type == "admin") {
          router.push("/admin");
        } else {
          router.push("/");
        }
      }, 2000);

    } catch (e) {
      setErrors({ message: e.data.error })
    }
    finally {
      setLoading(false);
    }
  };

return (
  <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300">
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

    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          👤 Tên đăng nhập
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập tên đăng nhập"
        />
        {errors.username && (
          <p className="mt-2 text-sm text-red-500">{errors.username}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          🔐 Mật khẩu
        </label>
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          placeholder="Nhập mật khẩu"
        />
        {errors.pass && (
          <p className="mt-2 text-sm text-red-500">{errors.pass}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold py-3 px-6 hover:from-blue-600 hover:to-emerald-600 disabled:opacity-60 transition-all duration-300 shadow-md hover:shadow-lg mt-6 text-base tracking-wide hover:scale-[1.02] active:scale-95"
      >
        {loading ? "⏳ Đang kết nối..." : "🚀 Đăng Nhập"}
      </button>
    </form>
  </div>
);
};

export default LoginForm;
