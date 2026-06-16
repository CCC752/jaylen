import { useParams, Link } from 'react-router';
import { destinations, categories } from '../data/destinations';
import { ArrowLeft, Check } from 'lucide-react';

export function DestinationDetail() {
  const { id } = useParams();
  const destination = destinations.find(d => d.id === id);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Không tìm thấy địa điểm</h2>
          <Link to="/" className="text-[var(--orange)] hover:underline">
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const category = categories.find(c => c.id === destination.category);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div 
        className="relative h-[60vh] bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${destination.imageUrl})`
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <span className="inline-block px-4 py-1 bg-[var(--orange)] rounded-full text-sm mb-4">
            Danh mục: {category?.label}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{destination.name}</h1>
          <p className="text-lg md:text-xl italic max-w-2xl">{destination.subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[var(--navy)] hover:text-[var(--orange)] mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold mb-2 text-[var(--navy)]">Thời điểm đẹp nhất</h3>
            <p className="text-sm text-gray-600">Quanh năm, tốt nhất từ tháng 3-5 và tháng 9-11</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold mb-2 text-[var(--navy)]">Lưu ý</h3>
            <p className="text-sm text-gray-600">{destination.notes}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold mb-2 text-[var(--navy)]">Điểm nổi bật</h3>
            <p className="text-sm text-gray-600">
              {destination.highlights.length} đặc điểm độc đáo
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4 text-[var(--navy)]">
            {destination.description}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            {destination.content}
          </p>

          {/* Highlights */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-[var(--navy)]">Điểm nổi bật</h3>
            <ul className="space-y-3">
              {destination.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Notes */}
          <div className="mt-8 p-4 bg-amber-50 border-l-4 border-[var(--orange)] rounded">
            <h3 className="font-semibold mb-2 text-[var(--navy)]">Lưu ý:</h3>
            <p className="text-sm text-gray-700">{destination.notes}</p>
          </div>
        </div>

        {/* Next Destination Button */}
        <div className="text-center">
          <Link
            to="/map"
            className="inline-block px-8 py-3 bg-[var(--orange)] text-white rounded-md hover:opacity-90 transition-opacity"
          >
            Xem trên bản đồ
          </Link>
        </div>
      </div>
    </div>
  );
}
