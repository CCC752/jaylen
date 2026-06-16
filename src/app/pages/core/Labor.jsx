import { Link } from 'react-router';
import { ArrowLeft, Anchor, Navigation, HeartHandshake } from 'lucide-react';

export function Labor() {
  const laborRoles = [
    {
      icon: <Anchor size={32} className="text-[var(--orange)]" />,
      title: 'Ngư Dân Bám Biển',
      description: 'Họ là những người con của biển cả, thế hệ này nối tiếp thế hệ kia bám trụ trên sóng nước. Nụ cười sạm nắng gió và đôi bàn tay chai sạn của họ là minh chứng cho một sức sống mãnh liệt, kiên cường trước thiên nhiên.',
      image: 'https://images.unsplash.com/photo-1583248352195-d3a8e766edf2?auto=format&fit=crop&q=80'
    },
    {
      icon: <Navigation size={32} className="text-[var(--orange)]" />,
      title: 'Người Chèo Đò Thầm Lặng',
      description: 'Tại các khu vực như Ba Hang hay Hang Luồn, hình ảnh những cô, những chị lái đò áo bà ba, nón lá thoăn thoắt khua mái chèo đưa du khách luồn lách qua các hang động đá vôi đã trở thành một biểu tượng đẹp của du lịch Hạ Long.',
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80'
    },
    {
      icon: <HeartHandshake size={32} className="text-[var(--orange)]" />,
      title: 'Người Bảo Vệ Di Sản',
      description: 'Phía sau vẻ đẹp sạch sẽ, nguyên sơ của Vịnh Hạ Long là mồ hôi của những công nhân vệ sinh môi trường biển, những kiểm lâm viên ngày đêm canh gác rừng ngập mặn và bảo tồn rạn san hô.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.7), rgba(29, 41, 81, 0.7)), url('https://images.unsplash.com/photo-1590417936113-1b913612d7c0?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Vẻ Đẹp Lao Động</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Khám phá nhịp điệu cuộc sống và nét đẹp mộc mạc của những con người làm nên sức sống cho vùng Di sản.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[var(--navy)] hover:text-[var(--orange)] mb-10 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* Intro Highlight */}
        <div className="bg-[var(--navy)] rounded-2xl p-8 md:p-12 mb-16 text-white text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6 text-[var(--beige)]">Hòa Quyện Giữa Con Người & Thiên Nhiên</h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto text-lg">
              Nếu những dãy núi đá vôi tạo nên "vóc dáng" của Hạ Long, thì con người và nhịp sống lao động nơi đây chính là "linh hồn" của vùng vịnh. Sự mộc mạc, chất phác và hiếu khách của người dân vùng biển Quảng Ninh luôn để lại ấn tượng sâu sắc trong lòng du khách.
            </p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--orange)] opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {laborRoles.map((role, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow flex flex-col">
              <div className="h-56 overflow-hidden">
                <img 
                  src={role.image} 
                  alt={role.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center shrink-0">
                    {role.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--navy)]">{role.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed flex-1">
                  {role.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}