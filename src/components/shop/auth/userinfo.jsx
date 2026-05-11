"use client";
import React from "react";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { logout } from "@/services/authService";
export default function Userinfo() {
  const { user, setUser } = useContext(AuthContext);
    const handleLogout = () => {
        logout();
        setUser(null);
    };

  return (
    <div className="flex items-center space-x-4">
      {!user ? (
        <Link
          href="/login"
          className="px-3 py-1 rounded hover:bg-blue-100 hover:text-blue-800 transition-colors"
        >
          Login
        </Link>
      ) : (
        <>
          <Link
            href="/profile"
            className="flex items-center gap-2 px-3 py-1 rounded bg-slate-100 border border-slate-200 hover:bg-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
          >
            <span className="text-sm font-medium text-slate-700">
              {user.fullname || user.username}
            </span>
          </Link>
          {(user.user_type === "admin" ) && (
            <Link
              href="/admin"
              className="px-3 py-1 rounded bg-orange-100 text-orange-700 hover:bg-orange-200 hover:text-orange-800 transition-colors font-medium"
            >
              Admin
            </Link>
          )}
          <button onClick={handleLogout}
            className="px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 hover:text-red-800 transition-colors"
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}
