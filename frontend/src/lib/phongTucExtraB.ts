import type { PhongTucArticle } from "./phongTucData";
import { expandCompactCustoms } from "./phongTucExtraA";

const TOPIC_DEFAULTS_B = {
  "Lễ Hội & Tín Ngưỡng Vùng Miền": {
    bac: "Tại Bắc Bộ, lễ hội xuân đình chùa gắn liền không gian văn minh sông Hồng: lễ rước kiệu Thành Hoàng, tế nam quan, hát Quan họ, hội Gióng, hội Chùa Hương đậm đà bản sắc làng xã cổ truyền.",
    trung: "Tại Trung Bộ và Tây Nguyên, tín ngưỡng gắn với biển cả và đại ngàn: lễ hội Cầu Ngư, Điện Hòn Chén xứ Huế, Tháp Bà Ponagar và Không gian Văn hóa Cồng Chiêng Tây Nguyên linh thiêng.",
    nam: "Tại Nam Bộ và Miền Tây, lễ hội mang tinh thần phóng khoáng gắn với công cuộc mở cõi: Vía Bà Chúa Xứ Núi Sam, Kỳ Yên đình làng, Nghinh Ông miền biển và lễ hội đua ghe Ngo Ok Om Bok rộn rã.",
    originNote:
      "Lễ hội truyền thống Việt Nam kết hợp hài hòa hai phần: «Phần Lễ» trang nghiêm tưởng nhớ tiền nhân, anh hùng dân tộc, phúc thần bảo hộ và «Phần Hội» rộn ràng các trò chơi dân gian, diễn xướng gắn kết cộng đồng.",
    prepChecklist:
      "• Trang phục hành hương: Ăn mặc lịch sự, kín đáo, giày dép êm gọn thuận tiện đi bộ.\n• Lễ vật dâng hương: Hoa tươi, trái cây sạch, bánh oản chay (tuyệt đối không đặt lễ mặn hay vàng mã tại Ban Phật và Cung Cấm).",
    stepsGuide:
      "• Bước 1 – Tìm hiểu trước lịch lễ hội & quy định di tích để tránh chen lấn vào giờ cao điểm.\n• Bước 2 – Vào cửa bên (không đi cửa chính giữa Tam Quan tại chùa), đặt lễ gọn gàng đúng ban thờ.\n• Bước 3 – Thắp 1 nén tâm hương hoặc chắp tay thành kính khấn cầu điều lương thiện chính đáng (sức khỏe, bình an, trí tuệ).\n• Bước 4 – Tham gia phần hội văn minh, bảo vệ cảnh quan di tích và giữ gìn vệ sinh chung.",
    tabooGuide:
      "Không đặt tiền lẻ bừa bãi lên tay tượng Phật hay gốc cây cổ thụ (nên bỏ vào hòm công đức); không xoa đầu rùa đá bia Tiến sĩ; không xả rác hay bẻ cành hái lộc phá hoại cây xanh.",
    modern:
      "Đi lễ hội văn minh là giữ tâm thanh tịnh, tôn trọng di sản lịch sử và tìm hiểu chiều sâu văn hóa của từng điểm đến thay vì chạy theo đám đông hay mê tín cầu lợi bất chính.",
    faq2Q: "Khi đi lễ chùa hoặc đền phủ có cần sắm nhiều vàng mã không?",
    faq2A: "Không cần! Tại chùa tuyệt đối không đốt vàng mã; tại đền phủ chỉ cần hương hoa, quả ngọt và một chút lễ mọn gọn gàng, cốt ở lòng thành kính.",
    faq3Q: "Nên đi lễ hội vào thời điểm nào trong ngày để trang nghiêm và thoải mái nhất?",
    faq3A: "Buổi sáng sớm không khí trong lành, ít đông đúc và tinh thần thư thái nhất để hành lễ, chiêm bái và thưởng ngoạn cảnh quan.",
    ctaLabel: "→ Xem Lịch Lễ Hội & Ngày Tốt Trong Năm",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-dinh-den-mieu-phu",
  },
  "Kiêng Kỵ & Giải Mã": {
    bac: "Ở Miền Bắc, nhiều điều kiêng kỵ được đúc kết thành ca dao tục ngữ dễ nhớ truyền miệng qua nhiều đời, gắn với nông lịch, lễ Tết, xuất hành và nếp sinh hoạt gia đình.",
    trung: "Ở Miền Trung, người dân giữ sự cẩn trọng, khiêm cung trước thiên nhiên và các mốc thời gian quan trọng, chú trọng lời ăn tiếng nói hòa nhã giữ phước.",
    nam: "Ở Miền Nam, nhiều kiêng kỵ mang nét hóm hỉnh gần gũi từ lối chơi chữ dân gian («trái chuối – chúi nhủi», «cắt móng tay», «mở hàng đầu sáng») thể hiện tâm lý hướng tới điều may mắn lạc quan.",
    originNote:
      "Phần lớn các điều kiêng kỵ dân gian Việt Nam không phải là mê tín vô căn cứ mà bắt nguồn từ kinh nghiệm quan sát thời tiết, y học dự phòng, phép lịch sự giao tiếp và tâm lý mong cầu bình an của ông cha xưa.",
    prepChecklist:
      "• Giữ tâm thế bình tĩnh, hiểu rõ nguyên nhân thực tế đằng sau mỗi điều kiêng kỵ.\n• Nếu sắp làm việc đại sự, tra cứu trước ngày Hoàng Đạo và giờ tốt để gia đình thêm an tâm.",
    stepsGuide:
      "• Bước 1 – Phân biệt rõ đâu là kiêng kỵ có cơ sở khoa học/lễ nghĩa (nên giữ) và đâu là quan niệm cũ theo hoàn cảnh lịch sử (có thể linh hoạt).\n• Bước 2 – Ứng xử tinh tế: Tôn trọng thói quen của ông bà cha mẹ lớn tuổi để giữ hòa khí trong nhà.\n• Bước 3 – Khi lỡ phạm một điều kiêng kỵ nhỏ, mỉm cười bình tĩnh hóa giải bằng thái độ tích cực (dọn sạch an toàn, đọc lời chúc bình an).\n• Bước 4 – Với việc lớn buộc phải làm vào ngày chưa đẹp, áp dụng phép «Chế Sát» (chọn Giờ Hoàng Đạo thắng ngày xấu).",
    tabooGuide:
      "Tránh hai thái cực: không quá mê tín lo âu cực đoan đến mức bỏ lỡ cơ hội tốt, nhưng cũng không thiếu tế nhị bác bỏ thô bạo nếp sinh hoạt truyền thống của người lớn tuổi.",
    modern:
      "Hiểu đúng bản chất của kiêng kỵ dân gian giúp ta sống chủ động, tự tin, chọn lọc những nét đẹp văn minh và hóa giải nỗi lo tâm lý một cách nhẹ nhàng, khoa học.",
    faq2Q: "Nếu lỡ phạm một điều kiêng kỵ dân gian thì có sao không?",
    faq2A: "Đừng quá lo lắng! Tâm an thì vạn sự an; hãy xử lý gọn gàng thực tế, giữ suy nghĩ lạc quan và làm thêm việc thiện lành để nuôi dưỡng năng lượng tích cực.",
    faq3Q: "Làm thế nào để hóa giải khi bắt buộc phải xuất hành hoặc làm việc vào ngày xấu?",
    faq3A: "Theo «Ngọc Hạp Thông Thư», quy tắc «Nhật bất như Thời» cho phép dùng Giờ Hoàng Đạo đẹp nhất trong ngày và chọn hướng xuất hành đón Hỷ Thần / Tài Thần để chế hóa.",
    ctaLabel: "→ Xem Tờ Lịch & Việc Nên Làm – Kiêng Kỵ Hôm Nay",
    ctaHref: "/",
  },
  "Xưng Hô & Gia Phong": {
    bac: "Tại Bắc Bộ, hệ thống xưng hô phân định rất rõ ràng nội – ngoại, trưởng – thứ (Anh Cả, Bác, Chú, Cô, Cậu, Dì, Cụ Ông/Cụ Bà) và đặc biệt đề cao phép «đi thưa về trình», mời cơm đầy đủ thứ bậc.",
    trung: "Tại Trung Bộ, gia phong nổi tiếng nền nếp, trọng hiếu học, kính thầy, giữ trọn lễ nghĩa trong dòng họ với giọng điệu mộc mạc mà sâu nặng nghĩa tình.",
    nam: "Tại Nam Bộ, cách xưng hô thân tình cởi mở với nét đặc trưng gọi con đầu là «Anh Hai / Chị Hai», xưng «con» với người lớn tuổi hơn cha mẹ và gọi «Ông Cố / Bà Cố», «Anh/Chị sui» đầy gần gũi.",
    originNote:
      "«Tiên học lễ, hậu học văn» — hệ thống xưng hô và gia phong là linh hồn của gia đình Việt, giúp mỗi người xác định rõ vị trí, trách nhiệm và tình yêu thương trong đại gia đình nhiều thế hệ.",
    prepChecklist:
      "• Hiểu rõ sơ đồ vai vế nội – ngoại trong dòng họ (có thể ghi chép và lưu giữ lâu dài tại mục Gia Tiên / Gia Phả của ứng dụng).\n• Làm gương cho trẻ nhỏ qua chính lời ăn tiếng nói lễ phép hằng ngày của cha mẹ.",
    stepsGuide:
      "• Bước 1 – Nắm vững nguyên tắc «Bé bằng củ khoai, cứ vai mà gọi» (tính theo đời trong gia phả chứ không tính tuổi tác).\n• Bước 2 – Thực hành phép lịch sự hằng ngày: chào hỏi rõ ràng khi gặp người lớn, trao nhận đồ bằng hai tay, mời cơm từ cao xuống thấp.\n• Bước 3 – Khi tiếp xúc họ hàng khác vùng miền, lắng nghe và hỏi khéo cách gọi địa phương để xưng hô tự nhiên, tinh tế.\n• Bước 4 – Duy trì các dịp sum họp gia đình (bữa cơm cuối tuần, ngày giỗ, Tết) để thế hệ trẻ gắn bó với cội nguồn.",
    tabooGuide:
      "Tránh gọi trống không với người lớn tuổi; tránh vừa ăn cơm vừa dán mắt vào điện thoại làm nguội lạnh không khí gia đình; tránh so sánh chê bai phong tục xưng hô giữa các vùng miền.",
    modern:
      "Trong gia đình hiện đại, giữ gìn gia phong không phải là sự gò bó cứng nhắc mà là nuôi dưỡng sự tôn trọng lẫn nhau, lắng nghe giữa cha mẹ – con cái và tình cảm ấm áp bền lâu.",
    faq2Q: "Khi kết hôn khác vùng miền (Bắc – Nam), nên dạy con xưng hô theo miền nào?",
    faq2A: "Rất đơn giản: Gọi họ hàng bên nội theo tập quán nhà nội, gọi họ hàng bên ngoại theo tập quán nhà ngoại — trẻ sẽ vừa lễ phép vừa hiểu biết phong phú văn hóa cả hai miền.",
    faq3Q: "Làm sao để con cháu nhớ đúng vai vế họ hàng khi gia tộc đông người?",
    faq3A: "Bạn có thể lập cây Gia Phả số ngay trong mục «Gia Tiên» của ứng dụng và dùng bảng tra cứu Xưng Hô 3 Miền trong mục «Tiện Ích» mỗi dịp lễ Tết, giỗ chạp.",
    ctaLabel: "→ Mở Bảng Tra Cứu Xưng Hô Họ Hàng 3 Miền",
    ctaHref: "/tien-ich",
  },
  "Cổ Lễ & Tang Chế Xưa": {
    bac: "Tại Bắc Bộ, tang lễ tuân thủ chặt chẽ các mốc trong «Thọ Mai Gia Lễ»: lễ Khâm Liệm, Thành Phục, 7 tuần thất (49 ngày), Tốt Khốc (100 ngày), Tiểu Tường (1 năm), Đại Tường (2 năm), Đàm Tế (27 tháng) và tục cải táng.",
    trung: "Tại Trung Bộ, nghi thức tang lễ rất trang nghiêm, chú trọng lễ cầu siêu tụng kinh tại gia và tại chùa trong suốt 49 ngày, giữ trọn lễ nghĩa dòng tộc.",
    nam: "Tại Nam Bộ, tình làng nghĩa xóm trong hiếu sự vô cùng sâu nặng; gia đình thường mời chư Tăng tụng kinh cầu siêu ấm cúng, phổ biến hình thức an táng một lần hoặc hỏa táng văn minh.",
    originNote:
      "Trong tứ đại lễ của đời người (Quan – Hôn – Tang – Tế), tang lễ là nghi thức tiễn biệt thiêng liêng nhất, thể hiện trọn vẹn đạo hiếu «Nghĩa tử là nghĩa tận» và giúp người ở lại vơi bớt nỗi đau chia ly.",
    prepChecklist:
      "• Phối hợp chặt chẽ giữa trưởng tộc, người thân và ban tổ chức tang lễ để mọi khâu diễn ra trang nghiêm, chu đáo.\n• Chuẩn bị di ảnh, bát hương vong, hoa tươi trắng/vàng, trang phục tang lễ chỉnh tề và sổ ghi nhận phúng điếu.",
    stepsGuide:
      "• Bước 1 – Tra cứu ngày giờ & bấm cung theo «Thọ Mai Gia Lễ» (có sẵn công cụ tự động ngay tại tab Thọ Mai Lễ của ứng dụng).\n• Bước 2 – Thực hiện trang nghiêm lễ Khâm Liệm, Thành Phục, đón khách viếng và lễ Di Quan – An Táng / Hỏa Táng.\n• Bước 3 – Duy trì cúng cơm chay, niệm Phật hồi hướng công đức trong 7 tuần thất (49 ngày) và làm lễ Thăng Linh đưa bát hương lên bàn thờ Gia Tiên.\n• Bước 4 – Ghi nhớ các mốc 100 ngày, Tiểu Tường (Giỗ Đầu), Đại Tường (Giỗ Hết) và Đàm Tế (27 tháng).",
    tabooGuide:
      "Khi linh cữu còn quàn tại nhà thì lễ 2 lạy (coi như người sống), sau khi hạ huyệt mới lễ 4 lạy; hạn chế sát sinh làm cỗ linh đình trong 49 ngày, ưu tiên cúng chay và tránh rải tiền vàng mã bừa bãi dọc đường.",
    modern:
      "Tang lễ văn minh thời nay đề cao sự trang nghiêm, ấm cúng, hạn chế tiếng kèn trống quá khuya ảnh hưởng xóm giềng, khuyến khích hình thức hỏa táng sạch sẽ và dùng kinh phí làm việc thiện hồi hướng công đức cho người đã khuất.",
    faq2Q: "Nếu bấm cung theo Thọ Mai Gia Lễ thấy có mốc chưa đẹp thì gia đình nên làm gì?",
    faq2A: "Gia đình cần hoàn toàn bình tĩnh, không hoang mang tin theo mê tín tốn kém; chỉ cần nhờ nhà chùa tụng kinh cầu siêu, gửi linh vị nghe kinh Phật và tích cực làm việc thiện phóng sinh hồi hướng công đức.",
    faq3Q: "Các mốc 49 ngày, 100 ngày và Giỗ Đầu tính theo lịch Dương hay lịch Âm?",
    faq3A: "49 ngày và 100 ngày tính đếm đúng số ngày thực tế kể từ ngày mất (tính cả ngày mất là ngày thứ 1); còn Giỗ Đầu (Tiểu Tường) và Giỗ Hết (Đại Tường) tính theo ngày mất Âm lịch hằng năm.",
    ctaLabel: "→ Mở Công Cụ Tính Cung & Tuần Thất Thọ Mai Gia Lễ",
    ctaHref: "/van-khan",
    soTemplateId: "tuan-that-49-100-ngay",
  },
};

