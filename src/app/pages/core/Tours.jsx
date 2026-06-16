import { useState, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Clock, MapPin, Star, Ship, PlaneTakeoff } from 'lucide-react';
import { TourBookingForm } from '../../components/blocks/TourBookingForm'; // Import Form

export function Tours() {
  // Quản lý trạng thái tour đang được chọn
  const [selectedTour, setSelectedTour] = useState("Tour Vịnh Hạ Long (Tùy chọn)");
  
  // Tạo tham chiếu đến Form để cuộn trang xuống
  const bookingFormRef = useRef(null);

  const handleBookClick = (tourName) => {
    setSelectedTour(tourName);
    // Cuộn mượt mà xuống khu vực chứa Form
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tours = [
    {
      id: 'tuyen-1',
      title: 'Tuyến 1: Tuyệt tác hang động & bãi tắm',
      type: 'Tour trong ngày',
      duration: '4 - 5 tiếng',
      route: 'Cảng tàu - Động Thiên Cung - Đầu Gỗ - Đỉnh Hương - Trống Mái',
      price: 'Từ 290.000đ',
      rating: 4.8,
      reviews: 1240,
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80',
      icon: <Ship size={20} className="text-[var(--orange)]" />
    },
    {
      id: 'cruise-2d1n',
      title: 'Du thuyền 5 sao: Nghỉ dưỡng trên vịnh',
      type: 'Ngủ đêm trên vịnh',
      duration: '2 Ngày 1 Đêm',
      route: 'Hạ Long - Vịnh Lan Hạ - Trải nghiệm chèo Kayak - Câu mực đêm',
      price: 'Từ 2.500.000đ',
      rating: 5.0,
      reviews: 856,
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&q=80',
      icon: <Star size={20} className="text-[var(--orange)]" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.6), rgba(29, 41, 81, 0.6)), url('https://images.unsplash.com/photo-1575986767340-5d17ae767ab0?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Khám Phá Hành Trình</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Lựa chọn chuyến đi hoàn hảo của riêng bạn để trực tiếp cảm nhận vẻ đẹp của Di sản thiên nhiên thế giới.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[var(--navy)] hover:text-[var(--orange)] mb-10 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* Danh sách Tour */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row hover:shadow-lg transition-all group">
              <div className="sm:w-2/5 h-60 sm:h-auto overflow-hidden relative">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[var(--navy)] flex items-center gap-1 shadow-sm">
                  {tour.icon}
                  {tour.type}
                </div>
              </div>

              <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[var(--navy)] mb-2 line-clamp-2">{tour.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-4">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-gray-800">{tour.rating}</span>
                    <span>({tour.reviews} đánh giá)</span>
                  </div>
                  <div className="space-y-3 mb-6 text-sm text-gray-600">
                    <div className="flex items-start gap-2">
                      <Clock size={16} className="shrink-0 mt-0.5 text-[var(--orange)]" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="shrink-0 mt-0.5 text-[var(--orange)]" />
                      <span className="line-clamp-2">{tour.route}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-end justify-between border-t border-gray-100 pt-4 mt-auto">
                  <div>
                    <span className="block text-xs text-gray-500 mb-1">Chỉ từ</span>
                    <span className="text-lg font-bold text-[var(--orange)]">{tour.price}</span>
                  </div>
                  {/* Nút kích hoạt điền form */}
                  <button 
                    onClick={() => handleBookClick(tour.title)}
                    className="px-5 py-2 bg-[var(--orange)] hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Đặt ngay
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form Đặt Tour được nhúng bên dưới danh sách */}
        <div ref={bookingFormRef} className="max-w-3xl mx-auto pt-8">
          <TourBookingForm tourName={selectedTour} />
        </div>

      </div>
    </div>
  );
}