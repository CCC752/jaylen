import { Link } from 'react-router';
import { ArrowLeft, CloudSun, Map, Bus, Info, ChevronRight } from 'lucide-react';

export function Utilities() {
  const faqs = [
    {
      question: 'Thời điểm lý tưởng nhất để du lịch Vịnh Hạ Long?',
      answer: 'Thời điểm tuyệt vời nhất là vào mùa thu (tháng 9 đến tháng 11) hoặc mùa xuân (tháng 3 đến tháng 5). Lúc này thời tiết mát mẻ, ít sương mù, nắng đẹp, rất thích hợp cho các hoạt động tắm biển và chèo thuyền Kayak.'
    },
    {
      question: 'Tôi nên mua vé tham quan và thuê tàu ở đâu?',
      answer: 'Để đảm bảo an toàn và giá cả niêm yết, bạn nên mua vé trực tiếp tại 2 cảng chính: Cảng tàu khách quốc tế Tuần Châu hoặc Cảng tàu khách quốc tế Hạ Long (Bãi Cháy). Tránh mua qua cò mồi dọc đường.'
    },
    {
      question: 'Quy định về rác thải nhựa trên Vịnh như thế nào?',
      answer: 'Để bảo vệ Di sản, Vịnh Hạ Long áp dụng quy định "Không rác thải nhựa". Du khách tuyệt đối không mang chai nhựa dùng 1 lần, hộp xốp, túi nilon lên tàu tham quan. Vui lòng sử dụng bình nước cá nhân hoặc mua đồ uống đựng trong chai thủy tinh/lon nhôm trên tàu.'
    },
    {
      question: 'Trẻ em và người cao tuổi có phù hợp đi thuyền thăm vịnh không?',
      answer: 'Hoàn toàn phù hợp. Các tàu tham quan hiện nay đều rất lớn, an toàn và chạy êm. Tuy nhiên, đối với người cao tuổi hoặc trẻ nhỏ, bạn nên chọn các tuyến ít phải leo trèo (như tránh tuyến có Hang Sửng Sốt hay Đảo Ti Tốp nếu sức khỏe không cho phép).'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[40vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.7), rgba(29, 41, 81, 0.7)), url('https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cẩm Nang & Tiện Ích</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Mọi thông tin bạn cần biết để có một chuyến khám phá Vịnh Hạ Long trọn vẹn, an toàn và suôn sẻ.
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

        {/* Quick Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Weather Widget */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <CloudSun size={24} />
              </div>
              <h2 className="text-xl font-bold text-[var(--navy)]">Thời Tiết Hôm Nay</h2>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-4xl font-bold text-gray-800">28°C</p>
                <p className="text-gray-500">Nắng nhẹ, gió Nam</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Độ ẩm: 75%</p>
                <p className="text-sm text-[var(--orange)] font-medium mt-1">Lý tưởng để ra khơi</p>
              </div>
            </div>
          </div>

          {/* Map Link */}
          <Link to="/map" className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
                <Map size={24} />
              </div>
              <h2 className="text-xl font-bold text-[var(--navy)]">Bản Đồ Tuyến Đi</h2>
            </div>
            <p className="text-gray-600 mb-4">Định vị các điểm tham quan, cảng tàu và tiện ích xung quanh khu vực vịnh.</p>
            <div className="text-[var(--orange)] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              Mở bản đồ tương tác <ChevronRight size={18} />
            </div>
          </Link>

          {/* Transport Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-50 rounded-lg text-[var(--orange)]">
                <Bus size={24} />
              </div>
              <h2 className="text-xl font-bold text-[var(--navy)]">Cách Di Chuyển</h2>
            </div>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex justify-between border-b pb-2">
                <span>Từ Hà Nội:</span> <strong>Cao tốc (2.5 giờ)</strong>
              </li>
              <li className="flex justify-between border-b pb-2">
                <span>Từ Hải Phòng:</span> <strong>Cao tốc (45 phút)</strong>
              </li>
              <li className="flex justify-between">
                <span>Sân bay gần nhất:</span> <strong>Vân Đồn (60km)</strong>
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <Info size={28} className="text-[var(--orange)]" />
            <h2 className="text-3xl font-bold text-[var(--navy)]">Câu Hỏi Thường Gặp (FAQ)</h2>
          </div>
          
          <div className="grid gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-[var(--navy)] mb-3 flex items-start gap-2">
                  <span className="text-[var(--orange)]">Q:</span> 
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed ml-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}