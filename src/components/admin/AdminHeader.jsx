"use client";
import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "@/context/AuthProvider";
import { logout } from "@/services/authService";
export default function AdminHeader() {
    const { user, setUser } = useContext(AuthContext);
      const handleLogout = () => {
          logout();
          setUser(null);
      };
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Admin Panel</h1>
        <h2 className="text-lg font-semibold text-slate-800">Tran Minh Duong</h2>
        <p className="text-xs text-slate-500">Quản lý cửa hàng</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-700">Xin chào, Admin</span>
        <Link 
          href="/" 
          className="px-3 py-1.5 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600 transition"
        >
          ← Quay về Shop
        </Link>
        <button onClick={handleLogout} className="px-3 py-1.5 bg-red-500 text-white rounded-md text-sm hover:bg-red-600">Đăng xuất</button>
      </div>
    </header>
  );
}
