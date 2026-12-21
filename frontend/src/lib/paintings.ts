import type { FullDayCalendarInfo } from "@/lib/api";

export interface FolkPainting {
  id: string;
  title: string;
  category: string;
  image: string;
  tags?: string[];
}

export const FOLK_PAINTINGS: FolkPainting[] = [
  // 1. Lễ Hội & Tết Cổ Truyền (15 bức)
  {
    id: "cho-tet-xua",
    title: "Phiên Chợ Tết Quê Xưa: Đào Thắm Mai Vàng",
    category: "Lễ Hội & Tết",
    image: "/images/cho-tet-xua.jpg",
    tags: ["tet", "xuan"],
  },
  {
    id: "ong-cong-ong-tao",
    title: "Tiễn Ông Công Ông Táo Chầu Trời (23 Tháng Chạp)",
    category: "Lễ Hội & Tết",
    image: "/images/ong-cong-ong-tao.jpg",
    tags: ["ong-tao", "cuoi-nam"],
  },
  {
    id: "banh-chung-xanh",
    title: "Đêm Ba Mươi Sum Vầy Bên Nồi Bánh Chưng Xanh",
    category: "Lễ Hội & Tết",
    image: "/images/banh-chung-xanh.jpg",
    tags: ["tat-nien", "giao-thua"],
  },
  {
    id: "giao-thua-phao-hoa",
    title: "Đêm Giao Thừa Pháo Hoa Rực Rỡ Hồ Gươm",
    category: "Lễ Hội & Tết",
    image: "/images/giao-thua-phao-hoa.jpg",
    tags: ["giao-thua", "tet-duong"],
  },
  {
    id: "ong-do-thu-phap",
    title: "Ông Đồ Già Thảo Chữ Thư Pháp Ngày Xuân",
    category: "Lễ Hội & Tết",
    image: "/images/ong-do-thu-phap.jpg",
    tags: ["tet", "khai-xuan"],
  },
  {
    id: "mua-lan-khai-xuan",
    title: "Trống Hội Lân Sư Rồng Khai Xuân Đón Lộc",
    category: "Lễ Hội & Tết",
    image: "/images/mua-lan-khai-xuan.jpg",
    tags: ["tet", "hoi-xuan"],
  },
  {
    id: "tet-han-thuc",
    title: "Tết Hàn Thực Mùng 3 Tháng 3 – Bánh Trôi Bánh Chay",
    category: "Lễ Hội & Tết",
    image: "/images/tet-han-thuc.jpg",
    tags: ["han-thuc", "xuan"],
  },
  {
    id: "tet-thanh-minh",
    title: "Tiết Thanh Minh – Tảo Mộ Du Xuân Đồng Xanh",
    category: "Lễ Hội & Tết",
    image: "/images/tet-thanh-minh.jpg",
    tags: ["thanh-minh", "xuan"],
  },
  {
    id: "den-hung-phu-tho",
    title: "Hào Khí Lạc Hồng – Đền Hùng Phú Thọ",
    category: "Lễ Hội & Tết",
    image: "/images/den-hung-phu-tho.jpg",
    tags: ["gio-to"],
  },
  {
    id: "le-phat-dan",
    title: "Đại Lễ Phật Đản – Hoa Sen & Đèn Lồng Chùa Cổ",
    category: "Lễ Hội & Tết",
    image: "/images/le-phat-dan.jpg",
    tags: ["phat-dan", "ram"],
  },
  {
    id: "tet-doan-ngo",
    title: "Tết Đoan Ngọ Mùng 5 Tháng 5 – Cơm Rượu Nếp & Trái Ngọt",
    category: "Lễ Hội & Tết",
    image: "/images/tet-doan-ngo.jpg",
    tags: ["doan-ngo", "he"],
  },
  {
    id: "hoa-dang-vu-lan",
    title: "Đêm Hội Hoa Đăng Vu Lan Báo Hiếu",
    category: "Lễ Hội & Tết",
    image: "/images/hoa-dang-vu-lan.jpg",
    tags: ["vu-lan", "ram"],
  },
  {
    id: "trung-thu",
    title: "Đêm Rằm Trung Thu: Rước Đèn Ông Sao Phố Cổ",
    category: "Lễ Hội & Tết",
    image: "/images/trung-thu.jpg",
    tags: ["trung-thu", "ram"],
  },
  {
    id: "le-hoi-dua-ghe-ngo",
    title: "Lễ Hội Đua Ghe Ngo Rực Rỡ Sông Nước Tây Nam Bộ",
    category: "Lễ Hội & Tết",
    image: "/images/le-hoi-dua-ghe-ngo.jpg",
    tags: ["ok-om-bok", "mien-nam"],
  },
  {
    id: "giang-sinh-an-lanh",
    title: "Đêm Đông Giáng Sinh Ấm Áp An Lành",
    category: "Lễ Hội & Tết",
    image: "/images/giang-sinh-an-lanh.jpg",
    tags: ["giang-sinh", "noel"],
  },
  // 2. Tranh Dân Gian Đông Hồ, Hàng Trống & Sơn Mài (12 bức)
  {
    id: "bat-ma",
    title: "Bát Mã Truy Phong – Mã Đáo Thành Công",
    category: "Tranh Dân Gian",
    image: "/images/bat-ma.jpg",
    tags: ["tet", "khai-xuan"],
  },
  {
    id: "vinh-quy-bai-to",
    title: "Tranh Dân Gian: Vinh Quy Bái Tổ – Công Thành Danh Toại",
    category: "Tranh Dân Gian",
    image: "/images/vinh-quy-bai-to.jpg",
    tags: ["dan-gian", "hoc-hanh"],
  },
  {
    id: "ly-ngu-vong-nguyet",
    title: "Tranh Dân Gian: Lý Ngư Vọng Nguyệt (Cá Chép Trông Trăng)",
    category: "Tranh Dân Gian",
    image: "/images/ly-ngu-vong-nguyet.jpg",
    tags: ["ram", "dan-gian"],
  },
  {
    id: "dam-cuoi-chuot",
    title: "Tranh Đông Hồ: Đám Cưới Chuột (Dĩ Hòa Vi Quý)",
    category: "Tranh Dân Gian",
    image: "/images/dam-cuoi-chuot.jpg",
    tags: ["dong-ho"],
  },
  {
    id: "ga-trong-dai-cat",
    title: "Tranh Đông Hồ: Gà Trống Đại Cát Nghinh Xuân",
    category: "Tranh Dân Gian",
    image: "/images/ga-trong-dai-cat.jpg",
    tags: ["dong-ho", "tet"],
  },
  {
    id: "em-be-om-ga",
    title: "Tranh Đông Hồ: Vinh Hoa – Em Bé Ôm Gà Đại Cát",
    category: "Tranh Dân Gian",
    image: "/images/em-be-om-ga.jpg",
    tags: ["dong-ho", "tet"],
  },
  {
    id: "em-be-om-vit",
    title: "Tranh Đông Hồ: Phú Quý – Em Bé Ôm Vịt Hoa Sen",
    category: "Tranh Dân Gian",
    image: "/images/em-be-om-vit.jpg",
    tags: ["dong-ho", "phu-quy"],
  },
  {
    id: "hung-dua-dong-ho",
    title: "Tranh Đông Hồ: Hứng Dừa – Gia Đạo Sum Vầy",
    category: "Tranh Dân Gian",
    image: "/images/hung-dua-dong-ho.jpg",
    tags: ["dong-ho", "gia-dinh"],
  },
  {
    id: "dan-lon-am-duong",
    title: "Tranh Đông Hồ: Đàn Lợn Âm Dương – Sung Túc Đủ Đầy",
    category: "Tranh Dân Gian",
    image: "/images/dan-lon-am-duong.jpg",
    tags: ["dong-ho", "tai-loc"],
  },
  {
    id: "khong-tuoc-mau-don",
    title: "Tranh Hàng Trống: Khổng Tước Mẫu Đơn Phú Quý",
    category: "Tranh Dân Gian",
    image: "/images/khong-tuoc-mau-don.jpg",
    tags: ["hang-trong", "phu-nu"],
  },
  {
    id: "tu-quy-tung-cuc-truc-mai",
    title: "Tranh Sơn Mài: Tứ Quý Tùng – Cúc – Trúc – Mai",
    category: "Tranh Dân Gian",
    image: "/images/tu-quy-tung-cuc-truc-mai.jpg",
    tags: ["son-mai", "bon-mua"],
  },
  {
    id: "song-nguu-lien-hoa",
    title: "Tranh Sơn Mài: Song Ngư Liên Hoa – Niên Niên Hữu Dư",
    category: "Tranh Dân Gian",
    image: "/images/song-nguu-lien-hoa.jpg",
    tags: ["son-mai", "ram"],
  },
  {
    id: "ngu-ho-hang-trong",
    title: "Tranh Hàng Trống: Ngũ Hổ Uy Nghi Trấn Trạch",
    category: "Tranh Dân Gian",
    image: "/images/ngu-ho-hang-trong.jpg",
    tags: ["hang-trong", "tet"],
  },
  {
    id: "chim-hac-tung-bach",
    title: "Tranh Sơn Mài: Tùng Hạc Diên Niên – Trường Thọ An Khang",
    category: "Tranh Dân Gian",
    image: "/images/chim-hac-tung-bach.jpg",
    tags: ["son-mai", "mung-tho"],
  },
  // 3. Làng Quê 4 Mùa Xuân – Hạ – Thu – Đông (11 bức)
  {
    id: "hoa-dao-nhat-tan",
    title: "Vườn Đào Nhật Tân Rực Hồng Đón Xuân Về",
    category: "Làng Quê 4 Mùa",
    image: "/images/hoa-dao-nhat-tan.jpg",
    tags: ["tet", "xuan"],
  },
  {
    id: "hoa-mai-phuong-nam",
    title: "Cành Mai Vàng Phương Nam Nở Rộ Nắng Xuân",
    category: "Làng Quê 4 Mùa",
    image: "/images/hoa-mai-phuong-nam.jpg",
    tags: ["tet", "xuan"],
  },
  {
    id: "cay-da-ben-nuoc",
    title: "Cây Đa Bến Nước Cổng Làng Ngày Xuân",
    category: "Làng Quê 4 Mùa",
    image: "/images/cay-da-ben-nuoc.jpg",
    tags: ["xuan", "lang-que"],
  },
  {
    id: "hoa-phuong-ha-noi",
    title: "Mùa Hè Đỏ Lửa: Hoa Phượng Vĩ & Bằng Lăng Phố Cổ",
    category: "Làng Quê 4 Mùa",
    image: "/images/hoa-phuong-ha-noi.jpg",
    tags: ["he", "pho-co"],
  },
  {
    id: "muc-dong-thoi-sao",
    title: "Mục Đồng Chăn Trâu Thổi Sáo Đồng Quê",
    category: "Làng Quê 4 Mùa",
    image: "/images/muc-dong-thoi-sao.jpg",
    tags: ["he", "lang-que"],
  },
  {
    id: "mua-gat-lua-chin",
    title: "Mùa Gặt Lúa Chín Vàng Ươm Trên Cánh Đồng Làng",
    category: "Làng Quê 4 Mùa",
    image: "/images/mua-gat-lua-chin.jpg",
    tags: ["he", "thu", "lang-que"],
  },
  {
    id: "tha-dieu-sao",
    title: "Chiều Quê Thả Diều Sáo Trên Đê Làng",
    category: "Làng Quê 4 Mùa",
    image: "/images/tha-dieu-sao.jpg",
    tags: ["he", "thu"],
  },
  {
    id: "thu-ha-noi-la-vang",
    title: "Thu Hà Nội: Hàng Cây Sấu Cổ Thụ & Nắng Vàng Phố Phan Đình Phùng",
    category: "Làng Quê 4 Mùa",
    image: "/images/thu-ha-noi-la-vang.jpg",
    tags: ["thu", "thu-do"],
  },
  {
    id: "com-lang-vong",
    title: "Hương Cốm Mới Làng Vòng Trong Nắng Thu Hà Nội",
    category: "Làng Quê 4 Mùa",
    image: "/images/com-lang-vong.jpg",
    tags: ["thu", "com-moi"],
  },
  {
    id: "hoa-cuc-hoa-mi",
    title: "Gánh Hàng Hoa Cúc Họa Mi Chớm Đông Hà Nội",
    category: "Làng Quê 4 Mùa",
    image: "/images/hoa-cuc-hoa-mi.jpg",
    tags: ["dong", "thu-do"],
  },
  {
    id: "bep-lua-chieu-dong",
    title: "Bếp Lửa Hồng Ấm Áp Chiều Đông Quê Nhà",
    category: "Làng Quê 4 Mùa",
    image: "/images/bep-lua-chieu-dong.jpg",
    tags: ["dong", "gia-dinh"],
  },
  // 4. Di Sản Miền Bắc (7 bức)
  {
    id: "ho-guom",
    title: "Trái Tim Thủ Đô: Hồ Gươm Tháp Rùa & Cầu Thê Húc",
    category: "Di Sản Miền Bắc",
    image: "/images/ho-guom.jpg",
    tags: ["quoc-khanh", "thu-do"],
  },
  {
    id: "van-mieu-quoc-tu-giam",
    title: "Di Sản Thăng Long: Văn Miếu – Quốc Tử Giám Khuê Văn Các",
    category: "Di Sản Miền Bắc",
    image: "/images/van-mieu-quoc-tu-giam.jpg",
    tags: ["nha-giao", "thu-do"],
  },
  {
    id: "chua-mot-cot",
    title: "Di Sản Thăng Long: Chùa Một Cột Liên Hoa Đài",
    category: "Di Sản Miền Bắc",
    image: "/images/chua-mot-cot.jpg",
    tags: ["mung-1", "ram"],
  },
  {
    id: "chua-huong",
    title: "Lễ Hội Đầu Xuân: Non Nước Chùa Hương Suối Yến",
    category: "Di Sản Miền Bắc",
    image: "/images/chua-huong.jpg",
    tags: ["ram-thang-gieng", "xuan"],
  },
  {
    id: "trang-an",
    title: "Di Sản Cố Đô Hoa Lư: Non Nước Tràng An – Tam Cốc",
    category: "Di Sản Miền Bắc",
    image: "/images/trang-an.jpg",
    tags: ["thanh-minh"],
  },
  {
    id: "ha-long",
    title: "Kỳ Quan Đất Việt: Vịnh Hạ Long Cánh Buồm Nắng Sớm",
    category: "Di Sản Miền Bắc",
    image: "/images/ha-long.jpg",
    tags: ["he"],
  },
  {
    id: "thac-ban-gioc",
    title: "Tuyệt Tác Biên Cương: Thác Bản Giốc Hùng Vĩ",
    category: "Di Sản Miền Bắc",
    image: "/images/thac-ban-gioc.jpg",
    tags: ["he", "thu"],
  },
  {
    id: "chua-yen-tu",
    title: "Non Thiêng Yên Tử: Chùa Đồng Trong Biển Mây Ngàn",
    category: "Di Sản Miền Bắc",
    image: "/images/chua-yen-tu.jpg",
    tags: ["xuan", "ram-thang-gieng"],
  },
  {
    id: "dinh-fansipan",
    title: "Nóc Nhà Đông Dương: Đỉnh Fansipan Biển Mây Bình Minh",
    category: "Di Sản Miền Bắc",
    image: "/images/dinh-fansipan.jpg",
    tags: ["tay-bac", "xuan"],
  },
  {
    id: "dong-van-ha-giang",
    title: "Cao Nguyên Đá Đồng Văn & Mùa Hoa Tam Giác Mạch",
    category: "Di Sản Miền Bắc",
    image: "/images/dong-van-ha-giang.jpg",
    tags: ["thu", "dong"],
  },
  // 5. Di Sản Miền Trung (5 bức)
  {
    id: "dai-noi-hue",
    title: "Di Sản Cố Đô: Ngọ Môn Đại Nội Kinh Thành Huế",
    category: "Di Sản Miền Trung",
    image: "/images/dai-noi-hue.jpg",
    tags: ["hue"],
  },
  {
    id: "chua-thien-mu",
    title: "Di Sản Cố Đô: Chùa Thiên Mụ Soi Bóng Sông Hương",
    category: "Di Sản Miền Trung",
    image: "/images/chua-thien-mu.jpg",
    tags: ["hue", "mung-1"],
  },
  {
    id: "song-huong",
    title: "Di Sản Cố Đô: Sông Hương & Nhịp Cầu Trường Tiền",
    category: "Di Sản Miền Trung",
    image: "/images/song-huong.jpg",
    tags: ["hue"],
  },
  {
    id: "lang-huong",
    title: "Làng Hương Thủy Xuân Xứ Huế Nắng Ấm Cuối Năm",
    category: "Di Sản Miền Trung",
    image: "/images/lang-huong.jpg",
    tags: ["ong-tao", "cuoi-nam"],
  },
  {
    id: "hoi-an",
    title: "Di Sản Miền Trung: Đêm Đèn Lồng Phố Cổ Hội An",
    category: "Di Sản Miền Trung",
    image: "/images/hoi-an.jpg",
    tags: ["hoa-dang"],
  },
  // 6. Miền Nam, Đà Lạt & Tây Bắc (4 bức)
  {
    id: "cho-noi",
    title: "Sông Nước Phương Nam: Bình Minh Chợ Nổi Miền Tây",
    category: "Miền Nam & Tây Bắc",
    image: "/images/cho-noi.jpg",
    tags: ["30-4", "mien-nam"],
  },
  {
    id: "ho-xuan-huong-da-lat",
    title: "Thành Phố Ngàn Hoa: Hồ Xuân Hương Đà Lạt Sương Sớm",
    category: "Miền Nam & Tây Bắc",
    image: "/images/ho-xuan-huong-da-lat.jpg",
    tags: ["xuan", "da-lat"],
  },
  {
    id: "tay-bac",
    title: "Sắc Vàng Tây Bắc: Mùa Lúa Chín Ruộng Bậc Thang",
    category: "Miền Nam & Tây Bắc",
    image: "/images/tay-bac.jpg",
    tags: ["thu"],
  },
  {
    id: "hoa-sen",
    title: "Quốc Hoa Việt Nam: Hương Sen Thanh Tịnh Bình Minh",
    category: "Hoa & Phong Cảnh",
    image: "/images/hoa-sen.jpg",
    tags: ["phat-dan", "ram"],
  },
];

