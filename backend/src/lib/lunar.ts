/**
 * Astronomical Vietnamese Lunar Calendar Engine (Ho Ngoc Duc algorithm, UTC+7)
 * Provides exact Solar <-> Lunar conversion, Can Chi, 60 Hoa Giap Nap Am,
 * 12 Gio Hoang Dao, 12 Truc, 28 Nhi Thap Bat Tu, 24 Tiet Khi, Hy/Tai Than,
 * Khong Minh Xuat Hanh, Ly Thuan Phong, Holidays & Folk Proverbs.
 */

const PI = Math.PI;
const VN_TZ = 7;

export const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export const CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
export const CHI_ANIMAL = [
  "Con Chuột", "Con Trâu", "Con Hổ", "Con Mèo",
  "Con Rồng", "Con Rắn", "Con Ngựa", "Con Dê",
  "Con Khỉ", "Con Gà", "Con Chó", "Con Lợn",
];
export const WEEKDAYS_VI = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

export const NAP_AM_30: Array<{ name: string; element: string }> = [
  { name: "Hải Trung Kim", element: "Kim" },
  { name: "Lư Trung Hỏa", element: "Hỏa" },
  { name: "Đại Lâm Mộc", element: "Mộc" },
  { name: "Lộ Bàng Thổ", element: "Thổ" },
  { name: "Kiếm Phong Kim", element: "Kim" },
  { name: "Sơn Đầu Hỏa", element: "Hỏa" },
  { name: "Giản Hạ Thủy", element: "Thủy" },
  { name: "Thành Đầu Thổ", element: "Thổ" },
  { name: "Bạch Lạp Kim", element: "Kim" },
  { name: "Dương Liễu Mộc", element: "Mộc" },
  { name: "Tuyền Trung Thủy", element: "Thủy" },
  { name: "Ốc Thượng Thổ", element: "Thổ" },
  { name: "Tích Lịch Hỏa", element: "Hỏa" },
  { name: "Tùng Bách Mộc", element: "Mộc" },
  { name: "Trường Lưu Thủy", element: "Thủy" },
  { name: "Sa Trung Kim", element: "Kim" },
  { name: "Sơn Hạ Hỏa", element: "Hỏa" },
  { name: "Bình Địa Mộc", element: "Mộc" },
  { name: "Bích Thượng Thổ", element: "Thổ" },
  { name: "Kim Bạch Kim", element: "Kim" },
  { name: "Phúc Đăng Hỏa", element: "Hỏa" },
  { name: "Thiên Hà Thủy", element: "Thủy" },
  { name: "Đại Trạch Thổ", element: "Thổ" },
  { name: "Thoa Xuyến Kim", element: "Kim" },
  { name: "Tang Đố Mộc", element: "Mộc" },
  { name: "Đại Khê Thủy", element: "Thủy" },
  { name: "Sa Trung Thổ", element: "Thổ" },
  { name: "Thiên Thượng Hỏa", element: "Hỏa" },
  { name: "Thạch Lựu Mộc", element: "Mộc" },
  { name: "Đại Hải Thủy", element: "Thủy" },
];

const TIET_KHI_24 = [
  { name: "Xuân Phân", season: "Xuân", desc: "Ngày đêm bằng nhau, vạn vật sinh sôi", advice: "Thích hợp khởi công, gieo trồng, mở rộng hợp tác." },
  { name: "Thanh Minh", season: "Xuân", desc: "Trời trong sáng, ấm áp", advice: "Nên tảo mộ tri ân tổ tiên, du xuân, dọn dẹp nhà cửa." },
  { name: "Cốc Vũ", season: "Xuân", desc: "Mưa rào tưới mát mùa màng", advice: "Thuận lợi học hành, ký kết, bồi dưỡng sức khỏe." },
  { name: "Lập Hạ", season: "Hạ", desc: "Bắt đầu mùa hè, dương khí vượng", advice: "Nên giữ tâm bình hòa, ăn thanh mát, đẩy mạnh công việc." },
  { name: "Tiểu Mãn", season: "Hạ", desc: "Lúa chắc hạt, nắng ấm rực rỡ", advice: "Thích hợp thu hoạch bước đầu, giao dịch tài chính." },
  { name: "Mang Chủng", season: "Hạ", desc: "Mùa gieo cấy bận rộn", advice: "Chú trọng kiên trì, hoàn thiện kế hoạch dài hạn." },
  { name: "Hạ Chí", season: "Hạ", desc: "Ngày dài nhất năm, dương cực sinh âm", advice: "Tránh làm việc quá sức, ưu tiên dưỡng tâm và gia đạo." },
  { name: "Tiểu Thử", season: "Hạ", desc: "Nắng nóng bắt đầu tăng", advice: "Nên cẩn trọng lời nói, giữ mát cơ thể và hòa khí." },
  { name: "Đại Thử", season: "Hạ", desc: "Đỉnh điểm nắng nóng mùa hạ", advice: "Thích hợp làm việc trong nhà, tránh xuất hành đường dài giữa trưa." },
  { name: "Lập Thu", season: "Thu", desc: "Khởi đầu mùa thu, gió heo may", advice: "Thuận lợi thu gom tài lộc, sắp xếp lại tài chính gia đình." },
  { name: "Xử Thử", season: "Thu", desc: "Nắng nóng dần dịu lại", advice: "Thích hợp cúng lễ báo hiếu, họp mặt gia tộc." },
  { name: "Bạch Lộ", season: "Thu", desc: "Sương trắng đọng buổi sớm", advice: "Giữ ấm buổi sáng, tốt cho cưới hỏi và nhập trạch." },
  { name: "Thu Phân", season: "Thu", desc: "Ngày đêm cân bằng, tiết thu dịu mát", advice: "Rất đẹp cho việc trọng đại, đàm phán và đoàn viên." },
  { name: "Hàn Lộ", season: "Thu", desc: "Sương lạnh dần về", advice: "Chăm sóc sức khỏe người cao tuổi, củng cố nền tảng." },
  { name: "Sương Giáng", season: "Thu", desc: "Sương xuống nhiều, cuối thu", advice: "Tốt cho tu sửa nhà cửa, chuẩn bị cho mùa đông." },
  { name: "Lập Đông", season: "Đông", desc: "Bắt đầu mùa đông, khí trời se lạnh", advice: "Thích hợp tích trữ, tẩm bổ, lập kế hoạch cuối năm." },
  { name: "Tiểu Tuyết", season: "Đông", desc: "Khí lạnh tăng, trời nhiều mây", advice: "Giữ ấm, ưu tiên việc nội bộ và sum vầy gia đình." },
  { name: "Đại Tuyết", season: "Đông", desc: "Mùa đông lạnh sâu", advice: "Thích hợp tổng kết năm cũ, giữ ấm dưỡng sinh và tri ân." },
  { name: "Đông Chí", season: "Đông", desc: "Đêm dài nhất năm, âm cực sinh dương", advice: "Rất tốt cho lễ cúng tổ tiên, đoàn tụ gia đình." },
  { name: "Tiểu Hàn", season: "Đông", desc: "Rét nhẹ đầu tháng Chạp", advice: "Chuẩn bị sắm Tết, thanh toán công nợ cũ." },
  { name: "Đại Hàn", season: "Đông", desc: "Rét đậm cuối năm", advice: "Dọn dẹp ban thờ, bao sái chuẩn bị đón Xuân mới." },
  { name: "Lập Xuân", season: "Xuân", desc: "Khởi đầu năm mới thiên văn, vạn vật hồi sinh", advice: "Rất tốt cho khai xuân, xuất hành, khởi sự mới." },
  { name: "Vũ Thủy", season: "Xuân", desc: "Mưa xuân ấm áp", advice: "Thuận lợi gieo duyên, khai trương, cầu tài." },
  { name: "Kinh Trập", season: "Xuân", desc: "Sấm xuân đánh thức vạn vật", advice: "Mạnh mẽ triển khai dự án mới, đột phá sự nghiệp." },
];

const HOANG_DAO_STARS = [
  { name: "Thanh Long", isGood: true },
  { name: "Minh Đường", isGood: true },
  { name: "Thiên Hình", isGood: false },
  { name: "Chu Tước", isGood: false },
  { name: "Kim Quỹ", isGood: true },
  { name: "Thiên Đức", isGood: true },
  { name: "Bạch Hổ", isGood: false },
  { name: "Ngọc Đường", isGood: true },
  { name: "Thiên Lao", isGood: false },
  { name: "Huyền Vũ", isGood: false },
  { name: "Tư Mệnh", isGood: true },
  { name: "Câu Trận", isGood: false },
];

// Start Chi index of Thanh Long for each lunar month (1..12)
const MONTH_THANH_LONG_START = [0, 0, 2, 4, 6, 8, 10, 0, 2, 4, 6, 8, 10];

// Auspicious hour chi indices based on day's Chi % 6 (Tý/Ngọ, Sửu/Mùi, Dần/Thân, Mão/Dậu, Thìn/Tuất, Tỵ/Hợi)
const DAY_GIO_HOANG_DAO: number[][] = [
  [0, 1, 3, 6, 8, 9],   // Tý, Ngọ
  [2, 3, 5, 8, 10, 11], // Sửu, Mùi
  [0, 1, 4, 5, 7, 10],  // Dần, Thân
  [0, 2, 3, 6, 7, 9],   // Mão, Dậu
  [2, 4, 5, 8, 9, 11],  // Thìn, Tuất
  [1, 4, 6, 7, 10, 11], // Tỵ, Hợi
];

