import { useState } from 'react';
import { Calendar, Users, Phone, User, Mail, Send } from 'lucide-react';

export function TourBookingForm({ tourName = "Tour Vịnh Hạ Long" }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    adults: 1,
    children: 0,
    note: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ở đây bạn sẽ gọi API để gửi data lên server
    console.log('Dữ liệu đặt tour:', formData);
    alert('Cảm ơn bạn đã đặt tour! Chuyên viên tư vấn sẽ liên hệ với bạn trong ít phút.');
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[var(--navy)] mb-2">Đặt vé / Yêu cầu tư vấn</h3>
        <p className="text-sm text-gray-500">Cho chuyến đi: <strong className="text-[var(--orange)]">{tourName}</strong></p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Thông tin liên hệ */}
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <User size={18} />
            </div>
            <input
              type="text"
              name="fullName"
              required
              placeholder="Họ và tên người đặt *"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Phone size={18} />
              </div>
              <input
                type="tel"
                name="phone"
                required
                placeholder="Số điện thoại *"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all"
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail size={18} />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email nhận xác nhận"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Thông tin chuyến đi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ngày khởi hành dự kiến</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Calendar size={18} />
              </div>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all text-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng khách</label>
            <div className="relative flex items-center gap-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 z-10">
                <Users size={18} />
              </div>
              <input
                type="number"
                name="adults"
                min="1"
                placeholder="Người lớn"
                value={formData.adults}
                onChange={handleChange}
                className="w-1/2 pl-10 pr-2 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all"
              />
              <input
                type="number"
                name="children"
                min="0"
                placeholder="Trẻ em"
                value={formData.children}
                onChange={handleChange}
                className="w-1/2 px-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <div>
          <textarea
            name="note"
            rows="3"
            placeholder="Ghi chú thêm (Dị ứng thức ăn, yêu cầu đặc biệt...)"
            value={formData.note}
            onChange={handleChange}
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--orange)] outline-none transition-all resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-4 bg-[var(--orange)] hover:bg-orange-600 text-white font-bold rounded-lg transition-colors shadow-md"
        >
          <Send size={20} />
          Gửi Yêu Cầu Đặt Tour
        </button>
        <p className="text-xs text-center text-gray-400 mt-2">
          * Chúng tôi cam kết bảo mật thông tin cá nhân của bạn.
        </p>
      </form>
    </div>
  );
}