// 6. Lễ Hội & Tín Ngưỡng Vùng Miền: +14 bài (tổng 2 + 14 = 16 bài)
const LE_HOI_14 = [
  { t: "Lễ Hội Chùa Hương (Mùng 6 Tháng Giêng Đến Hết Tháng 3 Âm Lịch)", s: "Hành trình trẩy hội du xuân trên dòng Suối Yến thơ mộng về động Hương Tích — «Nam thiên đệ nhất động» lễ Phật cầu bình an." },
  { t: "Lễ Hội Xuân Yên Tử (Mùng 10 Tháng Giêng) — Về Đất Tổ Thiền Phái Trúc Lâm", s: "Cuộc hành hương lên non thiêng Yên Tử tưởng niệm Phật Hoàng Trần Nhân Tông, kết hợp rèn luyện sức khỏe và thanh lọc tâm hồn." },
  { t: "Hội Lim Bắc Ninh (13 Tháng Giêng) & Di Sản Dân Ca Quan Họ", s: "Lễ hội mùa xuân nổi tiếng xứ Kinh Bắc với những làn điệu Quan họ mượt mà trên thuyền rồng, trao trầu têm cánh phượng đậm nghĩa tình." },
  { t: "Lễ Hội Gióng Đền Phù Đổng & Đền Sóc (Di Sản Văn Hóa UNESCO)", s: "Tái hiện hào khí Thánh Gióng đánh giặc Ân bảo vệ bờ cõi với màn rước tre ngà, hội trận cổ truyền uy nghi." },
  { t: "Lễ Khai Ấn Đền Trần Nam Định (Đêm 14 Rạng 15 Tháng Giêng)", s: "Nghi lễ truyền thống tri ân công đức 14 vị Hoàng đế nhà Trần và Đức Thánh Trần Hưng Đạo, cầu quốc thái dân an, tích phúc vô cương." },
  { t: "Lễ Hội Đền Bà Chúa Kho (Bắc Ninh) — Văn Hóa Vay Lộc & Trả Lễ", s: "Tín ngưỡng dân gian cầu lộc làm ăn lương thiện đầu năm và quay về tạ ơn cuối năm tại ngôi đền cổ bên sông Cầu." },
  { t: "Lễ Hội Cầu Ngư & Tục Thờ Cá Ông (Nam Hải Đại Tướng Quân) Miền Biển", s: "Tín ngưỡng thiêng liêng của ngư dân ven biển miền Trung – Nam cầu trời yên biển lặng, tôm cá đầy khoang mỗi mùa ra khơi." },
  { t: "Lễ Hội Điện Hòn Chén (Huế) & Rước Sắc Trên Dòng Sông Hương", s: "Lễ hội dân gian đặc sắc xứ Huế diễn ra vào tháng 3 và tháng 7 Âm lịch với đoàn thuyền rồng rực rỡ cờ hoa trên sông Hương." },
  { t: "Lễ Hội Vía Bà Chúa Xứ Núi Sam (Châu Đốc, An Giang – 23–27/4 ÂL)", s: "Lễ hội tâm linh lớn nhất vùng Tây Nam Bộ với nghi thức Tắm Bà, Thỉnh Sắc Thoại Ngọc Hầu cầu mưa thuận gió hòa." },
  { t: "Lễ Hội Kỳ Yên Đình Làng Nam Bộ & Nghệ Thuật Hát Bội Cổ Truyền", s: "Mỗi năm đình làng Nam Bộ mở hội Kỳ Yên (cầu yên) tạ ơn Thành Hoàng Bổn Cảnh và trình diễn tuồng hát bội rộn rã." },
  { t: "Lễ Hội Đua Ghe Ngo (Ok Om Bok) Rằm Tháng 10 Vùng Đồng Bằng Sông Cửu Long", s: "Lễ hội cúng trăng tạ ơn mùa màng của đồng bào Khmer Nam Bộ với cuộc tranh tài ghe Ngo đầy khí thế trên sông Maspéro (Sóc Trăng)." },
  { t: "Lễ Hội Cồng Chiêng & Đâm Trâu Mừng Lúa Mới Tây Nguyên", s: "Không gian văn hóa Cồng Chiêng Tây Nguyên (Di sản UNESCO) vang vọng đại ngàn trong tiếng chiêng, men rượu cần và vòng xoang đoàn kết." },
  { t: "Tín Ngưỡng Thờ Thành Hoàng Làng & Kiến Trúc Mái Đình Làng Việt", s: "Đình làng vừa là nơi thờ vị phúc thần bảo hộ dân làng, vừa là trung tâm sinh hoạt văn hóa cộng đồng gắn bó hàng trăm năm." },
  { t: "Nghệ Thuật Múa Rối Nước Thủy Đình Làng Cổ Bắc Bộ", s: "Loại hình sân khấu dân gian độc nhất vô nhị trên mặt nước ao làng, kể lại đời sống cấy cày, đánh cá và truyền thuyết anh hùng dân tộc." },
];

