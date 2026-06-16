import { useState } from 'react';
import { destinations, categories } from '../data/destinations';
import { TravelCard } from '../components/TravelCard';

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredDestinations = selectedCategory === 'all'
    ? destinations
    : destinations.filter(d => d.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.4), rgba(29, 41, 81, 0.4)), url(https://images.unsplash.com/photo-1748102289186-f27325fbdc7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWxvbmclMjBiYXklMjBhZXJpYWwlMjB2aWV3fGVufDF8fHx8MTc4MTU0MDgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Du nghiệm Vịnh Hạ Long</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Vịnh Hạ Long, kỳ quan thiên nhiên thế giới tại Quảng Ninh, mê hoặc du khách bởi
            hàng nghìn hòn đảo đá vôi kỳ vĩ mọc lên từ mặt nước xanh ngọc bích.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-[var(--beige)] text-[var(--navy)] rounded-md hover:opacity-90 transition-opacity"
            >
              Khám phá ngay
            </button>
            <a
              href="/map"
              className="px-8 py-3 bg-[var(--orange)] text-white rounded-md hover:opacity-90 transition-opacity"
            >
              Xem bản đồ
            </a>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-2">
          Tiêu đề mục: Sáu lát cắt vẻ đẹp Vùng Tàu
        </h2>
        <div className="flex flex-wrap justify-center gap-3 my-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[var(--purple)] text-white'
                : 'bg-white text-[var(--navy)] border border-gray-300 hover:bg-gray-100'
            }`}
          >
            Tất cả
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-colors ${
                selectedCategory === category.id
                  ? 'bg-[var(--purple)] text-white'
                  : 'bg-white text-[var(--navy)] border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {filteredDestinations.map((destination) => (
            <TravelCard key={destination.id} destination={destination} />
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Không có địa điểm nào trong danh mục này.
          </div>
        )}
      </div>
    </div>
  );
}