export const GALLERY_CATEGORIES = [
  "Tất cả",
  "Lễ Hội & Tết",
  "Tranh Dân Gian",
  "Làng Quê 4 Mùa",
  "Di Sản Miền Bắc",
  "Di Sản Miền Trung",
  "Miền Nam & Tây Bắc",
  "Hoa & Phong Cảnh",
];

function findIndexById(id: string): number {
  const idx = FOLK_PAINTINGS.findIndex((p) => p.id === id);
  return idx >= 0 ? idx : 0;
}

export function resolvePaintingForDay(info: FullDayCalendarInfo): {
  index: number;
  specialLabel: string | null;
} {
  const { day: lDay, month: lMonth, isLeap } = info.lunar;
  const { day: sDay, month: sMonth, year: sYear } = info.solar;

  if (!isLeap) {
    // Tết Nguyên Đán & Giáp Tết
    if (lMonth === 12 && lDay === 23) return { index: findIndexById("ong-cong-ong-tao"), specialLabel: "Ông Công Ông Táo" };
    if (lMonth === 12 && (lDay === 29 || lDay === 30)) return { index: findIndexById("banh-chung-xanh"), specialLabel: "Đêm Tất Niên" };
    if (lMonth === 12 && lDay >= 25) return { index: findIndexById("cho-tet-xua"), specialLabel: "Chợ Tết Cổ Truyền" };
    if (lMonth === 1 && lDay === 1) return { index: findIndexById("giao-thua-phao-hoa"), specialLabel: "Mùng 1 Tết Nguyên Đán" };
    if (lMonth === 1 && lDay === 2) return { index: findIndexById("ong-do-thu-phap"), specialLabel: "Mùng 2 Khai Bút" };
    if (lMonth === 1 && lDay === 3) return { index: findIndexById("mua-lan-khai-xuan"), specialLabel: "Mùng 3 Hội Xuân" };
    if (lMonth === 1 && lDay === 4) return { index: findIndexById("bat-ma"), specialLabel: "Khai Xuân Đại Cát" };
    if (lMonth === 1 && lDay === 5) return { index: findIndexById("em-be-om-ga"), specialLabel: "Nghinh Xuân Đại Cát" };
    // Các ngày Lễ Âm Lịch lớn
    if (lMonth === 1 && lDay === 15) return { index: findIndexById("chua-huong"), specialLabel: "Tết Nguyên Tiêu" };
    if (lMonth === 3 && lDay === 3) return { index: findIndexById("tet-han-thuc"), specialLabel: "Tết Hàn Thực" };
    if (lMonth === 3 && lDay === 10) return { index: findIndexById("den-hung-phu-tho"), specialLabel: "Giỗ Tổ Hùng Vương" };
    if (lMonth === 4 && lDay === 15) return { index: findIndexById("le-phat-dan"), specialLabel: "Đại Lễ Phật Đản" };
    if (lMonth === 5 && lDay === 5) return { index: findIndexById("tet-doan-ngo"), specialLabel: "Tết Đoan Ngọ" };
    if (lMonth === 7 && lDay === 15) return { index: findIndexById("hoa-dang-vu-lan"), specialLabel: "Lễ Vu Lan Báo Hiếu" };
    if (lMonth === 8 && (lDay === 14 || lDay === 15)) return { index: findIndexById("trung-thu"), specialLabel: "Tết Trung Thu" };
    if (lMonth === 10 && lDay === 10) return { index: findIndexById("com-lang-vong"), specialLabel: "Tết Cơm Mới" };
    if (lMonth === 10 && lDay === 15) return { index: findIndexById("le-hoi-dua-ghe-ngo"), specialLabel: "Tết Hạ Nguyên & Ok Om Bok" };
  }

  // Các ngày Lễ Dương Lịch & Tiết Khí lớn
  if (sMonth === 1 && sDay === 1) return { index: findIndexById("giao-thua-phao-hoa"), specialLabel: "Tết Dương Lịch" };
  if (sMonth === 4 && (sDay === 4 || sDay === 5)) return { index: findIndexById("tet-thanh-minh"), specialLabel: "Tiết Thanh Minh" };
  if ((sMonth === 3 && sDay === 8) || (sMonth === 10 && sDay === 20)) {
    return { index: findIndexById("khong-tuoc-mau-don"), specialLabel: sMonth === 3 ? "Quốc Tế Phụ Nữ 8/3" : "Phụ Nữ Việt Nam 20/10" };
  }
  if (sMonth === 4 && sDay === 30) return { index: findIndexById("cho-noi"), specialLabel: "Giải Phóng Miền Nam 30/4" };
  if (sMonth === 9 && sDay === 2) return { index: findIndexById("ho-guom"), specialLabel: "Quốc Khánh 2/9" };
  if (sMonth === 10 && sDay === 10) return { index: findIndexById("ho-guom"), specialLabel: "Giải Phóng Thủ Đô 10/10" };
  if (sMonth === 11 && sDay === 20) return { index: findIndexById("van-mieu-quoc-tu-giam"), specialLabel: "Nhà Giáo Việt Nam 20/11" };
  if (sMonth === 12 && (sDay === 24 || sDay === 25)) return { index: findIndexById("giang-sinh-an-lanh"), specialLabel: "Lễ Giáng Sinh (Noel)" };

  // Ngày Sóc Vọng (Mùng 1 & Rằm hàng tháng)
  if (!isLeap && lDay === 15) {
    const ramPool = ["hoa-sen", "ly-ngu-vong-nguyet", "song-nguu-lien-hoa", "hoa-dang-vu-lan", "hoi-an"];
    return { index: findIndexById(ramPool[lMonth % ramPool.length]), specialLabel: "Ngày Rằm" };
  }
  if (!isLeap && lDay === 1) {
    const m1Pool = ["chua-mot-cot", "tu-quy-tung-cuc-truc-mai", "chua-huong", "le-phat-dan"];
    return { index: findIndexById(m1Pool[lMonth % m1Pool.length]), specialLabel: "Ngày Mùng 1" };
  }

  // Ngày thường: xoay vòng mượt qua toàn bộ 59 họa phẩm
  const dayOrdinal = Math.floor(Date.UTC(sYear, sMonth - 1, sDay) / 86400000);
  const idx = ((dayOrdinal % FOLK_PAINTINGS.length) + FOLK_PAINTINGS.length) % FOLK_PAINTINGS.length;
  return { index: idx, specialLabel: null };
}
