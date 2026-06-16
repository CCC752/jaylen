import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[var(--navy)] mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Không tìm thấy trang</h2>
        <p className="text-gray-600 mb-8">Trang bạn đang tìm kiếm không tồn tại.</p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-[var(--orange)] text-white rounded-md hover:opacity-90 transition-opacity"
        >
          Quay về trang chủ
        </Link>
      </div>
    </div>
  );
}
