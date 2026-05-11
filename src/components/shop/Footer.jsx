import React from 'react'
export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-100 border-t border-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-blue-600 mb-4">✨ Về Cửa Hàng</h3>
            <p className="text-gray-700 text-sm leading-6">
              Cửa hàng trực tuyến chuyên cung cấp các sản phẩm chất lượng cao, giá tốt nhất thị trường.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-blue-600 mb-4">📍 Thông Tin</h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li><a href="/pages" className="hover:text-blue-600 transition-colors">Trang thông tin</a></li>
              <li><a href="/posts" className="hover:text-blue-600 transition-colors">Bài viết</a></li>
              <li><a href="/contact" className="hover:text-blue-600 transition-colors">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-blue-600 mb-4">💬 Hỗ Trợ</h3>
            <p className="text-gray-700 text-sm">
              Email: support@shop.vn<br/>
              Điện thoại: (84) 123-456-789
            </p>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-600 text-sm">© 2026 Tran Minh Duong Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