// 7. Kiêng Kỵ & Giải Mã: +24 bài (tổng 2 + 24 = 26 bài)
const KIENG_KY_24 = [
  { t: "Ngày Tam Nương (3, 7, 13, 18, 22, 27 ÂL) — Nguồn Gốc & Cách Hiểu Đúng", s: "Sáu ngày Âm lịch dân gian thường tránh khởi công việc đại sự (động thổ, cưới hỏi, khai trương) vì theo cổ thư là ngày khí trường dễ biến động." },
  { t: "Ngày Nguyệt Kỵ (Mùng 5, 14, 23 ÂL) — «Mồng Năm, Mười Bốn, Hai Ba / Đi Chơi Còn Lỗ Huống Là Đi Buôn»", s: "Ba ngày có tổng chữ số bằng 5 (con số bán nguyệt) trong tháng Âm lịch, người xưa khuyên hạn chế xuất hành đi xa hay ký kết lớn." },
  { t: "Ngày Sát Chủ & Thọ Tử Trong Ngọc Hạp Thông Thư Là Gì?", s: "Hai nhóm ngày xấu cố định theo tháng Âm lịch cần tránh tuyệt đối khi làm nhà, cưới hỏi và mai táng theo lịch pháp cổ truyền." },
  { t: "Vì Sao Kiêng Cho Lửa, Cho Nước Đầu Năm Mới (Mùng 1 Tết)?", s: "Lửa tượng trưng sự đỏ may, nước tượng trưng tài lộc («tiền vào như nước»), nên ngày mùng 1 người xưa tránh xin hoặc cho lửa, nước để giữ lộc cho cả năm." },
  { t: "Kiêng Làm Vỡ Bát Đĩa, Gương Kính Ngày Tết & Cách Hóa Giải Khéo Léo", s: "Dân gian kiêng đổ vỡ đầu năm vì sợ điềm chia lìa; nếu lỡ tay chỉ cần mỉm cười đọc câu «Của đi thay người — Năm mới bình an» rồi dọn sạch an toàn." },
  { t: "Kiêng Vay Mượn, Đòi Nợ Đầu Năm & Ý Nghĩa Giữ Hòa Khí", s: "Người Việt cố gắng thanh toán hết nợ nần trước chiều 30 Tết và kiêng đòi nợ, vay tiền đầu năm để cả hai bên đều đón xuân vui vẻ thoải mái." },
  { t: "Vì Sao Kiêng Mặc Đồ Đen Trắng U Ám Đi Chúc Tết Ngày Mùng 1?", s: "Ngày đầu năm mới ưu tiên sắc đỏ, vàng, xanh tươi tắn tượng trưng hỷ khí, sức sống mới, tránh trang phục gợi không khí tang chế." },
  { t: "Giải Mã Tục Kiêng Ăn Thịt Vịt, Mực, Trứng Vịt Lộn Đầu Tháng (Mùng 1 ÂL)", s: "Do lối chơi chữ dân gian («đen như mực», «tan đàn xẻ nghé», «lộn ngược»), nhiều người kiêng ăn các món này đầu tháng và chỉ ăn vào cuối tháng để «xả xui»." },
  { t: "Kiêng Cắt Tóc, Cắt Móng Tay Đầu Tháng Hoặc Trước Kỳ Thi — Thực Hư Thế Nào?", s: "Quan niệm xưa gắn mái tóc với sinh khí bản thân; ngày nay chỉ là thói quen tâm lý, giữ gọn gàng sạch sẽ vẫn là điều quan trọng nhất." },
  { t: "Vì Sao Không Nên Chụp Ảnh 3 Người Đứng Ngang Nhau? (Giải Mã)", s: "Quan niệm dân gian cũ cho rằng người đứng giữa dễ bị «hút vía»; thực chất chỉ là yếu tố bố cục nhiếp ảnh cổ, ngày nay hoàn toàn không cần lo ngại." },
  { t: "Kiêng Huýt Sáo Ban Đêm & Gọi Tên Nhau Giữa Đêm Khuya", s: "Mẹo dân gian nhắc nhở giữ yên tĩnh cho xóm làng nghỉ ngơi ban đêm và tránh làm giật mình người lớn tuổi, trẻ nhỏ." },
  { t: "Kiêng Đặt Gương Đối Diện Giường Ngủ & Cửa Chính Theo Phong Thủy", s: "Gương đặt đối diện giường dễ gây giật mình khi tỉnh giấc nửa đêm làm giảm chất lượng giấc ngủ; đặt đối diện cửa chính làm tán khí." },
  { t: "Kiêng Để Cây Xương Rồng Có Gai Nhọn Trong Phòng Khách & Bàn Làm Việc", s: "Phong thủy khuyên ưu tiên cây lá tròn xanh mượt (kim tiền, trầu bà, lan ý) trong nhà để tạo cảm giác mềm mại hòa nhã, xương rồng chỉ nên đặt ngoài ban công." },
  { t: "Kiêng Kỵ Khi Đi Đám Tang (Trẻ Nhỏ, Phụ Nữ Mang Thai & Cách Đốt Vía)", s: "Người sức đề kháng yếu nên hạn chế đến nơi lạnh khí; khi đi viếng về dân gian hay hơ tay qua lá bưởi/lửa ấm hoặc tắm nước gừng ấm để phòng cảm lạnh." },
  { t: "Vì Sao Kiêng Cắm Đũa Đứng Thẳng Giữa Bát Cơm?", s: "Hình dáng giống bát cơm bông cắm hương trong tang lễ, là điều đại kỵ về cả thẩm mỹ lẫn lễ nghi trên mâm cơm gia đình." },
  { t: "Kiêng Tặng Khăn Tay, Dao Kéo, Đồng Hồ Cho Người Yêu / Vợ Chồng Mới Cưới", s: "Theo lối liên tưởng dân gian (khăn tay gợi lau nước mắt, dao kéo gợi chia cắt); nếu muốn tặng đồ gia dụng thì người nhận gửi lại 1 đồng xu tượng trưng «mua lại»." },
  { t: "Giải Mã Tục «Đốt Vía» Khi Mở Hàng Sáng Sớm Gặp Khách Khó Tính", s: "Nhiều tiểu thương đốt tờ giấy nhỏ bước qua cầu «vía lành ở lại, vía dữ đi qua» để tự giải tỏa tâm lý căng thẳng và tiếp tục buôn bán vui vẻ." },
  { t: "Kiêng Đi Qua Cửa Chính Giữa Tam Quan Khi Vào Lễ Chùa", s: "Cửa giữa Tam Quan dành cho Chư Phật và bậc cao tăng; Phật tử khi vào chùa đi cửa bên phải (hữu) và ra cửa bên trái (tả) để tỏ lòng cung kính." },
  { t: "Kiêng Đặt Bàn Thờ Dưới Gầm Cầu Thang Hoặc Đối Diện Nhà Vệ Sinh", s: "Bàn thờ là chốn linh thiêng cần sự thanh tịnh, thoáng sạch và vững chãi; tránh nơi ẩm thấp, ồn ào bước chân đi lại phía trên." },
  { t: "Vì Sao Xưa Kiêng Làm Nhà, Cưới Hỏi Vào Tháng 7 Âm Lịch (Tháng Cô Hồn)?", s: "Tháng 7 Âm lịch thường rơi vào cao điểm mùa mưa bão Ngâu (tháng 8 Dương lịch) bất tiện cho xây dựng và đi lại cưới hỏi, đồng thời là mùa Vu Lan báo hiếu." },
  { t: "Giải Mã Hiện Tượng «Mắt Giật Trái – Phải» & «Hắt Xì Hơi» Theo Giờ Dân Gian", s: "Mẹo chiêm nghiệm vui trong dân gian về điềm báo; dưới góc nhìn y học còn là dấu hiệu cơ thể thiếu ngủ, mỏi mắt cần nghỉ ngơi." },
  { t: "Kiêng Để Giày Dép Lộn Xộn Mũi Hướng Vào Giường Ngủ", s: "Nhắc nhở thói quen ngăn nắp vệ sinh phòng ngủ và giúp tinh thần thư thái trước khi đi ngủ." },
  { t: "Tục Kiêng Nói Lời Xui Xẻo, Cãi Vã Trong 3 Ngày Tết", s: "Giữ lời hay ý đẹp, hòa nhã đầu năm giúp khởi đầu năm mới tràn đầy năng lượng tích cực cho cả gia đình." },
  { t: "Cách Hóa Giải Khi Bắt Buộc Phải Làm Việc Lớn Vào Ngày Không Đẹp (Phép Chế Sát)", s: "Theo Ngọc Hạp Thông Thư: «Nhật bất như Thời» — dùng Giờ Hoàng Đạo thắng ngày xấu, đón hướng Hỷ Thần/Tài Thần và nhờ người hợp tuổi khởi sự." },
];