const GIO_TIME_RANGES = [
  "23:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00",
  "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00",
  "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00",
];

const TRUC_12 = [
  {
    name: "Kiến",
    hanNom: "Trực Kiến (建) — Khởi lập & vượng sinh",
    quality: "Tốt",
    summary:
      "Trực Kiến là ngày mở đầu chu kỳ Thập Nhị Kiến Trừ, ứng với Nguyệt Kiến đương lệnh, dương khí vượng thịnh và sinh cơ đang lên mạnh mẽ. Theo Ngọc Hạp Thông Thư, ngày Kiến chủ về sự khởi đầu, gieo mầm, mở mang danh vị và thiết lập nền tảng lâu dài; càng cát lợi khi kết hợp với giờ Hoàng Đạo.",
    origin:
      "Trong lịch pháp cổ truyền, chữ 'Kiến' (建) có nghĩa là kiến lập, dựng đặt và khởi nguồn. Khi Địa Chi của ngày trùng khớp với Địa Chi của tháng (Nguyệt Kiến đương quyền), khí trời đất hội tụ mạnh nhất ở thế sinh trưởng. Cổ nhân gọi đây là 'Vương Nhật' (ngày Vua) — rất tốt để mở đường, khởi sự, cầu danh và đặt nền móng, nhưng vì dương khí quá vượng nên kỵ việc đào xới sâu xuống lòng đất hay chôn cất (thuộc âm sự).",
    categories: {
      work: "Rất vượng cho việc nhậm chức, nhận nhiệm vụ mới, ra mắt dự án, nộp đơn ứng tuyển, đàm phán mở đầu hợp tác, khai bút, nhập học và khai trương quy mô vừa và nhỏ. Dễ được cấp trên hoặc quý nhân nâng đỡ.",
      love: "Thuận lợi cho việc dạm ngõ, ăn hỏi, đính hôn, tỏ tình, ra mắt hai họ hoặc hàn gắn tình cảm. Riêng lễ cưới đại sự nên phối hợp thêm giờ Hoàng Đạo và tránh ngày phạm Sát Chủ.",
      travel: "Xuất hành cầu danh, đi công tác, gặp gỡ đối tác hay thăm hỏi trưởng bối đều cát lành, dễ gặp người tốt chỉ dẫn. Nên khởi hành theo hướng Hỷ Thần hoặc Tài Thần trong ngày để tăng thêm may mắn.",
      avoid: "Kỵ nhất là động thổ đào móng sâu, đào giếng, phá thổ sửa mộ, an táng, xây dựng kho tàng lớn và đi thuyền vượt sông biển khi thời tiết xấu. Nếu bất khả kháng phải khởi công nhỏ, cần chọn khung giờ Đại An hoặc Tiểu Cát và làm lễ trình thổ công cẩn trọng.",
    },
    good: "Xuất hành cầu danh, nhậm chức, nhận việc mới, khai trương quy mô vừa, ký kết hợp tác ban đầu, đính hôn, dạm ngõ, gieo trồng, nhập học, lập kế hoạch dự án mới, thăm hỏi quý nhân",
    bad: "Động thổ đào sâu, đào giếng, phá thổ phần mộ, an táng, xây dựng kho tàng lớn, đi thuyền vượt sông biển lúc gió lớn",
    advice:
      "Nên khởi sự các việc mang tính mở đầu vào khung giờ Hoàng Đạo và xuất hành theo hướng Hỷ Thần hoặc Tài Thần để nhân đôi cát khí. Với việc động thổ, xây nhà lớn hay an táng, nên ưu tiên dời sang ngày Trực Thành, Trực Khai hoặc Trực Mãn.",
    poem: "Kiến nhật nghi xuất hành,\nNhậm chức đắc công danh.\nGieo trồng khai sự mới,\nKỵ động thổ táng phần.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Kiến rất hợp xuất hành, nhận chức dễ thành công danh, trồng trọt và mở việc mới đều vượng; riêng động thổ đào đất và mai táng thì nên kiêng.",
  },
  {
    name: "Trừ",
    hanNom: "Trực Trừ (除) — Tống cựu nghinh tân",
    quality: "Tốt",
    summary:
      "Trực Trừ mang ý nghĩa gạt bỏ cái cũ, thanh lọc trược khí để đón nguồn năng lượng mới hanh thông. Đây là ngày rất lành cho việc chữa trị, bao sái bàn thờ, dọn dẹp nhà cửa và hóa giải những tồn đọng kéo dài.",
    origin:
      "Chữ 'Trừ' (除) nghĩa là trừ bỏ, gột rửa và đổi mới. Đứng ngay sau Trực Kiến, Trực Trừ đóng vai trò dọn sạch chướng ngại, tiêu trừ bệnh tật và tà khí để mở lối cho vận trình hanh thông.",
    categories: {
      work: "Rất tốt để thanh lý dự án cũ, dọn dẹp sổ sách, cắt bỏ quy trình rườm rà, sửa lỗi hệ thống và giải quyết tồn đọng. Chưa nên vội ký cam kết mở rộng quy mô quá lớn.",
      love: "Phù hợp để hóa giải hiểu lầm, nói chuyện thẳng thắn gỡ nút thắt gia đạo, bao sái ban thờ gia tiên cầu bình an. Hôn lễ lớn nên chọn ngày Trực Mãn, Định hoặc Thành.",
      travel: "Thuận lợi cho việc đi khám chữa bệnh, thăm thầy thuốc, đi lễ chùa giải hạn hoặc chuyến đi ngắn nhằm giải quyết công việc dở dang.",
      avoid: "Kỵ xuất tiền cho vay số lượng lớn, ký kết đại sự mạo hiểm hoặc nhậm chức đi xa lâu ngày. Tránh vội vàng mở đầu việc lớn khi chưa dứt điểm việc cũ.",
    },
    good: "Chữa bệnh, khám sức khỏe, dọn dẹp bao sái bàn thờ, tế lễ giải hạn, phá dỡ công trình cũ, cắt bỏ thói quen xấu, thanh lý tồn kho, trừ phục",
    bad: "Ký kết đại sự mở rộng quy mô lớn, nhậm chức đi xa, xuất tiền cho vay lớn, cưới hỏi vội vàng",
    advice:
      "Rất thích hợp để dứt điểm việc cũ, sắp xếp lại không gian sống và chăm sóc sức khỏe. Tránh đầu tư mạo hiểm hoặc ký cam kết tài chính quá lớn trong ngày này.",
    poem: "Trừ nhật trừ tai ương,\nChữa bệnh đắc an khang.\nBao sái cùng tế lễ,\nTống cựu đón cát tường.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Trừ tiêu trừ tai ách, chữa bệnh mau lành, dọn dẹp thờ cúng để tiễn cũ đón mới cát tường.",
  },
  {
    name: "Mãn",
    hanNom: "Trực Mãn (滿) — Viên mãn & sung túc",
    quality: "Tốt",
    summary:
      "Trực Mãn tượng trưng cho sự đầy đặn, tròn trịa và sinh sôi tài lộc. Trong lịch cổ truyền, ngày Mãn đặc biệt vượng cho hỷ sự, giao thương buôn bán, thu nạp của cải và ký kết những thỏa thuận mang lại lợi ích bền vững.",
    origin:
      "Chữ 'Mãn' (滿) nghĩa là tròn đầy, phong túc và dư dả. Khí vận ngày này như nước đầy hồ, lúa chín trĩu bông — rất lợi cho việc thu nạp, mở mang kinh doanh và hỷ khánh gia môn.",
    categories: {
      work: "Cực kỳ thuận lợi cho khai trương, mở bán, ký kết hợp đồng thương mại, nhập hàng vào kho, mở tài khoản và giao dịch tài chính.",
      love: "Rất đẹp cho cưới hỏi, nạp tài, dạm ngõ, tiệc mừng thọ và đoàn tụ gia đình; tượng trưng cho sự sum vầy đủ đầy.",
      travel: "Xuất hành giao thương, đi gặp khách hàng hoặc cầu tài đều dễ đạt kết quả mỹ mãn, thu lợi trọn vẹn.",
      avoid: "Kỵ động thổ đào đất sâu, chôn cất, kiện tụng tranh chấp và uống thuốc trị bệnh mới phát (theo cổ thư, chữ 'Mãn' khiến bệnh dễ kéo dài nếu khởi trị sai giờ).",
    },
    good: "Cưới hỏi, nạp tài, khai trương cửa hàng, nhập kho, cầu tài, xuất hành giao dịch, ký kết hợp đồng, lễ tế tạ ơn, cắt may trang phục mới",
    bad: "Động thổ đào đất sâu, chôn cất, kiện tụng tranh chấp, uống thuốc trị bệnh nặng",
    advice:
      "Thích hợp triển khai các hoạt động gia tăng tài sản, mở bán, cưới hỏi và gặp gỡ đối tác. Giữ tâm thế khiêm hòa để lộc bền lâu.",
    poem: "Mãn nhật chủ vinh hoa,\nKhai trương lợi gần xa.\nHôn nhân thêm viên mãn,\nTài lộc tự vào nhà.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Mãn chủ về vinh hoa đầy đủ, khai trương buôn bán thuận lợi, cưới hỏi trọn vẹn và tài lộc dồi dào.",
  },
  {
    name: "Bình",
    hanNom: "Trực Bình (平) — Bình hòa & ổn định",
    quality: "Bình",
    summary:
      "Trực Bình chủ về sự cân bằng, yên ổn và ôn hòa, không quá xung sát nhưng cũng không bùng phát mạnh. Mọi việc thường nhật, tu sửa nhẹ và giao lưu tình cảm đều diễn ra suôn sẻ, êm đẹp.",
    origin:
      "Chữ 'Bình' (平) nghĩa là phẳng lặng, công bằng và điều hòa. Năng lượng ngày này trung tính, không nghiêng về cực đoan, thích hợp duy trì nhịp độ ổn định và tu bổ những gì đã có.",
    categories: {
      work: "Tốt cho công việc thường nhật, bảo trì máy móc, sơn sửa cửa hàng, họp nhóm điều phối và giải quyết công việc theo kế hoạch sẵn có.",
      love: "Êm ấm, hòa thuận; phù hợp thăm hỏi họ hàng, họp mặt bạn bè và giữ gìn nếp nhà yên vui.",
      travel: "Đi lại bình an, ít trở ngại; hợp với các chuyến đi công tác định kỳ hoặc du ngoạn thư giãn.",
      avoid: "Tránh khởi công công trình đại sự, kiện tụng tranh chấp, đào giếng hoặc dồn toàn bộ vốn liếng đầu tư mạo hiểm.",
    },
    good: "Sửa sang đường sá, sơn sửa trang trí nhà cửa, tu bổ vật dụng, giao tế thăm hỏi, họp mặt gia đình, học tập nghiên cứu",
    bad: "Khởi công công trình trọng đại, tranh chấp kiện cáo, xuất vốn đầu tư rủi ro cao, đào giếng",
    advice:
      "Nên tập trung củng cố công việc hiện tại, giữ nhịp độ ổn định và vun đắp quan hệ gia đình, đồng nghiệp.",
    poem: "Bình nhật sự bình hòa,\nTu sửa lợi gần xa.\nChớ nên gây tranh tụng,\nGiữ vững nếp yên nhà.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Bình mọi việc êm đềm, thuận lợi tu sửa chỉnh trang, tránh kiện tụng để gia đạo luôn an yên.",
  },
  {
    name: "Định",
    hanNom: "Trực Định (定) — An định & bền vững",
    quality: "Tốt",
    summary:
      "Trực Định tượng trưng cho sự vững chãi, an bài và gắn kết lâu dài. Cát khí của ngày Định giúp các quyết định hệ trọng như hôn nhân, ký kết, nhập học và an vị bàn thờ được bền chặt, ít biến động.",
    origin:
      "Chữ 'Định' (定) nghĩa là ổn định, định đoạt và vững vàng như núi. Trong Thập Nhị Kiến Trừ, ngày Định thuộc nhóm cát nhật rất mạnh cho những việc cần sự lâu dài và cam kết bền chặt.",
    categories: {
      work: "Rất tốt để ký hợp đồng dài hạn, chốt điều khoản đối tác, nhậm chức, nhập học, mua bán nhà đất và thiết lập quy chế lâu dài.",
      love: "Cực kỳ cát lợi cho cưới hỏi, đính hôn, lập hôn thú và an vị bàn thờ gia tiên — chủ về gia đạo bền vững trăm năm.",
      travel: "Phù hợp xuất hành đường bộ có lịch trình rõ ràng; hạn chế đi xa đường thủy khi thời tiết biến động.",
      avoid: "Kỵ kiện tụng tranh chấp (dễ kéo dài khó dứt), chữa bệnh cấp tính cần thay đổi phác đồ và di chuyển thay đổi chỗ ở liên tục.",
    },
    good: "Cưới hỏi, đính hôn, ký hợp đồng dài hạn, nhập học, lập giao ước, an vị bàn thờ, mua bán bất động sản, nhậm chức",
    bad: "Kiện tụng tranh chấp, xuất hành đi xa đường thủy, chữa bệnh cấp tính, di chuyển liên tục",
    advice:
      "Rất đẹp để chốt các quyết định dài hơi và nghi lễ trọng đại. Nếu đi xa nên chọn khung giờ Đại An hoặc Tiểu Cát.",
    poem: "Định nhật vạn sự yên,\nKết ước phúc lâu bền.\nHôn nhân cùng nhập học,\nGia đạo ắt bình yên.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Định vạn sự an ổn, lập giao ước lâu bền, cưới hỏi và học hành đều mang lại phúc lành bền vững.",
  },
  {
    name: "Chấp",
    hanNom: "Trực Chấp (執) — Cố thủ & xây dựng",
    quality: "Bình",
    summary:
      "Trực Chấp mang khí chất kiên định, giữ gìn và xây đắp nền móng. Ngày này thuận lợi cho việc thi công tu tạo, tuyển chọn nhân sự, ký kết giữ mối và bảo toàn thành quả đã gây dựng.",
    origin:
      "Chữ 'Chấp' (執) nghĩa là nắm giữ, chấp chưởng và kiên trì. Khí ngày này thiên về bảo toàn và xây dựng chắc chắn hơn là mở rộng ồ ạt hay chi xuất lớn.",
    categories: {
      work: "Thuận lợi cho tuyển dụng nhân sự, xây dựng tu tạo cơ sở vật chất, lập sổ sách kiểm toán và ký kết bảo vệ quyền lợi.",
      love: "Ổn định, thiên về vun vén và giữ gìn hòa khí; thích hợp trồng cây cảnh, sửa sang tổ ấm.",
      travel: "Đi lại gần bình thường; không quá vượng cho xuất hành xa cầu tài lớn hoặc chuyển nơi ở đột ngột.",
      avoid: "Kỵ khai trương mở mới quy mô lớn, xuất tiền cho vay và thay đổi chỗ ở gấp gáp.",
    },
    good: "Xây dựng, tu tạo tường móng, trồng cây, tuyển dụng nhân sự, khởi tạo công trình nhỏ, ký kết bảo vệ quyền lợi, lập sổ sách",
    bad: "Khai trương mở mới quy mô lớn, xuất tiền cho vay, chuyển nhà đột ngột, xuất hành đi xa cầu tài",
    advice:
      "Phù hợp để củng cố nội lực, hoàn thiện chi tiết dự án và kiểm soát tài chính chặt chẽ thay vì mở rộng dàn trải.",
    poem: "Chấp nhật lợi xây nền,\nCố thủ giữ cho bền.\nKhai trương nên chọn khác,\nTu tạo ắt bình yên.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Chấp rất lợi cho việc dựng nền tu tạo và giữ vững thành quả, còn khai trương mới nên chọn ngày cát khác.",
  },
  {
    name: "Phá",
    hanNom: "Trực Phá (破) — Nguyệt Phá tương xung",
    quality: "Xấu",
    summary:
      "Trực Phá là ngày Nhật Nguyệt tương xung, địa chi ngày xung khắc trực tiếp với địa chi tháng nên dễ sinh hao tổn nếu khởi tạo việc mới. Tuy nhiên, ngày Phá lại đắc lực cho việc phá dỡ cũ kỹ, chữa bệnh và cắt bỏ điều bất lợi.",
    origin:
      "Chữ 'Phá' (破) nghĩa là phá vỡ, xung phá. Do Địa Chi ngày lục xung với Nguyệt Kiến của tháng nên khí trường dao động mạnh — bất lợi cho xây dựng, kết nối nhưng lại hữu ích khi cần dỡ bỏ cái cũ nát.",
    categories: {
      work: "Chỉ nên xử lý công việc phá dỡ, thanh lý hàng tồn, sửa chữa khắc phục sự cố; tuyệt đối tránh khai trương hay ký hợp đồng lớn.",
      love: "Dễ phát sinh tranh cãi nhỏ nếu nóng nảy; cần giữ lời ăn tiếng nói hòa nhã và tránh tổ chức cưới hỏi, đính hôn.",
      travel: "Hạn chế xuất hành xa cầu tài; nếu có việc gấp phải đi nên chọn giờ Đại An, Tiểu Cát và kiểm tra kỹ phương tiện.",
      avoid: "Đại kỵ cưới hỏi, khai trương, động thổ xây mới, nhập trạch và đầu tư tài chính lớn. Hóa giải bằng cách tập trung dọn dẹp, chữa bệnh hoặc làm việc thiện.",
    },
    good: "Phá dỡ nhà cũ, tháo dỡ công trình xuống cấp, chữa bệnh, thanh lý đồ hỏng, giải trừ ràng buộc bất lợi",
    bad: "Cưới hỏi, khai trương, động thổ xây mới, nhập trạch, ký kết hợp đồng quan trọng, xuất hành cầu tài",
    advice:
      "Tránh các đại sự hỷ khánh và đầu tư mới; nếu buộc phải xử lý công việc, hãy chọn khung giờ Hoàng Đạo và giữ sự cẩn trọng tối đa.",
    poem: "Phá nhật kỵ khai trương,\nHôn nhân dễ dở dang.\nChỉ nên trừ cũ nát,\nChữa bệnh đắc an khang.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Phá kiêng khai trương và cưới hỏi, chỉ thích hợp dỡ bỏ cái cũ và điều trị bệnh tật.",
  },
  {
    name: "Nguy",
    hanNom: "Trực Nguy (危) — Cẩn trọng & cầu an",
    quality: "Xấu",
    summary:
      "Trực Nguy nhắc nhở sự cẩn trọng trước những rủi ro tiềm ẩn, nhất là khi đi lại đường xa hoặc làm việc trên cao. Ngược lại, đây là ngày tốt để tĩnh tâm, cúng lễ cầu bình an và làm việc thiện tích đức.",
    origin:
      "Chữ 'Nguy' (危) mang nghĩa cao chênh vênh, nhắc nhở con người biết tiết chế và phòng ngừa bất trắc. Trong dân gian, ngày Nguy là dịp tốt để tu tâm, cầu phúc và tránh các hành động mạo hiểm.",
    categories: {
      work: "Làm tốt các công việc bàn giấy, rà soát rủi ro và lập phương án dự phòng; tránh khởi công lớn hoặc mở cửa hàng mới.",
      love: "Nên dành thời gian chăm sóc sức khỏe người thân, lễ bái gia tiên cầu an; tránh tổ chức hỷ sự lớn.",
      travel: "Cẩn trọng tối đa khi đi sông nước, leo núi hoặc di chuyển đường đèo dốc; không nên vội vàng.",
      avoid: "Kỵ leo cao, lợp mái, đi sông biển, khởi công nhà cao tầng và ký kết đầu tư mạo hiểm.",
    },
    good: "Cúng lễ cầu an, tế tự gia tiên, an sàng, nghỉ ngơi dưỡng sức, đọc sách, làm việc thiện nguyện",
    bad: "Leo cao, đi sông biển, khởi công công trình lớn, cưới hỏi, mở cửa hàng, ký kết mạo hiểm",
    advice:
      "Nên tiết chế tốc độ, chú ý an toàn giao thông và lao động; ưu tiên các việc nhẹ nhàng, an toàn trong nhà.",
    poem: "Nguy nhật chớ trèo cao,\nSông nước giữ thân nào.\nCầu an cùng tế lễ,\nTĩnh tâm phúc dồi dào.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Nguy tránh trèo cao và đi sông nước, nên giữ tâm tĩnh lặng, cầu an lễ bái thì phúc lành dồi dào.",
  },
  {
    name: "Thành",
    hanNom: "Trực Thành (成) — Tam Hợp thành tựu",
    quality: "Tốt",
    summary:
      "Trực Thành nằm trong thế Tam Hợp với Nguyệt Kiến, là một trong hai ngày Đại Cát bậc nhất của Thập Nhị Kiến Trừ. Cát khí hội tụ mạnh mẽ giúp trăm sự khởi đầu đều dễ gặt hái thành công mỹ mãn.",
    origin:
      "Chữ 'Thành' (成) nghĩa là thành tựu, hoàn mỹ và trọn vẹn. Vì hội đủ thế Tam Hợp vượng khí của tháng, cổ nhân xem Trực Thành là ngày hoàng kim cho hầu hết mọi đại sự dương cơ.",
    categories: {
      work: "Đại cát cho khai trương, động thổ, ký kết hợp đồng lớn, nhậm chức, ra mắt sản phẩm, mua xe và mở rộng kinh doanh.",
      love: "Rất đẹp cho lễ cưới, ăn hỏi, nhập trạch về nhà mới và các buổi lễ đoàn viên hỷ khánh.",
      travel: "Xuất hành cầu tài, đi công tác ký kết hay thăm hỏi đối tác đều dễ gặp quý nhân, đi đến nơi về đến chốn.",
      avoid: "Chỉ nên tránh kiện tụng, tranh cãi lời qua tiếng lại để không làm tổn hao cát khí của ngày Đại Cát.",
    },
    good: "Khai trương, cưới hỏi, nhập trạch, ký kết hợp đồng lớn, động thổ, xuất hành, nhậm chức, mua xe, lập giao ước",
    bad: "Kiện tụng, tranh chấp lời qua tiếng lại, gây hiềm khích",
    advice:
      "Ngày vàng để tiến hành các việc trọng đại trong đời người và kinh doanh. Tránh tranh cãi để giữ trọn vượng khí.",
    poem: "Thành nhật đại cát xương,\nTrăm việc đều hanh thông.\nKhai trương cùng giá thú,\nPhúc lộc mãi tương phùng.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Thành là ngày đại cát, trăm việc đều thuận buồm xuôi gió, khai trương cưới hỏi đều đắc phúc lộc.",
  },
  {
    name: "Thu",
    hanNom: "Trực Thu (收) — Thu hoạch & tích trữ",
    quality: "Bình",
    summary:
      "Trực Thu chủ về sự thu liễm, gặt hái thành quả và cất giữ bền chặt. Rất thuận lợi cho việc thu hồi công nợ, nhập kho, tổng kết sổ sách, học hành và chốt lại những việc đã gieo từ trước.",
    origin:
      "Chữ 'Thu' (收) nghĩa là thu gặt, gom tụ và cất giữ. Khí trời đất trong ngày hướng vào bên trong, rất tốt để gặt hái kết quả nhưng kém thuận cho việc bung mở mới.",
    categories: {
      work: "Rất tốt cho thu hồi công nợ, chốt doanh số, nhập kho hàng hóa, nghiệm thu dự án, tổng kết báo cáo và học tập.",
      love: "Thuận hòa, phù hợp thăm hỏi người thân và chăm lo nếp sinh hoạt gia đình.",
      travel: "Tốt cho chuyến đi thu hồi kết quả, nhận hàng hoặc trở về; hạn chế xuất hành xa để khởi tạo thương vụ mới.",
      avoid: "Kỵ khai trương mở mới quy mô lớn, tang lễ và động thổ mở rộng đất đai.",
    },
    good: "Thu hoạch, đòi nợ, thu hồi vốn, cất giữ tài sản, nhập kho, học tập, tổng kết công việc, ký nhận bàn giao",
    bad: "Khai trương mở mới quy mô lớn, tang lễ, xuất hành đi xa cầu tài lớn, động thổ mở rộng",
    advice:
      "Tận dụng ngày này để thu gọn đầu mối, chốt doanh thu và tích lũy nguồn lực cho chu kỳ mới.",
    poem: "Thu nhật lợi thu tài,\nNhập kho lộc chẳng phai.\nHọc hành cùng tổng kết,\nMở mới hãy chờ mai.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Thu lợi về thu tài nhập kho, học tập và tổng kết; việc khai mở mới nên chờ sang ngày Trực Khai.",
  },
  {
    name: "Khai",
    hanNom: "Trực Khai (開) — Khai thông vạn sự",
    quality: "Tốt",
    summary:
      "Trực Khai mang ý nghĩa mở cửa đón phúc, khai thông mọi bế tắc, sánh ngang Trực Thành về độ cát lành. Mọi việc mở mang, khởi công, khai trương, cưới hỏi và xuất hành đều được quý nhân trợ lực.",
    origin:
      "Chữ 'Khai' (開) nghĩa là mở rộng, khai thông và đón nhận. Khí trường thông thoáng, hanh thông bậc nhất trong tháng — cực kỳ thuận lợi cho những bước ngoặt quan trọng.",
    categories: {
      work: "Đại cát cho khai trương, động thổ, khởi công dự án, ký kết hợp đồng, nhậm chức, khai bút và mở rộng thị trường.",
      love: "Rất đẹp cho cưới hỏi, đính hôn, nhập trạch và mở tiệc hỷ khánh gia đình.",
      travel: "Xuất hành xa hay gần đều gặp thuận lợi, dễ mở ra cơ hội mới và gặp người tương trợ.",
      avoid: "Chỉ kỵ việc an táng, phá thổ phần mộ và kiện tụng tranh chấp.",
    },
    good: "Khai trương, động thổ, cưới hỏi, xuất hành, nhập trạch, ký kết, nhậm chức, khai bút, mở tài khoản, khởi công dự án",
    bad: "An táng, phá thổ phần mộ, tranh tụng kiện cáo",
    advice:
      "Cực kỳ tốt cho các bước ngoặt mới trong sự nghiệp và gia đạo; kết hợp giờ Hoàng Đạo để đạt hiệu quả cao nhất.",
    poem: "Khai nhật mở vận hanh,\nKhởi sự ắt công thành.\nKhai trương cùng xuất hành,\nQuý nhân trợ an lành.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Khai mở vận hanh thông, khởi sự dễ thành công, khai trương xuất hành đều có quý nhân phù trợ.",
  },
  {
    name: "Bế",
    hanNom: "Trực Bế (閉) — Khép lại & tích trữ",
    quality: "Xấu",
    summary:
      "Trực Bế là ngày khép lại vòng 12 Trực, khí vận có xu hướng thu đóng nên không thuận cho việc mở mang hay khởi sự lớn. Bù lại, rất hợp cho các việc che chắn, lấp hố, tu sửa tường rào và bảo quản tài sản.",
    origin:
      "Chữ 'Bế' (閉) nghĩa là đóng kín, kết thúc một chu kỳ để chuẩn bị cho vòng sinh trưởng mới. Do khí vận khép lại, cổ nhân khuyên nên thủ hơn công, bảo vệ tài sản thay vì mở mang.",
    categories: {
      work: "Phù hợp kiểm kê kho bãi, sao lưu dữ liệu, rà soát bảo mật, thu dọn cuối kỳ; tránh khai trương hay ký hợp đồng mới.",
      love: "Nên giữ nếp sinh hoạt yên tĩnh, nghỉ ngơi bên gia đình; tránh tổ chức cưới hỏi hay họp mặt ồn ào.",
      travel: "Hạn chế xuất hành đi xa cầu tài; nếu đi công việc thường nhật nên khởi hành vào giờ Hoàng Đạo.",
      avoid: "Kỵ khai trương, cưới hỏi, động thổ xây mới, nhậm chức, xuất hành xa và chữa các bệnh về mắt.",
    },
    good: "Đắp đê, lấp hố, tu sửa tường rào cửa ngõ, cất trữ tài sản, thu dọn kho bãi, kiểm kê nội bộ",
    bad: "Khai trương, cưới hỏi, xuất hành đi xa, động thổ xây mới, nhậm chức, chữa mắt",
    advice:
      "Nên dùng ngày này để đóng gói, bảo vệ thành quả và nghỉ ngơi tái tạo năng lượng trước khi bước sang chu kỳ Trực Kiến mới.",
    poem: "Bế nhật kỵ khai trương,\nXuất hành dễ vấn vương.\nChỉ nên che chắn kín,\nCất giữ giữ an khang.",
    poemExplain:
      "Nghĩa thơ: Ngày Trực Bế kiêng khai trương và đi xa, chỉ nên tu sửa che chắn và cất giữ tài sản cho an toàn.",
  },
];

