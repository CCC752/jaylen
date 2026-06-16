export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  content: string;
  highlights: string[];
  notes: string;
  coordinates: [number, number];
  imageUrl: string;
}

export const categories = [
  { id: 'lich-su', label: 'Lịch sử' },
  { id: 'van-hoa', label: 'Văn hóa' },
  { id: 'thien-nhien', label: 'Thiên nhiên' },
  { id: 'am-thuc', label: 'Ẩm thực' },
  { id: 'lao-dong', label: 'Lao động' },
  { id: 'tour', label: 'Tour' }
];

export const destinations: Destination[] = [
  {
    id: 'hang-sung-sot',
    name: 'Hang Sửng Sốt',
    subtitle: 'Huyền thoại hang động hoành tráng nhất vịnh',
    category: 'thien-nhien',
    description: 'Nằm ở khu vực trung tâm của Di sản Thế giới',
    content: 'Đúng như tên gọi, bất kỳ du khách nào bước chân vào đây cũng phải trầm trồ kinh ngạc trước không gian lòng hang rộng hàng nghìn mét vuông. Hang được chia làm hai ngăn chính với hệ thống thạch nhũ, măng đá hàng triệu năm tuổi tạo nên những hình thù kỳ lạ, lung linh dưới ánh đèn nghệ thuật.',
    highlights: [
      'Lòng hang rộng lớn, trần hang cao vút.',
      'Thạch nhũ đá tự nhiên hình cây đa, con rùa, thanh gươm.',
      'Đường lên hang uốn lượn dưới tán lá rừng xanh mát.'
    ],
    notes: 'Đường lên hang có khoảng 50 bậc đá khá dốc, bạn nên đi giày thể thao chống trơn trượt.',
    coordinates: [20.849, 107.091],
    imageUrl: 'https://images.unsplash.com/photo-1643029891412-92f9a81a8c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 'dao-ti-top',
    name: 'Đảo Ti Tốp',
    subtitle: 'Vầng trăng ngọc bích giữa lòng di sản',
    category: 'thien-nhien',
    description: 'Đảo Ti Tốp sở hữu một vị trí đắc địa với bãi cát trắng mịn hình vầng trăng ôm trọn lấy chân đảo.',
    content: 'Nước biển ở đây bốn mùa trong xanh và lặng sóng. Điểm nhấn lớn nhất của hòn đảo này là đỉnh núi lầu vọng cảnh, nơi du khách có thể thu vào tầm mắt bức tranh toàn cảnh Vịnh Hạ Long 360 độ từ trên cao cực kỳ ngoạn mục.',
    highlights: [
      'Bãi tắm Ti Tốp (Vầng Trăng) sạch đẹp, cát trắng.',
      'Đài ngắm cảnh trên đỉnh núi ngắm toàn cảnh vịnh.',
      'Phù hợp cho các hoạt động chèo thuyền kayak, kéo phao.'
    ],
    notes: 'Để lên đỉnh đài quan sát phải leo hơn 400 bậc đá, hãy mang theo nước uống và máy ảnh.',
    coordinates: [20.858, 107.080],
    imageUrl: 'https://images.unsplash.com/photo-1590707400787-94cecb6a8554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 'hang-luon',
    name: 'Hang Luồn',
    subtitle: 'Cổng vòm xuyên thủy và thiên đường khỉ vàng',
    category: 'tour',
    description: 'Hang Luồn là một hang xuyên thủy tuyệt đẹp nằm trên đảo Bồ Hòn, điểm đến lý tưởng trong các hành trình tour.',
    content: 'Khác với những hang động khô, để khám phá Hang Luồn, du khách phải ngồi thuyền nan hoặc tự chèo kayak đi qua một chiếc cổng vòm bằng đá tự nhiên chạm sát mặt nước. Phía sau hang là một hồ nước phẳng lặng như gương, được bao bọc bởi những vách núi đá vôi dựng đứng, nơi sinh sống của bầy khỉ vàng hoang dã.',
    highlights: [
      'Trải nghiệm chèo thuyền kayak xuyên qua lòng hang đá.',
      'Hồ nước biệt lập ngắm vách núi đá vôi cổ kính.',
      'Check-in và tương tác với bầy khỉ vàng tự nhiên.'
    ],
    notes: 'Chú ý bảo quản đồ dùng cá nhân, điện thoại vì khỉ trên vách đá có thể tinh nghịch giật đồ.',
    coordinates: [20.851, 107.086],
    imageUrl: 'https://images.unsplash.com/photo-1566784728921-a4f99a0f15b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 'lang-chai-cua-van',
    name: 'Làng chài Cửa Vạn',
    subtitle: 'Nét văn hóa biển cổ kính giữa kỳ quan phẳng lặng',
    category: 'van-hoa',
    description: 'Làng chài Cửa Vạn từng được bầu chọn là một trong những ngôi làng cổ đẹp nhất thế giới, đậm đà bản sắc văn hóa bản địa.',
    content: 'Nằm trong một vùng biển lặng gió, làng chài là sự kết hợp hài hòa giữa thiên nhiên hùng vĩ và cuộc sống sông nước thanh bình. Đến đây, du khách sẽ được tìm hiểu đời sống văn hóa lâu đời của ngư dân, ngắm nhìn những nhà bè rực rỡ sắc màu dập dềnh trên sóng nước.',
    highlights: [
      'Không gian văn hóa làng chài cổ kính, yên bình.',
      'Trung tâm văn hóa nổi Cửa Vạn lưu giữ hiện vật biển.',
      'Trải nghiệm học cách chèo đò, quăng lưới cùng ngư dân.'
    ],
    notes: 'Hãy giữ gìn vệ sinh chung, tuyệt đối không xả rác nhựa ra môi trường biển của làng chài.',
    coordinates: [20.835, 107.112],
    imageUrl: 'https://images.unsplash.com/photo-1660562925534-3f6948ac654f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  },
  {
    id: 'di-tich-bai-chay',
    name: 'Thương cảng cổ Vân Đồn & Lịch sử thương thuyền',
    subtitle: 'Dấu ấn lịch sử hào hùng giao thương hàng hải',
    category: 'lich-su',
    description: 'Nơi ghi dấu lịch sử hào hùng và giao thương sầm uất thời phong kiến bên bờ di sản.',
    content: 'Vùng biển Hạ Long không chỉ giữ vai trò thẩm mỹ mà còn là chứng nhân lịch sử với những trận chiến chống ngoại xâm oanh liệt trên dòng sông Bạch Đằng lịch sử lân cận, cùng hệ thống thương cảng Vân Đồn cổ kính phản ánh thời kỳ bang giao rực rỡ.',
    highlights: [
      'Tìm hiểu các dấu tích khảo cổ tiền sử.',
      'Lắng nghe câu chuyện hào hùng về bảo vệ vùng biển Đông Bắc.',
      'Khám phá tiến trình giao thoa văn hóa thương mại cổ xưa.'
    ],
    notes: 'Bạn có thể ghé thăm bảo tàng Quảng Ninh kết hợp để có cái nhìn toàn cảnh trực quan nhất.',
    coordinates: [20.950, 107.050],
    imageUrl: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80'
  },
  {
    id: 'dac-san-cha-muc',
    name: 'Không gian trải nghiệm Ẩm thực Hạ Long',
    subtitle: 'Tinh hoa ẩm thực chả mực giã tay truyền thống',
    category: 'am-thuc',
    description: 'Nơi tụ hội những hương vị mặn mòi, độc đáo bậc nhất Đông Bắc.',
    content: 'Chả mực Hạ Long từ lâu đã nổi tiếng khắp bốn phương nhờ phương pháp giã tay thủ công tỉ mỉ và bí quyết lựa chọn mực mai tươi sống thuần khiết tại chỗ, đem lại độ giòn dai, sần sật đặc trưng không thể tìm thấy ở nơi nào khác.',
    highlights: [
      'Thưởng thức chả mực nóng hổi vừa chiên tại bến.',
      'Tìm hiểu các món ăn từ Ngán biển, Sá sùng quý hiếm.',
      'Gặp gỡ những nghệ nhân gìn giữ công thức ẩm thực truyền thống.'
    ],
    notes: 'Nên chọn mua ở những cơ sở uy tín có chứng nhận vệ sinh an toàn thực phẩm tại chợ Hạ Long.',
    coordinates: [20.940, 107.070],
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80'
  },
  {
    id: 'dao-ngoc-vung',
    name: 'Đảo Ngọc Vừng',
    subtitle: 'Vẻ đẹp hoang sơ và bình yên miền biển ngoại ô',
    category: 'lao-dong',
    description: 'Nằm tuyến xa hơn về phía bãi biển phía bến ngoài cửa vịnh, đảo Ngọc Vừng giữ trọn vẹn nét đẹp hoang sơ, gắn liền với đời sống lao động bám biển.',
    content: 'Đảo có bãi biển Trường Chinh dài vô tận với cát trắng mịn và hàng phi lao rì rào. Đây là địa điểm lý tưởng cho những ai muốn trốn khỏi sự xô bồ, đạp xe quanh các con đường nhỏ ven biển và tận hưởng hải sản tươi rói.',
    highlights: [
      'Bãi biển Trường Chinh hoang sơ, bờ cát rộng.',
      'Không gian yên tĩnh, thích hợp nghỉ dưỡng, cắm trại.',
      'Trải nghiệm đạp xe xuyên qua các cánh đồng và làng mạc ven biển.'
    ],
    notes: 'Do đảo nằm khá xa đất liền, bạn nên kiểm tra kỹ lịch tàu cao tốc chạy hàng ngày để tránh lỡ chuyến.',
    coordinates: [20.812, 107.351],
    imageUrl: 'https://images.unsplash.com/photo-1680096025643-d41f6aeff989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  }
];