// 8. Xưng Hô & Gia Phong: +37 bài (tổng 2 + 37 = 39 bài)
const XUNG_HO_37 = [
  { t: "Phân Biệt Vai Vế Bên Nội (Bác – Chú – Cô) & Bên Ngoại (Cậu – Dì) Chuẩn 3 Miền", s: "Bên nội: anh trai cha là Bác, em trai cha là Chú, chị em gái cha là Cô. Bên ngoại: anh em trai mẹ là Cậu, chị em gái mẹ là Dì." },
  { t: "Cách Gọi Vợ/Chồng Của Bác, Chú, Cô, Cậu, Dì (Bác Gái – Thím – Mợ – Dượng)", s: "Vợ chú là Thím, vợ cậu là Mợ, chồng cô là Chú/Dượng, chồng dì là Dượng (miền Bắc có nơi gọi chung là Chú)." },
  { t: "Quy Tắc Xưng Hô Theo Vai Vế Dòng Họ («Bé Bằng Củ Khoai, Cứ Vai Mà Gọi»)", s: "Trong họ hàng Việt Nam, thứ bậc tính theo đời (vai vế trong gia phả) chứ không tính theo tuổi tác lớn nhỏ." },
  { t: "Xưng Hô Trong Gia Đình 5 Thế Hệ: Kỵ – Cụ – Ông Bà – Cha Mẹ – Con – Cháu – Chắt – Chút", s: "Hệ thống danh xưng gia tộc giàu bản sắc: Đời 4 (Kỵ/Sơ), Đời 3 (Cụ/Cố), Đời 2 (Ông Bà), Đời 1 (Cha Mẹ), xuống dưới là Con – Cháu – Chắt – Chút (Chít)." },
  { t: "Cách Gọi «Ông Cố / Bà Cố» Miền Nam & «Cụ Ông / Cụ Bà» Miền Bắc", s: "Bố mẹ của ông bà nội/ngoại ở miền Bắc gọi là Cụ Ông – Cụ Bà, còn miền Trung và miền Nam gọi thân thương là Ông Cố – Bà Cố." },
  { t: "Cách Xưng Hô Giữa Anh Em Cọc Chèo (Đồng Hao) & Chị Em Dâu", s: "Hai người đàn ông lấy hai chị em ruột gọi là anh em cọc chèo (đồng hao); hai phụ nữ lấy hai anh em ruột gọi là chị em dâu, xưng hô theo vai của vợ/chồng." },
  { t: "Cách Xưng Hô Giữa Hai Bên Thông Gia (Ông Bà Thông Gia / Anh Chị Sui)", s: "Miền Bắc gọi là «Ông/Bà thông gia» hoặc «Bác thông gia»; miền Nam gọi thân mật là «Anh/Chị sui» (sui gia) đầy gắn bó." },
  { t: "Cách Xưng Hô «Cháu / Con» Khi Nói Chuyện Với Người Lớn Tuổi Bắc – Nam", s: "Miền Bắc xưng «cháu» với cô chú bác ngoài gia đình; miền Nam xưng «con» với tất cả người lớn tuổi hơn cha mẹ mình tạo cảm giác gần gũi ấm áp." },
  { t: "Phép Tắc Chào Hỏi «Đi Thưa Về Trình» Trong Gia Phong Truyền Thống", s: "Trước khi ra khỏi nhà biết thưa gửi ông bà cha mẹ đi đâu, mấy giờ về; khi về đến nhà chào hỏi rõ ràng để người lớn yên tâm." },
  { t: "Phép Trao – Nhận Đồ Bằng Hai Tay Với Bậc Trưởng Thượng", s: "Khi đưa chén trà, món quà hay nhận lì xì từ người lớn tuổi, luôn đưa và đón bằng hai tay kèm lời cảm ơn lễ phép." },
  { t: "Nghệ Thuật Pha Trà & Mời Trà Khách Quý Của Người Việt", s: "«Khách đến nhà không trà thì rượu». Rót trà đều tay không quá đầy, mời bậc cao niên trước rồi lần lượt đến khách quý." },
  { t: "Đạo Lý «Tôn Sư Trọng Đạo» & Cách Xưng Hô Với Thầy Cô Giáo Xưa – Nay", s: "«Không thầy đố mày làm nên» — giữ lễ kính trọng thầy cô suốt đời, thăm hỏi dịp Mùng 3 Tết và ngày Nhà Giáo 20/11." },
  { t: "Gia Phả Dòng Họ Là Gì? Ý Nghĩa Việc Ghi Chép & Truyền Đời Gia Phả", s: "Gia phả là cuốn sử sống của mỗi dòng tộc, ghi lại cội nguồn, tên húy, ngày giỗ và công đức tiền nhân để con cháu muôn đời nhớ gốc." },
  { t: "Ý Nghĩa Tên Đệm & Cách Đặt Tên Theo Bài Thơ Gia Phả (Đệm Đời)", s: "Nhiều dòng họ lớn dùng một bài thơ 5 hoặc 7 chữ để đặt chữ lót cho từng đời con cháu giúp nhận ra ngay vai vế khi gặp nhau." },
  { t: "Chữ «Hiếu» Trong Gia Đình Việt: Kính Dưỡng Lúc Sinh Tiền Hơn Cỗ Bàn Lúc Khuất", s: "Đạo hiếu cao nhất là quan tâm chăm sóc, lắng nghe và làm vui lòng cha mẹ khi còn khỏe mạnh." },
  { t: "Tình Làng Nghĩa Xóm («Bán Anh Em Xa Mua Láng Giềng Gần»)", s: "Nếp sống tương thân tương ái, tối lửa tắt đèn có nhau, biếu nhau bát canh ngon hay mùa quả chín trong vườn." },
  { t: "Phép Ứng Xử Giữa Mẹ Chồng – Nàng Dâu Thời Xưa & Hiện Đại", s: "Lấy sự tôn trọng, thấu hiểu và chân thành làm gốc để dung hòa hai thế hệ dưới một mái nhà." },
  { t: "Vai Trò Người Con Trưởng (Trưởng Nam / Trưởng Tộc) Trong Dòng Họ", s: "Người giữ hương hỏa, đứng ra chủ trì ngày giỗ chạp và kết nối đoàn kết anh em họ hàng nội ngoại." },
  { t: "Tục Kết Nghĩa Anh Em & Tình Bạn Tri Kỷ Trong Văn Hóa Việt", s: "Đề cao chữ tín, trọng nghĩa khinh tài, giúp đỡ nhau lúc hoạn nạn khó khăn." },
  { t: "Cách Xưng Hô «Mợ / Thầy» Xưa Ở Thành Thị Bắc Bộ", s: "Xưa nhiều gia đình nho giáo Hà Nội gọi cha là «Thầy», gọi mẹ là «Mợ» hoặc «U / Bu / Bầm» ở vùng quê Bắc Bộ." },
  { t: "Cách Gọi Cha Mẹ Giàu Bản Sắc 3 Miền: Bố Mẹ – Ba Má – Tía Má – Thầy U – Mệ", s: "Sự phong phú tuyệt đẹp của tiếng Việt qua cách gọi đấng sinh thành từ Bắc chí Nam." },
  { t: "Phép Ăn Nói «Lời Chào Cao Hơn Mâm Cỗ» & Giao Tiếp Tinh Tế", s: "Lời nói lịch sự, khiêm nhường và ấm áp mở ra mọi thiện cảm trong giao tiếp hằng ngày." },
  { t: "Tục Mời Rượu & Phép Uống Rượu Văn Minh Trong Tiệc Họ Hàng", s: "Chạm chén thấp hơn người lớn tuổi để tỏ lòng kính trọng, vui có chừng dừng đúng lúc, không ép rượu." },
  { t: "Truyền Thống Hiếu Học & Tủ Sách Gia Đình Qua Nhiều Thế Hệ", s: "Khuyến khích con cháu đọc sách, rèn chữ, trọng tri thức và nhân cách làm người." },
  { t: "Nếp Sống Tiết Kiệm, Quý Trọng Hạt Gạo & Sức Lao Động", s: "Dạy trẻ từ nhỏ ăn hết bát cơm, không lãng phí thức ăn, biết ơn người làm ra hạt gạo." },
  { t: "Phép Tiếp Khách Đến Chơi Nhà: Đón Từ Cổng – Tiễn Ra Ngõ", s: "Nét hiếu khách thanh lịch của người Việt khi có khách quý ghé thăm nhà." },
  { t: "Cách Xưng Hô Với Anh Chị Em Họ (Con Bác – Con Chú – Con Cô – Con Cậu)", s: "Con của Bác (anh cha) luôn là anh/chị họ dù nhỏ tuổi hơn; con của Chú (em cha) luôn là em họ." },
  { t: "Xưng Hô Trong Cửa Phật (Thầy, Sư Cô, Đạo Hữu, Phật Tử, Con / A Di Đà Phật)", s: "Khi vào chùa gặp chư Tăng Ni chắp tay niệm «A Di Đà Phật», xưng «con» và gọi «Thầy / Sư Thầy / Sư Cô» trang trọng." },
  { t: "Gia Huấn Ca & Những Câu Châm Ngôn Dạy Con Của Người Xưa", s: "Những vần thơ lục bát dễ nhớ về đạo làm con, đạo vợ chồng, đạo làm người lương thiện." },
  { t: "Tục Họp Họ Đầu Năm & Quỹ Khuyến Học Dòng Tộc", s: "Sáng mùng 4–6 Tết hoặc ngày Giỗ Tổ, dòng họ tổng kết năm cũ và khen thưởng con cháu học giỏi đỗ đạt." },
  { t: "Phép Tắc Gõ Cửa & Xin Phép Trước Khi Vào Phòng Người Khác", s: "Nét văn minh tôn trọng không gian riêng tư ngay trong chính gia đình nhiều thế hệ." },
  { t: "Cách Xưng Hô Khi Gọi Anh Em Kết Nghĩa Của Cha Mẹ (Chú – Bác – Cô)", s: "Luôn gọi tôn trọng ngang hàng với vai vế của cha mẹ để giữ phép lịch sự." },
  { t: "Ý Nghĩa Hoành Phi – Câu Đối Treo Trong Nhà Thờ Họ & Phòng Khách Việt", s: "Những bức hoành phi «Đức Lưu Quang», «Phúc Mãn Đường», «Uống Nước Nhớ Nguồn» nhắc nhở con cháu sống xứng danh tiền nhân." },
  { t: "Tục Đãi Khách Mâm Cao Cỗ Đầy & Văn Hóa Chia Phần Cho Người Ở Nhà", s: "Xưa đi ăn cỗ làng hay có tục «lấy phần» mang về cho ông bà già yếu và trẻ nhỏ ở nhà — biểu trưng sự thơm thảo." },
  { t: "Nếp Giữ Chữ Tín Trong Kinh Doanh & Giao Ước Dân Gian", s: "«Một lần bất tín vạn lần bất tin» — cốt cách buôn bán chân chính của thương nhân Việt." },
  { t: "Tục Gửi Quà Quê & Biếu Xén Ngày Lễ Tết Giữa Con Cháu Đi Làm Xa", s: "Gói trà, cân cốm, chai mật ong quê hương mang theo cả tấm lòng thơm thảo gắn kết gia đình." },
  { t: "Giữ Gìn Tiếng Mẹ Đẻ & Kể Chuyện Cổ Tích Việt Cho Trẻ Nhỏ", s: "Nuôi dưỡng tâm hồn trẻ thơ bằng kho tàng cổ tích Tấm Cám, Thánh Gióng, Cây Tre Trăm Đốt." },
];