const SAO_28 = [
  { name: "Giác", fullName: "Giác Mộc Giao (Con Giao Long)", quality: "Tốt", element: "Mộc", good: "Tạo tác, cưới hỏi, xuất hành, nhậm chức, thi cử, cắt may", bad: "An táng, sửa mộ, xây dựng phần âm", exception: "Gặp ngày Dần, Ngọ, Tuất càng thêm cát lợi; kỵ nhất việc chôn cất dễ phạm trùng.", poem: "Giác tinh tạo tác chủ vinh xương,\nNgoại tiến điền tài cập nữ lang.\nGiá thú hôn nhân sinh quý tử,\nVăn nhân cập đệ kiến quân vương." },
  { name: "Cang", fullName: "Cang Kim Long (Con Rồng)", quality: "Xấu", element: "Kim", good: "Cắt may, dọn dẹp nhà cửa, tu tâm dưỡng tính", bad: "Cưới hỏi, động thổ, đi thuyền, khởi công lớn", exception: "Gặp ngày Hợi, Mão, Mùi giảm bớt hung khí, làm việc nhỏ vẫn bình an.", poem: "Cang tinh tạo tác trưởng phòng đương,\nThập nhật chi trung chủ hữu ương.\nĐiền địa tiêu ma quan thất chức,\nTầu thuyền xuất hải kỵ phong ba." },
  { name: "Đê", fullName: "Đê Thổ Lạc (Con Nhím)", quality: "Xấu", element: "Thổ", good: "Tế tự, tu tâm, dọn dẹp, làm việc thiện", bad: "Khởi công, cưới hỏi, xuất hành đường thủy, nhậm chức", exception: "Gặp ngày Thân, Tý, Thìn có thể hóa giải phần lớn điều bất lợi.", poem: "Đê tinh tạo tác chủ chiêu hung,\nPhí tận điền viên thương cố nông.\nMai táng bất khả dụng thử nhật,\nHành thuyền tất định kiến cuồng phong." },
  { name: "Phòng", fullName: "Phòng Nhật Thố (Con Thỏ)", quality: "Tốt", element: "Nhật", good: "Động thổ, cưới hỏi, khai trương, nhập trạch, xuất hành, khởi công xây dựng", bad: "Đào giếng, tranh tụng, đi thuyền lớn lúc gió to", exception: "Sao Phòng gặp ngày Dần, Ngọ, Tuất hoặc ngày Hoàng Đạo là Đại Cát, trăm việc đều hanh thông.", poem: "Phòng tinh tạo tác điền viên tiến,\nHuyết tài ngưu mã biến sơn cương.\nCánh chiêu ngoại xứ điền trang trạch,\nVinh hoa phú quý phúc thọ trường." },
  { name: "Tâm", fullName: "Tâm Nguyệt Hồ (Con Chồn)", quality: "Xấu", element: "Nguyệt", good: "Tế lễ cầu bình an, nghỉ ngơi, cúng gia tiên", bad: "Khởi công, cưới hỏi, kiện cáo, xuất tiền lớn", exception: "Chỉ nên làm việc thiện, cầu an, tránh tranh cãi thì bình an vô sự.", poem: "Tâm tinh tạo tác đại vi hung,\nCánh tao hình tụng ngục tù trung.\nNgũ cốc bất thành điền địa phế,\nKỵ hành giá thú dữ khởi công." },
  { name: "Vĩ", fullName: "Vĩ Hỏa Hổ (Con Hổ)", quality: "Tốt", element: "Hỏa", good: "Khởi tạo, cưới hỏi, khai trương, xuất hành, nhập trạch, cắt may", bad: "Đóng thuyền, đi sông nước xa", exception: "Rất tốt cho cưới hỏi và khởi công; kỵ mở đường thủy trong ngày này.", poem: "Vĩ tinh tạo tác đắc thiên ân,\nPhú quý vinh hoa phúc thọ tân.\nChiêu tài tiến bảo đa hỷ khánh,\nGia môn hòa thuận vạn sự hưng." },
  { name: "Cơ", fullName: "Cơ Thủy Báo (Con Báo)", quality: "Tốt", element: "Thủy", good: "Khai trương, sửa chữa, đào ao, thu tài, khởi công, xuất hành", bad: "Cưới hỏi vội vàng, cho vay không giấy tờ", exception: "Đặc biệt vượng cho kinh doanh, thu hoạch và công việc liên quan đến nước.", poem: "Cơ tinh tạo tác chủ cao cường,\nTuế tuế niên niên đại cát xương.\nMai táng tu phần đại cát lợi,\nĐiền tằm ngưu mã biến sơn cương." },
  { name: "Đẩu", fullName: "Đẩu Mộc Giải (Con Cua)", quality: "Tốt", element: "Mộc", good: "Xây dựng, cưới hỏi, cắt may, kinh doanh, ký kết", bad: "Đi xa đường thủy", exception: "Cát tinh chủ về tài lộc bền vững, gặp giờ Hoàng Đạo càng thêm vượng.", poem: "Đẩu tinh tạo tác chủ chiêu tài,\nVăn vũ quan viên vị đỉnh đài.\nĐiền trạch tiền tài thiên vạn quán,\nVinh hoa phú quý tự nhiên lai." },
  { name: "Ngưu", fullName: "Ngưu Kim Ngưu (Con Trâu)", quality: "Xấu", element: "Kim", good: "Xuất hành gần, thăm hỏi, dọn dẹp", bad: "Cưới hỏi, khởi công nhà mới, mở cửa hàng", exception: "Gặp ngày Tỵ, Dậu, Sửu có thể giảm nhẹ hung tính.", poem: "Ngưu tinh tạo tác chủ tai nguy,\nCửu hoành tam tai bất khả tri.\nGia trạch bất an đa khẩu thiệt,\nKỵ hành giá thú dữ tu di." },
  { name: "Nữ", fullName: "Nữ Thổ Bức (Con Dơi)", quality: "Xấu", element: "Thổ", good: "Học tập, may mặc, dọn dẹp nội bộ", bad: "Khởi công, cưới hỏi, tranh tụng, xuất hành xa", exception: "Tránh việc lớn, ưu tiên việc gia đình và học hành sẽ bình ổn.", poem: "Nữ tinh tạo tác tổn bà nương,\nHuynh đệ tương hiềm tự bất tường.\nChôn cất khởi công đều nên tránh,\nGiữ tâm thanh tịnh tự an khang." },
  { name: "Hư", fullName: "Hư Nhật Thử (Con Chuột)", quality: "Xấu", element: "Nhật", good: "Cúng tế, giải hạn, tu tâm, làm phúc", bad: "Xây dựng, cưới hỏi, khai trương, ký kết lớn", exception: "Nên cúng lễ cầu an, bố thí phóng sinh để chuyển hung thành cát.", poem: "Hư tinh tạo tác chủ tai ương,\nNam nữ cô đơn bất cát xương.\nNội loạn phong thanh vô định nhật,\nKhởi công động thổ chớ vội vàng." },
  { name: "Nguy", fullName: "Nguy Nguyệt Yến (Chim Én)", quality: "Xấu", element: "Nguyệt", good: "Chôn cất, cúng lễ, nghỉ ngơi", bad: "Lợp mái, xuất hành đường thủy, khởi công nhà cao tầng", exception: "Chỉ kỵ việc leo cao và sông nước; việc văn phòng thường nhật vẫn ổn.", poem: "Nguy tinh bất khả tạo cao lâu,\nTự bảo bình an miễn họa sầu.\nThủy lộ hành thuyền cần cẩn trọng,\nAn tâm thủ phận phúc dài lâu." },
  { name: "Thất", fullName: "Thất Hỏa Trư (Con Lợn)", quality: "Tốt", element: "Hỏa", good: "Khởi công, cưới hỏi, nhập trạch, khai trương, đào giếng, an táng", bad: "Kiện tụng tranh chấp", exception: "Một trong những cát tinh mạnh nhất của Nhị Thập Bát Tú, trăm việc đều tốt.", poem: "Thất tinh tạo tác tiến điền ngưu,\nNhi tôn đại đại cận vương hầu.\nPhú quý vinh hoa thiên tứ phúc,\nGia đạo hưng long vạn sự hưu." },
  { name: "Bích", fullName: "Bích Thủy Du (Con Rái Cá)", quality: "Tốt", element: "Thủy", good: "Xây dựng, cưới hỏi, khai trương, an táng, xuất hành, nhập học", bad: "Xuất hành hướng Nam giờ Hắc Đạo", exception: "Rất tốt cho cả dương trạch lẫn âm phần, đặc biệt lợi cho học hành và hỷ sự.", poem: "Bích tinh tạo tác tiến trang điền,\nTiền tài sung túc phúc miên diên.\nGiá thú hôn nhân sinh quý tử,\nCông danh hiển đạt rạng tổ tiên." },
  { name: "Khuê", fullName: "Khuê Mộc Lang (Con Sói)", quality: "Xấu", element: "Mộc", good: "Học hành, giao tế, nghiên cứu", bad: "Khai trương, khởi công lớn, động thổ", exception: "Lợi cho văn chương học thuật, chỉ nên tránh xây dựng và mở cửa hàng.", poem: "Khuê tinh tạo tác đắc văn chương,\nKhởi tạo xây nhà chớ vội vàng.\nGiữ gìn hòa khí nơi gia đạo,\nHọc tập tu thân ắt cát xương." },
  { name: "Lâu", fullName: "Lâu Kim Cẩu (Con Chó)", quality: "Tốt", element: "Kim", good: "Cưới hỏi, khởi công, cầu tài, lập vườn, xuất hành", bad: "Đi xa đường thủy", exception: "Rất đẹp cho dựng vợ gả chồng và dựng cửa cất nhà.", poem: "Lâu tinh thụ trụ khởi môn đình,\nTài vượng gia hòa vạn sự hưng.\nNgoại tiến điền trang đa hỷ sự,\nTử tôn hưng thịnh hưởng an ninh." },
  { name: "Vị", fullName: "Vị Thổ Trĩ (Chim Trĩ)", quality: "Tốt", element: "Thổ", good: "Xây dựng, cưới hỏi, nhậm chức, khai trương, xuất hành", bad: "Sửa thuyền, tranh tụng", exception: "Cát tinh chủ về công danh và điền trạch, rất lợi cho khởi sự mới.", poem: "Vị tinh tạo tác sự như hà,\nPhú quý vinh hoa hỷ khí đa.\nMai táng quý nhân lai tiếp dẫn,\nHôn nhân hòa hợp vượng gia đình." },
  { name: "Mão", fullName: "Mão Nhật Kê (Con Gà)", quality: "Xấu", element: "Nhật", good: "Sửa sang nhỏ, thu dọn nhà cửa", bad: "Cưới hỏi, mở cửa hàng, động thổ, xuất hành xa", exception: "Gặp ngày Tỵ, Dậu, Sửu có thể giảm nhẹ điều bất lợi.", poem: "Mão tinh tạo tác tiến điền ngưu,\nKhởi tạo hôn nhân dễ gặp sầu.\nAn phận giữ mình chờ ngày tốt,\nTránh điều tranh cãi khỏi ưu sầu." },
  { name: "Tất", fullName: "Tất Nguyệt Ô (Chim Quạ)", quality: "Tốt", element: "Nguyệt", good: "Khởi công, cưới hỏi, nhập trạch, an táng, khai trương", bad: "Đi thuyền lớn khi thời tiết xấu", exception: "Đại cát cho tạo tác nhà cửa, cưới hỏi và chôn cất.", poem: "Tất tinh tạo tác chủ quang tiền,\nMãi đắc điền viên hữu túc tiền.\nMai táng thử nhật đa cát khánh,\nHôn nhân hòa hợp phúc lưu truyền." },
  { name: "Chủy", fullName: "Chủy Hỏa Hầu (Con Khỉ)", quality: "Xấu", element: "Hỏa", good: "Nghỉ ngơi, dưỡng tâm, đọc sách", bad: "Khởi công, cưới hỏi, an táng, khai trương", exception: "Ngày nên tĩnh hơn động, tránh các quyết định tài chính lớn.", poem: "Chủy tinh tạo tác hữu đồ hình,\nHọa sự tương xâm bất đắc ninh.\nKhởi tạo hôn nhân đều nên tránh,\nTu tâm tích đức hưởng an bình." },
  { name: "Sâm", fullName: "Sâm Thủy Viên (Con Vượn)", quality: "Tốt", element: "Thủy", good: "Khởi công, xuất hành, nhậm chức, kinh doanh, ký kết", bad: "Cưới hỏi, chôn cất", exception: "Rất tốt cho công danh, sự nghiệp và xây dựng; chỉ nên tránh cưới hỏi.", poem: "Sâm tinh tạo tác vượng nhân gia,\nVăn tinh chiếu diệu đại vinh hoa.\nChỉ kỵ hôn nhân cùng mai táng,\nCông danh sự nghiệp tiến gần xa." },
  { name: "Tỉnh", fullName: "Tỉnh Mộc Hãn (Con Dê Rừng)", quality: "Tốt", element: "Mộc", good: "Tạo tác, gieo trồng, khai trương, xuất hành, thi cử", bad: "An táng, sửa mộ", exception: "Rất lợi cho học hành, thi cử, khai trương và trồng trọt.", poem: "Tỉnh tinh tạo tác vượng tằm điền,\nKim bảng đề danh đệ nhất tiên.\nMai táng tu phần nên tránh kỵ,\nMọi việc dương cơ đều vẹn nguyên." },
  { name: "Quỷ", fullName: "Quỷ Kim Dương (Con Dê)", quality: "Xấu", element: "Kim", good: "Chôn cất, sửa mộ, cắt may, cúng tế", bad: "Cưới hỏi, động thổ, nhập trạch, khai trương", exception: "Tuy là hung tinh với việc cưới hỏi nhưng lại rất tốt cho việc an táng, tế tự.", poem: "Quỷ tinh khởi tạo tất nhân vong,\nĐường tiền bất kiến chủ nhân lang.\nMai táng thử nhật cầu quan lộc,\nTế tự cầu an lại cát xương." },
  { name: "Liễu", fullName: "Liễu Thổ Chướng (Con Hoẵng)", quality: "Xấu", element: "Thổ", good: "Tế lễ, dọn dẹp, nghỉ ngơi", bad: "Khởi công, cưới hỏi, khai trương, xuất hành xa", exception: "Giữ hòa khí trong gia đình, tránh làm việc lớn thì bình an.", poem: "Liễu tinh tạo tác chủ tao quan,\nTrú dạ thâu nhàn bất đắc an.\nKhởi tạo hôn nhân cần kiêng kỵ,\nTĩnh tâm làm thiện phúc bình an." },
  { name: "Tinh", fullName: "Tinh Nhật Mã (Con Ngựa)", quality: "Xấu", element: "Nhật", good: "Xây dựng nhỏ, tu sửa đồ đạc", bad: "Cưới hỏi, an táng, khai trương lớn", exception: "Gặp ngày Dần, Ngọ, Tuất có thể dùng cho các việc sửa chữa nhỏ.", poem: "Tinh tinh tạo tác tiến điền trang,\nHôn nhân mai táng chớ vội vàng.\nLàm việc thường ngày đều ổn thỏa,\nChọn giờ Hoàng Đạo đón cát tường." },
  { name: "Trương", fullName: "Trương Nguyệt Lộc (Con Hươu)", quality: "Tốt", element: "Nguyệt", good: "Khởi công, cưới hỏi, khai trương, tế tự, nhập trạch, xuất hành", bad: "Kiện tụng tranh chấp", exception: "Sao Đại Cát toàn diện, đặc biệt vượng cho hỷ sự và khai trương cầu tài.", poem: "Trương tinh nhật hảo tạo long hiên,\nNiên niên tuế tuế tiến trang điền.\nMai táng bất lâm tang họa sự,\nHôn nhân hòa hợp phúc liên miên." },
  { name: "Dực", fullName: "Dực Hỏa Xà (Con Rắn)", quality: "Xấu", element: "Hỏa", good: "Cắt may, học tập, dọn dẹp", bad: "Cưới hỏi, khởi công, an táng, nhập trạch", exception: "Thích hợp công việc học thuật, tránh động thổ và cưới hỏi.", poem: "Dực tinh bất lợi giá cao đường,\nTam ngũ niên gian kiến họa ương.\nAn phận giữ mình làm việc thiện,\nChờ ngày cát lợi mới khai trương." },
  { name: "Chẩn", fullName: "Chẩn Thủy Dẫn (Con Giun)", quality: "Tốt", element: "Thủy", good: "Khởi công, cưới hỏi, xuất hành, chôn cất, nhập trạch", bad: "Đi thuyền lớn khi biển động", exception: "Cát tinh rất tốt cho cả cưới hỏi, xây dựng lẫn an táng.", poem: "Chẩn tinh lâm thủy tạo long cung,\nĐại đại vi quan thụ sắc phong.\nPhú quý vinh hoa tăng phúc thọ,\nHôn nhân hòa hợp vạn sự thông." },
];

