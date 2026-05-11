import React from 'react'
import RegisterForm from '@/components/shop/auth/registerForm'
import Link from 'next/link'

export default function page() {
  return (
    <div className="min-h-[80vh] bg-slate-50 flex flex-col items-center justify-center py-10 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-4 flex-wrap mb-4">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">✨ Đăng Ký</h1>
            <Link href="/login">
              <button className="rounded-lg bg-blue-600 text-white font-bold py-2 px-4 hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg text-sm">
                🔐 Đăng Nhập
              </button>
            </Link>
          </div>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
