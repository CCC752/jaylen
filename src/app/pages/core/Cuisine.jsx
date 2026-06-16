import { Link } from 'react-router';
import { ArrowLeft, Fish, Utensils, Flame } from 'lucide-react';

export function Cuisine() {
  const dishes = [
    {
      name: 'Chả Mực Giã Tay',
      description: 'Món ăn mang tính biểu tượng của Hạ Long. Mực được giã nhuyễn bằng tay, nặn thành từng miếng tròn rồi chiên vàng ruộm, dai giòn sần sật, tỏa mùi thơm nức mũi.',
      image: 'https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&q=80',
      icon: <Utensils className="text-[var(--orange)]" size={24} />
    },
    {
      name: 'Ngán Biển',
      description: 'Hải sản có hình dáng giống con ngao nhưng to hơn, rất giàu dinh dưỡng. Có thể chế biến thành nhiều món như: ngán hấp, ngán nướng, cháo ngán hay rượu ngán.',
      image: 'https://images.unsplash.com/photo-1559742811-822873691fc8?auto=format&fit=crop&q=80',
      icon: <Fish className="text-[var(--orange)]" size={24} />
    },
    {
      name: 'Sá Sùng',
      description: 'Đặc sản vô cùng quý hiếm và đắt đỏ. Sá sùng tươi xào tỏi hay sá sùng khô nướng uống bia đều là những tuyệt phẩm ẩm thực không thể bỏ qua khi tới vùng biển này.',
      image: 'https://images.unsplash.com/photo-1599084942896-675e729a98ef?auto=format&fit=crop&q=80',
      icon: <Flame className="text-[var(--orange)]" size={24} />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.7), rgba(29, 41, 81, 0.7)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ẩm Thực Biển Cả</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Hương vị mặn mòi của biển Đông Bắc kết tinh trong từng món hải sản tươi ngon, độc đáo.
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

        {/* Intro text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-[var(--navy)] mb-6">Món Quà Từ Đại Dương</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Đến với Vịnh Hạ Long, du khách không chỉ bị chinh phục bởi cảnh quan thiên nhiên kỳ vĩ mà còn bị níu chân bởi nền ẩm thực địa phương đặc sắc. Nguồn hải sản phong phú, tươi rói được chế biến theo công thức truyền thống đậm đà bản sắc vùng biển.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md">
                  {dish.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--navy)] mb-3">{dish.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Seafood market call to action */}
        <div className="mt-16 bg-[var(--navy)] rounded-2xl p-8 md:p-12 text-center text-white shadow-md">
          <h3 className="text-2xl font-bold mb-4">Trải nghiệm Chợ Cá Sớm Mai</h3>
          <p className="max-w-2xl mx-auto mb-8 text-gray-300">
            Hãy thử một lần thức dậy thật sớm, ghé thăm bến cá Hòn Gai để tự tay chọn lựa những mẻ tôm, cua, cá vừa được ngư dân đánh bắt mang về ngay khi tàu cập bến.
          </p>
          <button className="px-8 py-3 bg-[var(--orange)] text-white rounded-full font-medium hover:bg-orange-700 transition-colors">
            Xem cẩm nang mua sắm
          </button>
        </div>
      </div>
    </div>
  );
}