const HY_THAN_BY_CAN = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Chính Nam", "Đông Nam", "Đông Bắc", "Tây Bắc", "Tây Nam", "Chính Nam", "Đông Nam"];
const TAI_THAN_BY_CAN = ["Đông Nam", "Đông Nam", "Chính Đông", "Chính Đông", "Chính Bắc", "Chính Nam", "Tây Nam", "Tây Nam", "Chính Tây", "Tây Bắc"];

const KHONG_MINH_DAYS = [
  { name: "Đường Phong", quality: "Tốt", desc: "Xuất hành rất tốt, gặp quý nhân phù trợ, cầu tài như ý." },
  { name: "Kim Thổ", quality: "Xấu", desc: "Ra đi dễ gặp trở ngại, nên cẩn trọng giấy tờ và xe cộ." },
  { name: "Kim Dương", quality: "Tốt", desc: "Xuất hành thuận lợi, có quý nhân giúp đỡ, tài lộc hanh thông." },
  { name: "Thuần Dương", quality: "Tốt", desc: "Lúc đi lúc về đều bình an, cầu tài đắc lợi, gặp người tốt." },
  { name: "Đạo Tặc", quality: "Xấu", desc: "Rất xấu, dễ hao tài mất của, nên tránh xuất hành xa." },
  { name: "Thiên Tặc", quality: "Xấu", desc: "Xuất hành cầu tài khó thành, dễ bị tiểu nhân quấy phá." },
  { name: "Thiên Dương", quality: "Tốt", desc: "Xuất hành tốt, giao dịch thành công, cầu gì được nấy." },
  { name: "Thiên Đạo", quality: "Bình", desc: "Xuất hành cầu tài nên tránh, dù được cũng tốn kém." },
];

