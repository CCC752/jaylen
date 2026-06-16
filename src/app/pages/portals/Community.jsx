import { Link } from 'react-router';
import { ArrowLeft, MessageSquare, Star, ThumbsUp, User, PenSquare } from 'lucide-react';

export function Community() {
  const reviews = [
    {
      id: 1,
      author: 'Nguyễn Thị Hương',
      rating: 5,
      date: '12/05/2026',
      content: 'Trải nghiệm ngủ đêm trên du thuyền thực sự tuyệt vời. Gia đình mình đã có những kỷ niệm khó quên. Nhân viên nhiệt tình, đồ ăn ngon và phong cảnh bình minh trên vịnh thì không bút nào tả xiết.',
      likes: 24
    },
    {
      id: 2,
      author: 'Trần Văn Nam',
      rating: 5,
      date: '08/05/2026',
      content: 'Hang Sửng Sốt rất rộng và đẹp, đúng như tên gọi. Tuy nhiên lúc leo lên hơi mệt với người lớn tuổi. Các bạn đi nhớ mang giày thể thao và nước uống nhé. Nhìn chung tổ chức tour rất chuyên nghiệp.',
      likes: 15
    },
    {
      id: 3,
      author: 'Leila Smith',
      rating: 4,
      date: '01/05/2026',
      content: 'Chèo kayak qua Hang Luồn là hoạt động tôi thích nhất. Nước biển trong xanh và những chú khỉ trên vách núi rất đáng yêu. Sẽ giới thiệu cho bạn bè khi về nước!',
      likes: 42
    }
  ];

  const forumTopics = [
    {
      title: 'Kinh nghiệm đặt phòng khách sạn khu Bãi Cháy giá tốt?',
      author: 'Hoàng Anh',
      replies: 12,
      category: 'Hỏi đáp'
    },
    {
      title: 'Tìm 2 bạn nữ ghép tour thăm vịnh tuyến 2 ngày 20/06',
      author: 'Mai Linh',
      replies: 5,
      category: 'Tìm bạn đồng hành'
    },
    {
      title: 'Review chi tiết chuyến đi Hạ Long 3 ngày 2 đêm tự túc',
      author: 'Phạm Kiên',
      replies: 38,
      category: 'Kinh nghiệm du lịch'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-[40vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(29, 41, 81, 0.7), rgba(29, 41, 81, 0.7)), url('https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80')`
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cộng Đồng Xê Dịch</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Nơi giao lưu, chia sẻ kinh nghiệm và lưu giữ những kỷ niệm đẹp về chuyến đi Hạ Long của bạn.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[var(--navy)] hover:text-[var(--orange)] mb-10 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Quay về trang chủ
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Reviews */}
          <div className="w-full lg:w-2/3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[var(--navy)]">Góc Nhìn Du Khách</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-[var(--orange)] text-white rounded-lg hover:bg-orange-600 transition-colors font-medium text-sm">
                <PenSquare size={16} />
                Viết đánh giá
              </button>
            </div>

            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                        <User size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-[var(--navy)]">{review.author}</h3>
                        <p className="text-xs text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                    {review.content}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <button className="flex items-center gap-1.5 hover:text-[var(--orange)] transition-colors">
                      <ThumbsUp size={16} />
                      <span>Hữu ích ({review.likes})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <button className="text-[var(--navy)] font-medium hover:text-[var(--orange)] transition-colors">
                Xem tất cả đánh giá →
              </button>
            </div>
          </div>

          {/* Right Column: Forum */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <MessageSquare size={24} className="text-[var(--orange)]" />
                <h2 className="text-xl font-bold text-[var(--navy)]">Diễn Đàn Chia Sẻ</h2>
              </div>

              <div className="space-y-5">
                {forumTopics.map((topic, index) => (
                  <div key={index} className="group cursor-pointer">
                    <span className="inline-block px-2 py-1 bg-blue-50 text-[var(--navy)] text-xs font-semibold rounded mb-2">
                      {topic.category}
                    </span>
                    <h3 className="font-bold text-gray-800 group-hover:text-[var(--orange)] transition-colors leading-tight mb-2 text-sm">
                      {topic.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Đăng bởi: {topic.author}</span>
                      <span>{topic.replies} bình luận</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 py-3 border-2 border-[var(--navy)] text-[var(--navy)] rounded-lg font-bold hover:bg-[var(--navy)] hover:text-white transition-colors">
                Tham gia thảo luận
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}