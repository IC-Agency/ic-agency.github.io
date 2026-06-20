// Content data for IC Agency site - all Vietnamese copy from the brief.

const NAV = [
  { id: 'about',    label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact' },
];

const TEAM = [
  { name: 'Phạm Nhật Phương', role: 'Strategic Planner',  photo: 'assets/team/pham-nhat-phuong.png' },
  { name: 'Lương Yến Nhi',    role: 'Copywriter',          photo: 'assets/team/luong-yen-nhi.png' },
  { name: 'Phạm Thu Hiền',    role: 'Account Executive',   photo: 'assets/team/pham-thu-hien.png' },
  { name: 'Bùi Đình Sơn',     role: 'Coordinator AI',      photo: 'assets/team/bui-dinh-son-crop.png' },
];

const BRAND_LAYERS = [
  {
    code: 'I',
    title: 'Intelligence',
    sub: 'Trí tuệ nhân tạo',
    body: 'Nền tảng công nghệ sắc bén, năng lực phân tích dữ liệu và tự động hóa quy trình sản xuất nội dung.',
  },
  {
    code: 'C',
    title: 'Connection',
    sub: 'Sự kết nối',
    body: 'Cốt lõi của truyền thông - đảm bảo mọi điểm chạm đều mang đậm tính người và tạo ra sự đồng cảm sâu sắc.',
  },
  {
    code: 'I·C',
    title: 'I See',
    sub: 'Triết lý thấu cảm',
    body: 'Mọi giải pháp truyền thông đều xuất phát từ sự thấu hiểu bản sắc của khách hàng trước khi áp dụng bất kỳ công cụ kỹ thuật số nào.',
  },
];

const SERVICES = [
  {
    code: 'SERVICE 01',
    title: 'Expert Branding',
    titleVN: 'Xây dựng thương hiệu cá nhân thực',
    lede: 'Biến tri thức chuyên sâu thành sức ảnh hưởng đại chúng mà không làm mất đi tính hàn lâm.',
    body: 'Dành cho Chuyên gia học thuật (Bác sĩ, Luật sư...) và Chuyên gia thực hành (CEO, Quản lý...) muốn khẳng định vị thế dẫn dắt. IC Agency biên tập ngôn ngữ chuyên ngành khô khan thành những thông điệp đại chúng sắc sảo - mở rộng tầm ảnh hưởng mà vẫn bảo toàn tuyệt đối tính uy tín.',
    items: [
      'Định vị & Khai phá câu chuyện cá nhân',
      'Quản trị kênh đa nền tảng (Facebook, TikTok, Instagram, Threads, YouTube)',
      'Sáng tạo nội dung tri thức bền vững',
      'Sản xuất video ngắn bắt xu hướng',
      'Điều phối Tương tác & Quản trị cộng đồng',
      'Cam kết KPIs đa tầng: Hoạt động - Tương tác - Chuyển đổi',
    ],
    highlights: [
      { label: 'Content', tint: 'linear-gradient(135deg,#4D9BFF,#2D5BEF)' },
      { label: 'Short Video', tint: 'linear-gradient(135deg,#8B6CF0,#6B4DE6)' },
      { label: 'Community', tint: 'linear-gradient(135deg,#EC6EAD,#C44FA8)' },
    ],
    highlightImage: 'assets/services/expert-highlight.png',
  },
  {
    code: 'SERVICE 02',
    title: 'Virtual Expert Branding',
    titleVN: 'Xây dựng thương hiệu cá nhân ảo',
    lede: 'Chuyên gia ảo độc quyền - hiện diện liên tục, nhất quán và không giới hạn.',
    body: 'Dành cho tổ chức muốn sở hữu phiên bản chuyên gia ảo mang bản sắc riêng: từ hình ảnh 3D, giọng nói, phong cách giao tiếp đến hệ thống nội dung chuyên môn nhất quán, góp phần xây dựng niềm tin, tăng khả năng nhận diện và duy trì kết nối thường xuyên với công chúng mục tiêu.',
    items: [
      'Tạo hình 3D & Giả lập giọng nói độc quyền',
      'Xây dựng Ma trận tính cách & Phong cách sống',
      'Quản trị hiện diện đa kênh',
      'Sản xuất video công nghệ (AI Motion & Video Cloning)',
      'Tương tác Kỹ thuật số & Định hình Metaverse',
      'Cam kết KPIs đa tầng: Hoạt động - Tương tác - Chuyển đổi',
    ],
    highlights: [
      { label: '3D Persona', tint: 'linear-gradient(135deg,#4D9BFF,#5B3FD6)' },
      { label: 'AI Motion', tint: 'linear-gradient(135deg,#A77BFF,#8B5CF6)' },
      { label: 'Metaverse', tint: 'linear-gradient(135deg,#6B4DE6,#EC6EAD)' },
    ],
    highlightImage: 'assets/services/virtual-highlight.png',
  },
];

const PROJECTS = [
  {
    id: 'hong-quyen',
    index: '01',
    service: 'Expert Branding',
    client: 'Dược sĩ Hồng Quyên',
    tagline: 'Đại sứ Sức khỏe Chủ động của phụ nữ trung niên',
    field: 'Chăm sóc sức khỏe',
    cover: 'assets/projects/hong-quyen/cover.jpg',
    coverPos: 'center 16%',
    overview: 'Dược sĩ Hồng Quyên là một chuyên gia dày dặn kinh nghiệm trong lĩnh vực Chăm sóc sức khỏe chủ động. Để chuyển hóa tri thức y khoa khô khan thành một tài sản thương hiệu có sức ảnh hưởng sâu rộng, chị đã đồng hành cùng IC Agency.',
    challenges: [
      'Sự "vô hình" trên không gian số - tiếng nói chuyên gia dễ bị chìm lấp giữa hàng ngàn kênh y tế không chính thống.',
      'Rào cản chuyển hóa ngôn ngữ - "bình dân hóa" kiến thức chuyên ngành mà vẫn bảo toàn tính chính xác tuyệt đối.',
      'Giới hạn nguồn lực & thời gian - lịch trình dày đặc của một chuyên gia thực hành.',
    ],
    strategy: 'Định vị chị là Đại sứ Sức khỏe Chủ động của phụ nữ trung niên - điểm giao thoa hoàn hảo giữa Uy tín học thuật và Sự gắn kết chân thực.',
    solution: 'Kết hợp AI với tư duy thấu cảm để "bình dân hóa" tri thức y khoa thành chuỗi nội dung đa nền tảng. Rút ngắn 70% quy trình sản xuất.',
    results: [
      { k: '70%', v: 'Rút ngắn quy trình sản xuất nội dung' },
      { k: '>95%', v: 'Tỷ lệ thảo luận tích cực' },
      { k: '50.000+', v: 'Lượt tiếp cận tự nhiên / tháng đầu' },
    ],
    swatch: 'linear-gradient(135deg, #0E2C7A, #06122E)',
    media: {
      base: 'assets/projects/hong-quyen/',
      avatar: 'avatar.png',
      username: 'Dược sĩ Hồng Quyên',
      handle: 'duocsi.hongquyen',
      location: 'Hà Nội · Việt Nam',
      groups: [
        {
          label: 'Video Thumbnails',
          aspect: '9 / 16',
          items: [
            { src: 'video-thumb-1.png', caption: 'Mâm cơm từ 4 → 8 điểm' },
            { src: 'video-thumb-2.png', caption: 'Lí do chị em "khó chiều"' },
            { src: 'video-thumb-3.png', caption: 'Giữ dáng khoa học' },
          ],
        },
        {
          label: 'Short Videos',
          aspect: '9 / 16',
          items: [
            { src: 'video-1.png', caption: 'Đừng vội cằn nhằn' },
            { src: 'video-2.png', caption: 'Sửa một lỗi nhỏ' },
            { src: 'video-3.png', caption: 'Dấu hiệu loãng xương' },
          ],
        },
        {
          label: 'Social Posts',
          aspect: '4 / 5',
          scroll: true,
          mockup: 'instagram',
          items: [
            { src: 'post-1.png', caption: 'Căng thẳng kéo dài' },
            { src: 'post-2.png', caption: 'Đường ruột · Bộ não thứ hai' },
            { src: 'post-3.png', caption: '3 thay đổi cứu cả gia đình' },
            { src: 'post-4.png', caption: 'Phụ nữ sau 35 tuổi' },
            { src: 'post-5.png', caption: 'Loãng xương · căn bệnh âm thầm' },
            { src: 'post-6.png', caption: 'Ăn trái cây buổi tối' },
            { src: 'post-7.png', caption: 'Tiểu đường · lầm tưởng tai hại' },
          ],
        },
      ],
    },
  },
  {
    id: 'minmin',
    index: '02',
    service: 'Virtual Expert Branding',
    client: 'Mascot AI Min x Mei',
    tagline: 'Gương mặt sinh viên đại diện Khoa Đa phương tiện PTIT',
    field: 'Giáo dục',
    overview: 'Khoa Đa phương tiện PTIT cần một giải pháp đột phá để thu hút thế hệ học sinh Gen Z và gắn kết cộng đồng sinh viên nội bộ. IC Agency đã tạo nên Min x Mei - Gương mặt đại diện độc quyền.',
    challenges: [
      'Làm thế nào để giữa hàng trăm dòng chảy thông tin, Mascot này vẫn bứt phá và nổi bật như một hình tượng kiểu mẫu độc bản.',
    ],
    strategy: 'Định vị Min x Mei là một sinh viên năm 4 toàn diện với hình tượng "Doraemon Toàn Năng" - lấy cảm hứng từ loài Cáo: thông minh, linh hoạt, đa nhiệm.',
    solution: 'Hoàn thiện thành công hình tượng chuyên gia ảo và bộ demo sản phẩm ứng dụng thực tế.',
    results: [
      { k: '98%', v: 'Khả năng phủ sóng nhận diện trên nền tảng số' },
      { k: '50.000+', v: 'Lượt tiếp cận tự nhiên / tháng đầu' },
    ],
    swatch: 'linear-gradient(135deg, #5B8DEF 0%, #8B6CF0 50%, #EC6EAD 100%)',
    cover: 'assets/projects/minmin/cover.png',
    coverFit: 'contain',
    coverPos: 'center 100%',
    coverShiftY: '7%',
    coverBg: '#FFFFFF',
    media: {
      base: 'assets/projects/minmin/',
      cover: { src: 'hero-lineup.png', label: 'Bộ nhân vật · Min x Mei' },
      coverBg: '#FFFFFF',
      groups: [
        {
          label: 'Social Posts',
          aspect: '1 / 1',
          cols: 4,
          items: [
            { src: 'social-welcome.png', caption: 'Chào đón 2 người bạn mới · PTIT' },
            { src: 'social-checklist.png', caption: 'Checklist trước mùa thi' },
            { src: 'social-levelup.png', caption: 'Level up kỹ năng Đa phương tiện' },
            { src: 'social-hoitruong.png', caption: 'Hội trường A2 · PTIT' },
            { src: 'social-thietbi.png', caption: 'Thiết bị công nghệ hiện đại' },
            { src: 'social-tuongtuong.png', caption: 'Tưởng tượng vs Thực tế' },
            { src: 'social-qa.png', caption: 'Q&A · Khoa Đa phương tiện' },
            { src: 'social-sticker.png', caption: 'Bộ sticker của Mei' },
          ],
        },
      ],
    },
  },
  {
    id: 'alina',
    index: '03',
    service: 'Virtual Expert Branding',
    client: 'KOL AI Alina Le',
    tagline: 'Người mẫu ảo phân khúc thời trang trung - cao cấp',
    field: 'Thời trang',
    overview: 'Để khai phá một giải pháp đại sứ thương hiệu thế hệ mới cho thị trường thời trang trung - cao cấp Việt Nam, IC Agency đã kiến tạo Alina Le - sở hữu vẻ đẹp lai Mỹ–Việt phóng khoáng, cầu nối hoàn hảo giữa ngôn ngữ thời trang cao cấp và chiều sâu văn hóa bản địa.',
    challenges: [
      'Thị trường bão hòa lookbook đi theo công thức chung - phải tạo visual đột phá phản ánh tinh thần Quiet Luxury.',
      'Đồng bộ bản sắc 100% qua mọi campaign, mọi góc máy - không sai lệch chi tiết nhỏ.',
      'Người mẫu ảo dễ vô cảm - Alina phải có màu sắc riêng tiếp cận khách hàng Việt nhưng tiệm cận chuẩn size quốc tế.',
    ],
    strategy: 'Định hình phong cách của Alina xoay quanh ba trục thẩm mỹ: Quiet Luxury · Minimalist · Soft Coquette.',
    solution: 'Ứng dụng AI cùng hệ thống chuẩn hóa độc quyền & quy trình kiểm định khắt khe - tái tạo nhất quán hình ảnh trên mọi phương tiện. Lộ trình nội dung dài hạn biến sản phẩm tĩnh thành trải nghiệm sống động.',
    results: [
      { k: '3 trục', v: 'Thẩm mỹ - Quiet · Minimal · Coquette' },
      { k: '100%', v: 'Nhất quán visual qua mọi campaign' },
      { k: 'Multi-brand', v: 'Hợp tác mở rộng với nhãn thời trang' },
    ],
    swatch: 'linear-gradient(135deg, #4D8FFF, #0A2B8C)',
    media: {
      base: 'assets/projects/alina/',
      kind: 'lookbook',
      coverSrc: 'kelly-01.png',
      lookbook: [
        {
          id: 'L01',
          name: 'Sandro Paris',
          mood: 'Soft Coquette · Paris Garden',
          desc: 'Bộ ren ngà - tinh thần lãng mạn Parisienne giữa cánh đồng hoa cuối hạ.',
          frames: [
            { src: 'sandro-product.webp', caption: 'Sandro · floral ruffle set (original)', kind: 'product' },
            { src: 'sandro-video.mp4', caption: 'Alina · motion · soft light', kind: 'video', poster: 'sandro-01.png' },
            { src: 'sandro-01.png', caption: 'Alina · full body' },
            { src: 'sandro-02.png', caption: 'Alina · neckline portrait' },
          ],
        },
        {
          id: 'L02',
          name: 'Massimo Dutti',
          mood: 'Quiet Luxury · Paris Garden',
          desc: 'Đầm halter đỏ rực - dáng đứng kiêu hãnh giữa khu vườn Tuileries cổ điển.',
          frames: [
            { src: 'massimo-product.webp', caption: 'Massimo Dutti · red halter dress (original)', kind: 'product' },
            { src: 'massimo-video.mp4', caption: 'Alina · motion · garden walk', kind: 'video', poster: 'massimo-01.png' },
            { src: 'massimo-01.png', caption: 'Alina · portrait · Tuileries' },
            { src: 'massimo-03.png', caption: 'Alina · full body · garden' },
          ],
        },
        {
          id: 'L03',
          name: 'Ivy Moda',
          mood: 'Quiet Luxury · Opera House',
          desc: 'Đầm cape voan đính hoa nổi - khoảnh khắc opera giữa ánh nến và đại sảnh dát vàng.',
          frames: [
            { src: 'ivy-product.webp', caption: 'Ivy Moda · embellished cape gown (original)', kind: 'product' },
            { src: 'ivy-01.png', caption: 'Alina · full body · grand staircase' },
            { src: 'ivy-02.png', caption: 'Alina · cape détail · brooch' },
            { src: 'ivy-03.png', caption: 'Alina · back view · chandelier' },
          ],
        },
        {
          id: 'L04',
          name: 'KELLYBUI',
          mood: 'Soft Coquette · Wildflower',
          desc: 'Áo ren xuyên thấu và váy mini ngà - buổi chiều mộng mơ giữa cánh đồng hoa dại.',
          frames: [
            { src: 'kelly-product.jpg', caption: 'KELLYBUI · lace shirt & ivory mini (original)', kind: 'product' },
            { src: 'kelly-01.png', caption: 'Alina · full body · golden hour' },
            { src: 'kelly-02.png', caption: 'Alina · floral headpiece · soft light' },
            { src: 'kelly-03.png', caption: 'Alina · garden meadow · backlit' },
          ],
        },
        {
          id: 'L05',
          name: 'COS',
          mood: 'Minimalist · Editorial',
          desc: 'Áo khoác lông đen thắt eo - bản tuyên ngôn của tối giản dưới ánh sáng walnut và rèm rượu vang.',
          frames: [
            { src: 'cos-product.jpg', kind: 'product', caption: 'COS · pony hair-effect leather long coat, carbon (original)' },
            { src: 'cos-02.png', caption: 'Alina · full body · slit silhouette' },
            { src: 'cos-01.png', caption: 'Alina · portrait · belted waist' },
            { src: 'cos-03.png', caption: 'Alina · side profile · velvet drape' },
          ],
        },
      ],
    },
  },
];

const INSIGHTS = [
  { tag: 'AI × CRAFT',     title: 'Khi AI biết lắng nghe câu chuyện thật.',         meta: 'Phương Pháp Luận · 6 min' },
  { tag: 'BRANDING',       title: 'Personal Brand không phải là một bộ filter.',    meta: 'Quan điểm · 4 min' },
  { tag: 'VIRTUAL HUMAN',  title: 'Tính người cho một thực thể không có cơ thể.',   meta: 'Case Study · 8 min' },
];

const PROCESS = [
  { step: '01', title: 'Discover',  body: 'Phỏng vấn sâu - khai phá câu chuyện thật, hệ giá trị và năng lực lõi của bạn.' },
  { step: '02', title: 'Define',    body: 'Định vị bản sắc, kiến trúc thông điệp và bản đồ kênh đa nền tảng.' },
  { step: '03', title: 'Design',    body: 'Hệ thống visual nhất quán - kết hợp AI Workflow để giữ tốc độ mà không mất chất lượng.' },
  { step: '04', title: 'Deliver',   body: 'Vận hành nội dung - quản trị cộng đồng - đo lường KPIs đa tầng theo tháng.' },
];

Object.assign(window, { NAV, TEAM, BRAND_LAYERS, SERVICES, PROJECTS, INSIGHTS, PROCESS });