const LY_THUAN_PHONG = [
  { name: "Đại An", quality: "Tốt", desc: "Mọi việc đều tốt lành, cầu tài nên đi hướng Tây hoặc Tây Nam. Nhà cửa yên lành, người xuất hành đều bình an vô sự." },
  { name: "Lưu Niên", quality: "Xấu", desc: "Nghiệp khó thành, cầu tài mờ mịt, kiện cáo nên hoãn lại. Nên phòng ngừa cãi cọ, việc làm chậm nhưng cẩn trọng mới chắc chắn." },
  { name: "Tốc Hỷ", quality: "Tốt", desc: "Tin vui sắp đến, cầu tài hướng Nam, đi việc quan nhiều may mắn. Buổi sáng tốt hơn buổi chiều, người xuất hành bình yên." },
  { name: "Xích Khẩu", quality: "Xấu", desc: "Dễ xảy ra bất hòa, tranh cãi, lời qua tiếng lại. Người đi xa nên hoãn lại hoặc giữ hòa khí, cẩn trọng lời ăn tiếng nói." },
  { name: "Tiểu Cát", quality: "Rất tốt", desc: "Rất tốt lành, ra đi thường gặp may mắn, buôn bán có lời, phụ nữ báo tin vui. Mọi việc đều hòa hợp, người nhà mạnh khỏe." },
  { name: "Tuyệt Lộ (Không Vong)", quality: "Xấu", desc: "Cầu tài không có lợi, hay bị trái ý, ra đi dễ gặp trắc trở. Việc lớn nên chọn khung giờ Đại An, Tốc Hỷ hoặc Tiểu Cát." },
];

