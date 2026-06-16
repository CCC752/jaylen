import { Link } from 'react-router';
import { ArrowLeft, Anchor, Music, Users } from 'lucide-react';

export function Culture() {
  const culturalFeatures = [
    {
      icon: <Anchor size={32} className="text-[var(--orange)]" />,
      title: 'Văn hóa Làng chài',
      description: 'Hàng thế kỷ qua, những làng chài nổi như Cửa Vạn, Vông Viêng, Ba Hang đã tạo nên một cộng đồng cư dân sống hoàn toàn trên mặt nước. Họ sở hữu tri thức dân gian phong phú về đi biển, dự báo thời tiết và đánh bắt hải sản.'
    },
    {
      icon: <Music size={32} className="text-[var(--orange)]" />,
      title: 'Hát Giao duyên (Hát Đúm)',
      description: 'Đây là hình thức sinh hoạt văn hóa tinh thần đặc sắc của ngư dân Hạ Long. Những câu hát đối đáp giao duyên được cất lên trên những chiếc thuyền nan bồng bềnh là cách họ trao gửi tình cảm và làm vơi đi nhọc nhằn.'
    },
    {
      icon: <Users size={32} className="text-[var(--orange)]" />,
      title: 'Lễ hội Đền Bà Men',
      description: 'Một tín ngưỡng thờ mẫu đặc trưng của cư dân vùng vịnh. Lễ hội là dịp để ngư dân tạ ơn biển cả, cầu mong mưa thuận gió hòa, sóng yên biển lặng và những chuyến ra khơi tôm cá đầy khoang.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.6), rgba(29, 41, 81, 0.6)), url('https://images.unsplash.com/photo-1660562925534-3f6948ac654f?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Văn Hóa Biển Cả</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Khám phá nhịp sống bồng bềnh và những nét đẹp tâm linh, tín ngưỡng của những người con sinh ra từ sóng nước.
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

        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-100">
          <h2 className="text-2xl font-bold text-[var(--navy)] mb-4 border-l-4 border-[var(--orange)] pl-4">
            Hồn Cốt Của Vịnh Xanh
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Văn hóa Vịnh Hạ Long không nằm trong những công trình kiến trúc đồ sộ trên đất liền, mà khắc sâu trong nếp sống, tiếng hát và những chiếc thuyền nan dập dềnh trên sóng. Đó là một nền "văn hóa biển" độc đáo, nơi con người học cách nương tựa, tôn trọng và hòa hợp tuyệt đối với thiên nhiên hùng vĩ.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {culturalFeatures.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[var(--beige)] rounded-full flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}