import { Link } from 'react-router';
import { ArrowLeft, Clock, Landmark, ScrollText } from 'lucide-react';

export function History() {
  const historyTimelines = [
    {
      period: 'Hậu kỳ đá cũ (Cách đây 18.000 - 7.000 năm)',
      title: 'Văn hóa Soi Nhụ',
      description: 'Dấu tích của những cư dân đầu tiên sinh sống tại Vịnh Hạ Long, chủ yếu tập trung trong các hang động núi đá vôi. Phương thức sống chính là hái lượm và đánh bắt nhuyễn thể.',
    },
    {
      period: 'Giữa đá mới (Cách đây 7.000 - 5.000 năm)',
      title: 'Văn hóa Cái Bèo',
      description: 'Giai đoạn chuyển tiếp quan trọng, cư dân bắt đầu tiến ra biển, biết chế tạo công cụ đá mài, làm gốm và có sự giao lưu văn hóa với các vùng lân cận.',
    },
    {
      period: 'Hậu kỳ đá mới (Cách đây 5.000 - 3.500 năm)',
      title: 'Văn hóa Hạ Long',
      description: 'Đỉnh cao của văn hóa tiền sử tại khu vực. Cư dân đã phát triển kỹ thuật chế tác đá tinh xảo, gốm xốp và có đời sống tâm linh phong phú.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.6), rgba(29, 41, 81, 0.6)), url('https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Lịch Sử Vịnh Hạ Long</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Hành trình hàng vạn năm kiến tạo địa chất và dấu ấn văn hóa của cư dân tiền sử vùng biển Đông Bắc.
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

        {/* Introduction Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[var(--beige)] rounded-full flex items-center justify-center mb-4 text-[var(--navy)]">
              <ScrollText size={24} />
            </div>
            <h3 className="text-lg font-bold text-[var(--navy)] mb-2">Truyền thuyết</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tên gọi "Hạ Long" gắn liền với truyền thuyết Rồng mẹ và Rồng con đáp xuống để giúp người Việt đánh giặc ngoại xâm.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[var(--beige)] rounded-full flex items-center justify-center mb-4 text-[var(--navy)]">
              <Clock size={24} />
            </div>
            <h3 className="text-lg font-bold text-[var(--navy)] mb-2">Kiến tạo địa chất</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Trải qua hơn 500 triệu năm với nhiều quá trình bào mòn, phong hóa tạo nên cảnh quan kỳ vĩ độc nhất vô nhị.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[var(--beige)] rounded-full flex items-center justify-center mb-4 text-[var(--navy)]">
              <Landmark size={24} />
            </div>
            <h3 className="text-lg font-bold text-[var(--navy)] mb-2">Di sản Thế giới</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Được UNESCO công nhận là Di sản Thiên nhiên Thế giới vào năm 1994 và năm 2000 nhờ giá trị thẩm mỹ và địa chất.
            </p>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-white rounded-2xl shadow-md p-8 md:p-12">
          <h2 className="text-3xl font-bold text-[var(--navy)] mb-10 text-center border-b pb-4">
            Các Giai Đoạn Văn Hóa Tiền Sử
          </h2>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
            {historyTimelines.map((item, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[var(--orange)] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl bg-gray-50 border border-gray-100 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md">
                  <div className="flex flex-col space-y-2">
                    <span className="text-sm font-semibold text-[var(--orange)]">{item.period}</span>
                    <h3 className="text-xl font-bold text-[var(--navy)]">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}