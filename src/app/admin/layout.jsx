"use client";
import AdminHeader from "@/components/admin/AdminHeader";
import Sidebar from "@/components/admin/Sidebar";
import Footer from "@/components/shop/Footer";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";

export default function AdminLayout({ children }) {
  const { user, isLoading } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    // Chỉ check auth sau khi provider load xong user từ localStorage
    if (!isLoading) {
      if (!user || user.user_type !== "admin") {
        router.push("/"); // hoặc page "Không đủ quyền"
      }
    }
  }, [user, isLoading, router]);

  // Nếu đang load hoặc chưa login hoặc không phải admin → không render children
  if (isLoading || !user || user.user_type !== "admin") {
    return null; // hoặc <p>Loading...</p>
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AdminHeader />
      <div className="flex lg:gap-4 px-2 lg:px-6 py-4">
        <div className="w-full lg:w-72">
          <Sidebar />
        </div>
        <main className="w-full bg-white rounded-2xl shadow-sm p-4 lg:p-6">
          {children}
        </main>
      </div>
      <div className="px-2 lg:px-6">
        <Footer />
      </div>
    </div>
  );
}
 