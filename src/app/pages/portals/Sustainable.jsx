import { Link } from 'react-router';
import { ArrowLeft, Recycle, Sprout, HeartHandshake, Droplets } from 'lucide-react';

export function Sustainable() {
  const initiatives = [
    {
      icon: <Recycle size={32} className="text-emerald-600" />,
      title: 'Vịnh Hạ Long Không Rác Thải Nhựa',
      description: 'Chiến dịch giảm thiểu 100% rác thải nhựa dùng một lần trên các chuyến tàu du lịch. Khuyến khích du khách sử dụng bình nước cá nhân và túi tái sử dụng để bảo vệ hệ sinh thái biển.'
    },
    {
      icon: <Droplets size={32} className="text-emerald-600" />,
      title: 'Bảo Tồn Rạn San Hô & Nguồn Nước',
      description: 'Quy định nghiêm ngặt về việc xả thải của các du thuyền ngủ đêm. Tổ chức các đợt lặn thu gom rác dưới đáy biển và nhân giống phục hồi các rạn san hô quý hiếm.'
    },
    {
      icon: <HeartHandshake size={32} className="text-emerald-600" />,
      title: 'Ủng Hộ Cộng Đồng Địa Phương',
      description: 'Phát triển các tour du lịch dựa vào cộng đồng (Community-based tourism) tại các làng chài. Giúp ngư dân chuyển đổi sinh kế bền vững và giữ gìn văn hóa truyền thống.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[40vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(15, 61, 43, 0.7), rgba(15, 61, 43, 0.7)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <Sprout size={40} className="text-emerald-400" />
            Du Lịch Bền Vững
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            Chung tay bảo vệ Di sản thiên nhiên thế giới cho thế hệ mai sau bằng những hành động nhỏ nhất.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-emerald-800 hover:text-[var(--orange)] mb-10 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        {/* Intro */}
        <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-8 md:p-12 mb-12 text-center">
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">Du lịch không để lại dấu chân (Leave No Trace)</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-lg">
            Sự phát triển của du lịch mang lại nguồn thu lớn nhưng cũng đặt ra thách thức cho môi trường Vịnh Hạ Long. Chúng tôi tin rằng, mỗi du khách đều có thể trở thành một đại sứ môi trường, giúp duy trì màu xanh của kỳ quan này vĩnh cửu.
          </p>
        </div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {initiatives.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-emerald-900 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-white shadow-lg">
          <div className="mb-6 md:mb-0 md:pr-8">
            <h3 className="text-2xl font-bold mb-3">Bạn đã sẵn sàng cho một chuyến đi xanh?</h3>
            <p className="text-emerald-100">
              Đăng ký nhận cẩm nang "Du khách trách nhiệm" và các ưu đãi khi chọn dịch vụ du lịch sinh thái.
            </p>
          </div>
          <button className="whitespace-nowrap px-8 py-3 bg-[var(--orange)] text-white rounded-lg font-bold hover:bg-orange-600 transition-colors w-full md:w-auto">
            Nhận Cẩm Nang Ngay
          </button>
        </div>
      </div>
    </div>
  );
}