// 9. Cổ Lễ & Tang Chế Xưa: +37 bài (tổng 2 + 37 = 39 bài)
const CO_LE_37 = [
  { t: "Sách «Thọ Mai Gia Lễ» Là Gì? Giá Trị Kinh Điển Trong Nghi Lễ Tang Chế Việt", s: "Bộ sách lễ nghi cổ do tiến sĩ Hồ Sĩ Tân (thế kỷ XVIII) biên soạn, chuẩn hóa toàn bộ phép tắc tang lễ, tế tự và hiếu đạo người Việt." },
  { t: "Phép Bấm Cung Nhập Mộ – Thiên Di – Trùng Tang Chuẩn «Thọ Mai Gia Lễ»", s: "Nam khởi cung Dần thuận hành, Nữ khởi cung Thân nghịch hành bấm qua 4 mốc Tuổi – Tháng – Ngày – Giờ; Thìn Tuất Sửu Mùi là Nhập Mộ (Đại Cát)." },
  { t: "Lễ Mộc Dục (Tắm Gội Thay Áo Mới) & Phạn Hàm (Ngậm Gạo Tiền) Xưa", s: "Nghi thức chăm sóc thi hài người thân lần cuối thật sạch sẽ trang nghiêm trước khi khâm liệm." },
  { t: "Lễ Khâm Liệm & Nhập Quan Trong Tang Lễ Cổ Truyền", s: "Nghi thức bọc vải liệm và đặt thi hài người quá cố vào áo quan vào giờ lành đã chọn." },
  { t: "Lễ Thành Phục (Phát Tang) & Quy Định Khăn Tang Theo Ngũ Phục", s: "Con cháu chính thức đội khăn tang trắng (trảm thôi, tư thôi, đại công, tiểu công, ty ma) tùy theo mức độ thân sơ huyết thống." },
  { t: "Ý Nghĩa Bát Cơm Bông (Cơm Trứng Cắm Đũa Bông) Trên Linh Sàng", s: "Bát cơm đầy, quả trứng gà luộc và đôi đũa vót bông đặt trước linh cữu tượng trưng bữa cơm ấm áp con cháu dâng người thân." },
  { t: "Lễ Thiết Linh (Lập Bàn Thờ Vong) & Cúng Cơm Sáng – Chiều Trong 49 Ngày", s: "Bàn thờ vong đặt trang nghiêm tại nhà, hằng ngày con cháu dâng cơm canh như lúc người thân còn tại thế cho đến lễ Chung Thất." },
  { t: "Lễ Phúng Điếu (Viếng Tang) — Cách Viết Lời Chia Buồn & Lễ Vật Chuẩn Mực", s: "Nên mặc trang phục tối màu kín đáo, mang vòng hoa tươi/bức trướng/phong bì phúng điếu và gửi lời chia buồn chân thành tới tang quyến." },
  { t: "Lễ Triệu Tổ (Cáo Từ Đường) & Lễ Khiển Điện Trước Giờ Di Quan", s: "Nghi lễ báo cáo với Tổ tiên trong họ và làm lễ tiễn biệt cuối cùng trước khi di chuyển linh cữu ra nghĩa trang." },
  { t: "Lễ Động Quan & Di Quan (Đưa Tang) — Trật Tự Đứng Trong Đoàn Tang", s: "Trưởng nam đi trước bưng di ảnh/bát hương (hoặc đi giật lùi theo cổ tục), tiếp theo là con cháu và bà con lối xóm đưa tiễn." },
  { t: "Tục Rải Vàng Mã (Tiền Giấy) Dọc Đường Đưa Tang & Xu Hướng Văn Minh Nay", s: "Tục xưa mang ý nghĩa mua đường cho hương linh; ngày nay khuyến khích rải cánh hoa tươi hoặc không rải giấy vàng mã để giữ sạch phố phường." },
  { t: "Lễ Hạ Huyệt (An Táng) & Tục Ném Nắm Đất Tiễn Biệt Người Thân", s: "Con cháu mỗi người thả một nắm đất sạch (hoặc cánh hoa cúc trắng) xuống huyệt mộ tiễn biệt người thân lần cuối." },
  { t: "Lễ Phản Khốc (Rước Linh Vị Về Nhà) Sau Khi An Táng / Hỏa Táng", s: "Sau khi hạ huyệt hoặc hỏa táng xong, gia đình rước di ảnh và bát hương vong về đặt lên bàn thờ vong tại nhà." },
  { t: "Lễ Ngu Tế (Sơ Ngu, Tái Ngu, Tam Ngu) Trong Tang Lễ Xưa", s: "Ba lễ tế an ủi hương linh trong những ngày đầu sau khi an táng giúp linh hồn người thân được yên ổn." },
  { t: "Lễ Mở Cửa Mả (Lễ Tam Nhật — 3 Ngày Sau An Táng)", s: "Ngày thứ 3 sau khi chôn cất, gia đình mang lễ ra thăm phần mộ mới, dâng hương cầu Thổ Thần che chở cho mộ phần yên ấm." },
  { t: "Ý Nghĩa 7 Tuần Thất (49 Ngày) Trong Tang Chế Phật Giáo & Dân Gian", s: "Mỗi 7 ngày làm một lễ cúng thất (tổng 7 lần), con cháu ăn chay niệm Phật hồi hướng công đức giúp hương linh siêu sinh tịnh độ." },
  { t: "Lễ Chung Thất (49 Ngày) & Nghi Thức Thăng Linh Đưa Bát Hương Lên Bàn Thờ", s: "Kết thúc 49 ngày cúng cơm hằng ngày, gia đình xin phép Tổ tiên đưa bát hương và di ảnh người quá cố lên bàn thờ Gia Tiên." },
  { t: "Lễ Tốt Khốc (100 Ngày) — Ý Nghĩa Nhân Văn Của Lễ «Thôi Khóc»", s: "Mốc 100 ngày nhắc con cháu nén đau thương, giữ gìn sức khỏe để tiếp tục chăm lo cuộc sống gia đình." },
  { t: "Lễ Tiểu Tường (Giỗ Đầu — Tròn 1 Năm Âm Lịch)", s: "Kỳ giỗ đầu tiên sau khi người thân qua đời, họ hàng nội ngoại tề tựu trang nghiêm tưởng niệm." },
  { t: "Lễ Đại Tường (Giỗ Hết — Tròn 2 Năm Âm Lịch) & Hóa Mã Nhà Tang", s: "Kỳ giỗ tròn 2 năm Âm lịch đánh dấu gần hoàn tất thời gian đại tang, con cháu làm lễ bỏ đồ tang cũ." },
  { t: "Lễ Đàm Tế (27 Tháng — Xả Tang Hoàn Toàn) Theo Thọ Mai Gia Lễ", s: "Sau lễ Đại Tường 3 tháng (tròn 27 tháng), gia đình làm lễ Đàm Tế chính thức kết thúc tang kỳ và trở lại sinh hoạt bình thường." },
  { t: "Tục Cải Táng (Sang Cát / Bốc Mộ) Sau 3 Năm Ở Miền Bắc & Bắc Trung Bộ", s: "Sau khi an táng từ 3 năm trở lên, gia đình chọn ngày đẹp mùa thu đông làm lễ sang cát đưa linh cốt về phần mộ vĩnh cửu." },
  { t: "Hình Thức Hỏa Táng (Điện Táng) Văn Minh & Cách Làm Lễ Nhập Mộ", s: "Ngày càng phổ biến tại các đô thị vì sạch sẽ, tiết kiệm đất đai và bảo vệ môi trường; tro cốt được an vị tại công viên nghĩa trang hoặc gửi lên chùa." },
  { t: "Ý Nghĩa Bức Minh Tinh (Lá Phướn Ghi Danh Tánh Người Quá Cố)", s: "Dải lụa đỏ ghi rõ họ tên, chức tước, tuổi thọ của người mất theo cổ lễ để kính cáo thần linh và hậu thế." },
  { t: "Tục Đánh Trống Khẩu & Nhạc Hiếu (Phường Bát Âm) Trong Đám Tang Xưa", s: "Âm thanh nhạc lễ cổ truyền đưa tiễn người quá cố trang nghiêm, gợi niềm thương tiếc sâu lắng." },
  { t: "Gậy Tang (Gậy Tre Cho Cha, Gậy Vông Cho Mẹ) — Triết Lý «Cha Tròn, Mẹ Vuông»", s: "Con trai chống gậy tre tròn khi cha mất (tượng trưng Trời), gậy gỗ vông đẽo vuông khi mẹ mất (tượng trưng Đất)." },
  { t: "Tục Cúng Bách Nhật & Gửi Linh Vị Lên Chùa Nghe Kinh Phật", s: "Nhiều gia đình gửi ảnh thờ/bài vị người thân lên chùa để hằng ngày hương linh được nghe tiếng chuông mõ kinh kệ sớm siêu thoát." },
  { t: "Phong Thủy Chọn Đất An Táng (Âm Trạch) & Hướng Mộ Theo Cổ Thư", s: "Ưu tiên nơi đất cao ráo, thoáng đãng, không ngập úng, có sơn thủy hài hòa để phần mộ bền vững ngàn thu." },
  { t: "Cách Ghi Bia Mộ Chuẩn Mực (Họ Tên, Pháp Danh, Năm Sinh, Ngày Mất Âm – Dương)", s: "Ghi rõ ràng, trang trọng cả ngày Dương lịch và ngày Âm lịch để con cháu nhiều đời sau dễ dàng nhớ chính xác ngày giỗ." },
  { t: "Tục «Trùng Tang» & Cách Hóa Giải Bình Tĩnh, Không Mê Tín", s: "Nếu bấm cung theo Thọ Mai Gia Lễ thấy có mốc bất lợi, gia đình bình tĩnh nhờ nhà chùa tụng kinh cầu siêu, tích đức làm thiện hồi hướng thay vì lo sợ cực đoan." },
  { t: "Lễ Chạp Mộ (Tháng Chạp) & Tảo Mộ (Thanh Minh) — Hai Dịp Chăm Sóc Mộ Phần", s: "Mỗi năm con cháu ít nhất hai lần ra nghĩa trang dọn cỏ, lau bia mộ, thắp hương tưởng niệm ông bà tổ tiên." },
  { t: "Quy Định Kiêng Kỵ Trong Thời Gian Chịu Tang (Cưới Hỏi, Chúc Tết)", s: "Trong năm đầu đại tang, gia đình hạn chế dự tiệc linh đình và tránh đi xông đất đầu năm nhà người khác để giữ trọn lễ nghĩa." },
  { t: "Lễ Tế Giao & Tế Xã Tắc — Nghi Lễ Cổ Truyền Cấp Quốc Gia Xưa", s: "Các đại lễ tế Trời Đất cầu mưa thuận gió hòa, quốc thái dân an của các triều đại phong kiến Việt Nam." },
  { t: "Lễ Tế Đình Làng (Tế Xuân – Tế Thu) & Ban Tế Nam Quan Xưa", s: "Nghi thức tế tự trang trọng với áo thụng xanh, hia hài và văn tế cổ kính tại các ngôi đình làng Bắc Bộ." },
  { t: "Lễ Sóc Vọng & Đọc Văn Tế Nôm Trong Đời Sống Văn Hóa Cổ", s: "Văn tế Nôm giàu nhạc điệu bi tráng và trữ tình là di sản văn học quý báu của dân tộc." },
  { t: "Tục Thờ Đá, Thờ Cây Cổ Thụ & Tục Bái Vật Trong Tín Ngưỡng Dân Gian Xưa", s: "Biểu hiện lòng tôn kính thiên nhiên của cư dân nông nghiệp cổ («Thần cây đa, ma cây gạo»), nhắc nhở ý thức bảo vệ rừng cây cổ thụ." },
  { t: "Lễ Cầu An Giải Hạn Đầu Năm & Phóng Sinh Tích Đức Theo Cổ Lễ", s: "Kết hợp nghi lễ tâm linh trang nghiêm với hành động thiện nguyện thiết thực để nuôi dưỡng phúc đức bền lâu cho cả gia đình." },
];

export const PHONG_TUC_EXTRA_B: PhongTucArticle[] = [
  ...expandCompactCustoms("pt-lh", "Lễ Hội & Tín Ngưỡng Vùng Miền", LE_HOI_14, TOPIC_DEFAULTS_B),
  ...expandCompactCustoms("pt-kk", "Kiêng Kỵ & Giải Mã", KIENG_KY_24, TOPIC_DEFAULTS_B),
  ...expandCompactCustoms("pt-xh", "Xưng Hô & Gia Phong", XUNG_HO_37, TOPIC_DEFAULTS_B),
  ...expandCompactCustoms("pt-cl", "Cổ Lễ & Tang Chế Xưa", CO_LE_37, TOPIC_DEFAULTS_B),
];