const FOLK_PROVERBS = [
  { quote: "Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một giàn.", source: "Ca dao Nghĩa tình" },
  { quote: "Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.", source: "Ca dao Hiếu đạo" },
  { quote: "Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.", source: "Tục ngữ Việt Nam" },
  { quote: "Chim có tổ, người có tông; như cây có cội, như sông có nguồn.", source: "Ca dao Gia tộc" },
  { quote: "Thuận vợ thuận chồng tát biển Đông cũng cạn.", source: "Tục ngữ Gia đạo" },
  { quote: "Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau.", source: "Ca dao Ứng xử" },
  { quote: "Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.", source: "Ca dao Đoàn kết" },
  { quote: "Có công mài sắt, có ngày nên kim.", source: "Tục ngữ Kiên trì" },
  { quote: "Giấy rách phải giữ lấy lề.", source: "Tục ngữ Gia phong" },
  { quote: "Tiên học lễ, hậu học văn.", source: "Lời răn Cổ nhân" },
  { quote: "Đói cho sạch, rách cho thơm.", source: "Tục ngữ Nhân cách" },
  { quote: "Anh em như thể tay chân, rách lành đùm bọc dở hay đỡ đần.", source: "Ca dao Huynh đệ" },
];

const SOLAR_HOLIDAYS: Record<string, string> = {
  "1-1": "Tết Dương Lịch",
  "3-2": "Ngày Thành lập Đảng",
  "14-2": "Lễ Tình Nhân",
  "27-2": "Ngày Thầy Thuốc VN",
  "8-3": "Quốc Tế Phụ Nữ",
  "26-3": "Thành lập Đoàn TNCS",
  "30-4": "Giải phóng Miền Nam",
  "1-5": "Quốc Tế Lao Động",
  "19-5": "Sinh nhật Chủ tịch Hồ Chí Minh",
  "1-6": "Quốc Tế Thiếu Nhi",
  "28-6": "Ngày Gia Đình Việt Nam",
  "27-7": "Ngày Thương Binh Liệt Sĩ",
  "19-8": "Cách Mạng Tháng 8",
  "2-9": "Quốc Khánh Việt Nam",
  "10-10": "Giải Phóng Thủ Đô",
  "20-10": "Phụ Nữ Việt Nam",
  "20-11": "Nhà Giáo Việt Nam",
  "22-12": "Thành lập QĐND Việt Nam",
  "24-12": "Đêm Giáng Sinh",
  "25-12": "Lễ Giáng Sinh (Noel)",
};

