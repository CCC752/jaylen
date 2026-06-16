import { Link } from 'react-router';
import { ArrowLeft, Mountain, Waves, Leaf } from 'lucide-react';

export function Nature() {
  const naturalWonders = [
    {
      icon: <Mountain size={32} className="text-[var(--orange)]" />,
      title: 'Hệ thống Đảo Đá Vôi',
      description: 'Hạ Long sở hữu gần 2.000 hòn đảo lớn nhỏ, phần lớn là đảo đá vôi trải qua quá trình phong hóa hàng triệu năm (Karst). Những hình thù kỳ lạ như Hòn Trống Mái, Hòn Đỉnh Hương đã trở thành biểu tượng kinh điển của vùng vịnh.'
    },
    {
      icon: <Waves size={32} className="text-[var(--orange)]" />,
      title: 'Tuyệt tác Hang Động',
      description: 'Ẩn sâu bên trong các dãy núi đá vôi là những hang động kỳ vĩ như Hang Sửng Sốt, Động Thiên Cung, Đầu Gỗ. Hệ thống thạch nhũ và măng đá ở đây lấp lánh như pha lê, mang muôn hình vạn trạng đầy mê hoặc.'
    },
    {
      icon: <Leaf size={32} className="text-[var(--orange)]" />,
      title: 'Đa Dạng Sinh Học',
      description: 'Không chỉ có đá và nước, Hạ Long còn là nơi trú ngụ của hàng ngàn loài động thực vật, trong đó có nhiều loài đặc hữu quý hiếm. Từ hệ sinh thái rừng ngập mặn, rạn san hô cho đến thảm thực vật trên các đảo đá vôi.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.4), rgba(29, 41, 81, 0.6)), url('https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tuyệt Tác Thiên Nhiên</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Chiêm ngưỡng món quà vô giá mà tạo hóa đã ban tặng, nơi đá, nước và bầu trời hòa quyện thành một bức tranh thủy mặc khổng lồ.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[var(--navy)] hover:text-[var(--orange)] mb-10 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* Highlight Image Section */}
        <div className="flex flex-col md:flex-row gap-8 items-center mb-16 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1643029891412-92f9a81a8c16?auto=format&fit=crop&q=80" 
              alt="Cảnh quan đá vôi Vịnh Hạ Long" 
              className="rounded-xl object-cover w-full h-[300px] shadow-md"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            <span className="text-[var(--orange)] font-semibold text-sm uppercase tracking-wider">Di sản kép của thế giới</span>
            <h2 className="text-3xl font-bold text-[var(--navy)]">Sự kỳ vĩ vượt thời gian</h2>
            <p className="text-gray-600 leading-relaxed">
              Giá trị ngoại hạng toàn cầu của Vịnh Hạ Long được khẳng định qua hai tiêu chí: cảnh quan thẩm mỹ và địa chất, địa mạo. Sự hiện diện của cảnh quan Karst trong giai đoạn trưởng thành trên một diện tích ngập nước mênh mông chính là điều làm nên sự độc tôn của nơi này.
            </p>
          </div>
        </div>

        {/* Wonders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {naturalWonders.map((wonder, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                {wonder.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">{wonder.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {wonder.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}