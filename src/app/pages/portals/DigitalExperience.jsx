import { Link } from 'react-router';
import { ArrowLeft, View, Camera, Video, Play, Maximize2 } from 'lucide-react';

export function DigitalExperience() {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80',
      title: 'Hòn Trống Mái',
      type: 'image'
    },
    {
      url: 'https://images.unsplash.com/photo-1590707400787-94cecb6a8554?auto=format&fit=crop&q=80',
      title: 'Bãi tắm Ti Tốp',
      type: 'image'
    },
    {
      url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80',
      title: 'Ẩm thực trên Du thuyền',
      type: 'image'
    },
    {
      url: 'https://images.unsplash.com/photo-1583248352195-d3a8e766edf2?auto=format&fit=crop&q=80',
      title: 'Nhịp sống Làng chài',
      type: 'image'
    },
    {
      url: 'https://images.unsplash.com/photo-1575986767340-5d17ae767ab0?auto=format&fit=crop&q=80',
      title: 'Hoàng hôn trên Vịnh',
      type: 'video'
    },
    {
      url: 'https://images.unsplash.com/photo-1643029891412-92f9a81a8c16?auto=format&fit=crop&q=80',
      title: 'Lòng hang Sửng Sốt',
      type: 'image'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a]"> {/* Sử dụng nền tối cho trang media để làm nổi bật hình ảnh */}
      {/* Hero Section */}
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 text-center text-white max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Trải Nghiệm Số</h1>
        <p className="text-gray-400 text-lg">
          Không gian triển lãm thực tế ảo và thư viện đa phương tiện, đưa vẻ đẹp của Di sản đến ngay trước mắt bạn.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-8 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* VR 360 Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <View size={28} className="text-[var(--orange)]" />
            <h2 className="text-2xl font-bold text-white">Thực Tế Ảo (VR 360°)</h2>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden group cursor-pointer border border-gray-800 shadow-2xl">
            {/* Giả lập khung nhìn 360 */}
            <div className="aspect-video w-full relative">
              <img 
                src="https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1600&q=80" 
                alt="VR 360 Vịnh Hạ Long" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center transition-background duration-300 group-hover:bg-black/20">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border border-white/50 group-hover:scale-110 transition-transform">
                  <Maximize2 size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-wider">Khám phá Đảo Ti Tốp 360°</h3>
                <p className="text-gray-200 mt-2">Nhấn để bắt đầu chuyến tham quan ảo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Media Gallery Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <Camera size={28} className="text-[var(--orange)]" />
              <h2 className="text-2xl font-bold text-white">Thư Viện Ký Sự</h2>
            </div>
            
            {/* Filter tags */}
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-[var(--orange)] text-white rounded-full text-sm font-medium">
                Tất cả
              </button>
              <button className="px-4 py-1.5 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-full text-sm font-medium transition-colors">
                Hình ảnh
              </button>
              <button className="px-4 py-1.5 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-full text-sm font-medium transition-colors">
                Video
              </button>
            </div>
          </div>

          {/* Grid Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((media, index) => (
              <div key={index} className="relative rounded-xl overflow-hidden group aspect-square bg-gray-900 cursor-pointer">
                <img 
                  src={media.url} 
                  alt={media.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {media.type === 'video' ? (
                    <div className="w-10 h-10 bg-[var(--orange)] rounded-full flex items-center justify-center mb-3">
                      <Play size={18} className="text-white ml-1" />
                    </div>
                  ) : (
                    <Camera size={20} className="text-gray-300 mb-3" />
                  )}
                  <h3 className="text-lg font-bold text-white">{media.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors border border-gray-700">
              Tải thêm ảnh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}