const LUNAR_HOLIDAYS: Record<string, string> = {
  "1-1": "Mùng 1 Tết Nguyên Đán",
  "2-1": "Mùng 2 Tết Nguyên Đán",
  "3-1": "Mùng 3 Tết Nguyên Đán",
  "15-1": "Tết Nguyên Tiêu (Rằm Tháng Giêng)",
  "3-3": "Tết Hàn Thực",
  "10-3": "Giỗ Tổ Hùng Vương",
  "15-4": "Lễ Phật Đản",
  "5-5": "Tết Đoan Ngọ",
  "15-7": "Lễ Vu Lan (Rằm Tháng Bảy)",
  "15-8": "Tết Trung Thu",
  "9-9": "Tết Trùng Cửu",
  "10-10": "Tết Cơm Mới",
  "23-12": "Ông Công Ông Táo",
};

function INT(d: number): number {
  return Math.floor(d);
}

export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
  if (jd < 2299161) {
    jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  }
  return jd;
}

export function jdToDate(jd: number): { day: number; month: number; year: number } {
  let a: number, b: number, c: number;
  if (jd > 2299160) {
    a = jd + 32044;
    b = INT((4 * a + 3) / 146097);
    c = a - INT((b * 146097) / 4);
  } else {
    b = 0;
    c = jd + 32082;
  }
  const d = INT((4 * c + 3) / 1461);
  const e = c - INT((1461 * d) / 4);
  const m = INT((5 * e + 2) / 153);
  const day = e - INT((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * INT(m / 10);
  const year = b * 100 + d - 4800 + INT(m / 10);
  return { day, month, year };
}

function getNewMoonDay(k: number, timeZone: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  let deltat: number;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }
  const JdNew = Jd1 + C1 - deltat;
  return INT(JdNew + 0.5 + timeZone / 24);
}

function getSunLongitudeRaw(jdn: number, timeZone: number): number {
  const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = L0 + DL;
  L = L * dr;
  L = L - PI * 2 * INT(L / (PI * 2));
  return L;
}

function getSunLongitude(jdn: number, timeZone: number): number {
  return INT((getSunLongitudeRaw(jdn, timeZone) / PI) * 6);
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeap: boolean;
  jd: number;
}

export function convertSolar2Lunar(dd: number, mm: number, yy: number, timeZone = VN_TZ): LunarDate {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone);
  }
  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let lunarLeap = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        lunarLeap = true;
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth = lunarMonth - 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }
  return { day: lunarDay, month: lunarMonth, year: lunarYear, isLeap: lunarLeap, jd: dayNumber };
}

export function convertLunar2Solar(
  lunarDay: number,
  lunarMonth: number,
  lunarYear: number,
  lunarLeap = false,
  timeZone = VN_TZ
): { day: number; month: number; year: number } {
  let a11: number, b11: number;
  if (lunarMonth < 11) {
    a11 = getLunarMonth11(lunarYear - 1, timeZone);
    b11 = getLunarMonth11(lunarYear, timeZone);
  } else {
    a11 = getLunarMonth11(lunarYear, timeZone);
    b11 = getLunarMonth11(lunarYear + 1, timeZone);
  }
  const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = lunarMonth - 11;
  if (off < 0) {
    off += 12;
  }
  if (b11 - a11 > 365) {
    const leapOff = getLeapMonthOffset(a11, timeZone);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) {
      leapMonth += 12;
    }
    if (lunarLeap && lunarMonth !== leapMonth) {
      return { day: 0, month: 0, year: 0 };
    } else if (lunarLeap || off >= leapOff) {
      off += 1;
    }
  }
  const monthStart = getNewMoonDay(k + off, timeZone);
  return jdToDate(monthStart + lunarDay - 1);
}

export function getCanChiYear(year: number): { can: number; chi: number; name: string; napAm: { name: string; element: string } } {
  const can = (year + 6) % 10;
  const chi = (year + 8) % 12;
  const sexagenaryIdx = (((year - 4) % 60) + 60) % 60;
  const napAm = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
  return { can, chi, name: `${CAN[can]} ${CHI[chi]}`, napAm };
}

export function getCanChiMonth(lunarMonth: number, lunarYear: number): { can: number; chi: number; name: string } {
  const can = (lunarYear * 12 + lunarMonth + 3) % 10;
  const chi = (lunarMonth + 1) % 12;
  return { can, chi, name: `${CAN[can]} ${CHI[chi]}` };
}

export function getCanChiDay(jd: number): { can: number; chi: number; name: string; napAm: { name: string; element: string } } {
  const can = (jd + 9) % 10;
  const chi = (jd + 1) % 12;
  const sexagenaryIdx = (((jd + 49) % 60) + 60) % 60;
  const napAm = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
  return { can, chi, name: `${CAN[can]} ${CHI[chi]}`, napAm };
}

export function getTietKhi(jd: number): typeof TIET_KHI_24[number] {
  const deg = (getSunLongitudeRaw(jd + 1, VN_TZ) * 180) / PI;
  const idx = Math.floor((((deg % 360) + 360) % 360) / 15) % 24;
  return TIET_KHI_24[idx];
}

export function getHourCanChi(dayCan: number, hourChi: number): string {
  const startCan = (dayCan % 5) * 2;
  const can = (startCan + hourChi) % 10;
  return `${CAN[can]} ${CHI[hourChi]}`;
}

export function getHourChiFrom24h(hour24: number): number {
  return Math.floor(((hour24 + 1) % 24) / 2);
}

export function getNextSolarForLunar(lunarDay: number, lunarMonth: number, refDate = new Date()): {
  solarDate: string;
  caoGioDate: string;
  daysUntil: number;
  lunarYear: number;
} {
  const refY = refDate.getFullYear();
  const refM = refDate.getMonth() + 1;
  const refD = refDate.getDate();
  const refJd = jdFromDate(refD, refM, refY);

  for (let y = refY - 1; y <= refY + 2; y++) {
    const s = convertLunar2Solar(lunarDay, lunarMonth, y, false);
    if (s.year === 0) continue;
    const sJd = jdFromDate(s.day, s.month, s.year);
    if (sJd >= refJd) {
      const cao = jdToDate(sJd - 1);
      const pad = (n: number) => String(n).padStart(2, "0");
      return {
        solarDate: `${s.year}-${pad(s.month)}-${pad(s.day)}`,
        caoGioDate: `${cao.year}-${pad(cao.month)}-${pad(cao.day)}`,
        daysUntil: sJd - refJd,
        lunarYear: y,
      };
    }
  }
  return { solarDate: "", caoGioDate: "", daysUntil: 0, lunarYear: refY };
}

export interface FullDayCalendarInfo {
  solar: {
    date: string;
    day: number;
    month: number;
    year: number;
    weekdayIndex: number;
    weekdayName: string;
  };
  lunar: {
    day: number;
    month: number;
    year: number;
    isLeap: boolean;
    dayName: string;
    monthName: string;
    yearName: string;
    dayChi: string;
    dayChiHan: string;
    dayAnimal: string;
    napAm: { name: string; element: string };
  };
  currentHour: {
    timeStr: string;
    canChi: string;
    starName: string;
    isHoangDao: boolean;
  };
  dayStatus: {
    isHoangDao: boolean;
    starName: string;
    label: string;
  };
  tietKhi: {
    name: string;
    season: string;
    desc: string;
    advice: string;
  };
  gioHoangDao: Array<{
    chiIndex: number;
    canChi: string;
    timeRange: string;
  }>;
  truc: {
    name: string;
    quality: string;
    summary: string;
    good: string;
    bad: string;
  };
  sao: {
    name: string;
    fullName: string;
    quality: string;
    element: string;
    good: string;
    bad: string;
    exception: string;
    poem: string;
  };
  directions: {
    hyThan: string;
    taiThan: string;
  };
  khongMinh: {
    name: string;
    quality: string;
    desc: string;
  };
  lyThuanPhong: Array<{
    slot: string;
    name: string;
    quality: string;
    desc: string;
  }>;
  proverb: {
    quote: string;
    source: string;
  };
  holidays: string[];
  jd: number;
  dayCan: number;
  dayChi: number;
}

export function getFullDayInfo(year: number, month: number, day: number, nowHour?: number, nowMinute?: number): FullDayCalendarInfo {
  const lunar = convertSolar2Lunar(day, month, year);
  const jd = lunar.jd;
  const weekdayIndex = (jd + 1) % 7;

  const yearCC = getCanChiYear(lunar.year);
  const monthCC = getCanChiMonth(lunar.month, lunar.year);
  const dayCC = getCanChiDay(jd);

  // Day Hoang Dao star
  const startChi = MONTH_THANH_LONG_START[lunar.month] ?? 0;
  const starIdx = (((dayCC.chi - startChi) % 12) + 12) % 12;
  const dayStar = HOANG_DAO_STARS[starIdx];

  // 6 Gio Hoang Dao
  const hdHours = DAY_GIO_HOANG_DAO[dayCC.chi % 6];
  const gioHoangDao = hdHours.map((chiIdx) => ({
    chiIndex: chiIdx,
    canChi: getHourCanChi(dayCC.can, chiIdx),
    timeRange: GIO_TIME_RANGES[chiIdx],
  }));

  // Current hour info
  const now = new Date();
  const h = nowHour ?? now.getHours();
  const min = nowMinute ?? now.getMinutes();
  const hourChi = getHourChiFrom24h(h);
  const hourCanChi = getHourCanChi(dayCC.can, hourChi);
  const hourIsHoangDao = hdHours.includes(hourChi);
  const hourStar = HOANG_DAO_STARS[(hourChi + (dayCC.chi % 6) * 2) % 12];

  // Truc 12: Chi of day relative to Month Chi (Thang 1 = Dan = 2)
  const monthChi = (lunar.month + 1) % 12;
  const trucIdx = (((dayCC.chi - monthChi) % 12) + 12) % 12;
  const truc = TRUC_12[trucIdx];

  // Nhi Thap Bat Tu (28 lunar mansions): anchored so 2026-12-13 (JD 2461388) = Sao Phòng (index 3)
  const saoIdx = (((jd - 2461385) % 28) + 28) % 28;
  const sao = SAO_28[saoIdx];

  // Tiet Khi
  const tietKhi = getTietKhi(jd);

  // Directions
  const hyThan = HY_THAN_BY_CAN[dayCC.can];
  const taiThan = TAI_THAN_BY_CAN[dayCC.can];

  // Khong Minh Xuat Hanh
  const kmIdx = (((lunar.month + lunar.day - 2) % 8) + 8) % 8;
  const khongMinh = KHONG_MINH_DAYS[kmIdx];

  // 6 slots Ly Thuan Phong
  const ltpSlots = ["Tý - Ngọ (23h-1h, 11h-13h)", "Sửu - Mùi (1h-3h, 13h-15h)", "Dần - Thân (3h-5h, 15h-17h)", "Mão - Dậu (5h-7h, 17h-19h)", "Thìn - Tuất (7h-9h, 19h-21h)", "Tỵ - Hợi (9h-11h, 21h-23h)"];
  const baseLtp = (lunar.month + lunar.day - 2) % 6;
  const lyThuanPhong = ltpSlots.map((slot, i) => ({
    slot,
    ...LY_THUAN_PHONG[(baseLtp + i) % 6],
  }));

  // Proverb
  const proverb = FOLK_PROVERBS[((jd % FOLK_PROVERBS.length) + FOLK_PROVERBS.length) % FOLK_PROVERBS.length];

  // Holidays
  const holidays: string[] = [];
  const sKey = `${day}-${month}`;
  const lKey = `${lunar.day}-${lunar.month}`;
  if (SOLAR_HOLIDAYS[sKey]) holidays.push(SOLAR_HOLIDAYS[sKey]);
  if (!lunar.isLeap && LUNAR_HOLIDAYS[lKey]) holidays.push(LUNAR_HOLIDAYS[lKey]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    solar: {
      date: `${year}-${pad(month)}-${pad(day)}`,
      day,
      month,
      year,
      weekdayIndex,
      weekdayName: WEEKDAYS_VI[weekdayIndex],
    },
    lunar: {
      day: lunar.day,
      month: lunar.month,
      year: lunar.year,
      isLeap: lunar.isLeap,
      dayName: dayCC.name,
      monthName: monthCC.name,
      yearName: yearCC.name,
      dayChi: CHI[dayCC.chi],
      dayChiHan: CHI_HAN[dayCC.chi],
      dayAnimal: CHI_ANIMAL[dayCC.chi],
      napAm: dayCC.napAm,
    },
    currentHour: {
      timeStr: `${pad(h)}:${pad(min)}`,
      canChi: `Giờ ${hourCanChi}`,
      starName: `${hourStar.name} ${hourIsHoangDao ? "Hoàng Đạo" : "Hắc Đạo"}`,
      isHoangDao: hourIsHoangDao,
    },
    dayStatus: {
      isHoangDao: dayStar.isGood,
      starName: `${dayStar.name} ${dayStar.isGood ? "Hoàng Đạo" : "Hắc Đạo"}`,
      label: dayStar.isGood ? "HOÀNG ĐẠO" : "HẮC ĐẠO",
    },
    tietKhi,
    gioHoangDao,
    truc,
    sao,
    directions: { hyThan, taiThan },
    khongMinh,
    lyThuanPhong,
    proverb,
    holidays,
    jd,
    dayCan: dayCC.can,
    dayChi: dayCC.chi,
  };
}
