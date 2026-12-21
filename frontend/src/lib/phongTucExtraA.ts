import type { PhongTucArticle } from "./phongTucData";

interface CompactCustomSeed {
  t: string; // Title
  s: string; // Concise authentic summary / origin
  b?: string; // Miền Bắc nuance
  m?: string; // Miền Trung nuance
  n?: string; // Miền Nam nuance
  q?: string; // Practical modern FAQ question
  a?: string; // Practical modern FAQ answer
}

interface TopicRichProfile {
  bac: string;
  trung: string;
  nam: string;
  originNote: string;
  prepChecklist: string;
  stepsGuide: string;
  tabooGuide: string;
  modern: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  ctaLabel: string;
  ctaHref: string;
  soTemplateId?: string;
}

const TOPIC_DEFAULTS: Record<string, TopicRichProfile> = {
  "Cưới Hỏi 3 Miền": {
    bac: "Tại Bắc Bộ, nghi thức này được tiến hành trang trọng theo đúng phép tắc cổ truyền: chú trọng số tráp lẻ nhưng lễ vật bên trong chẵn đôi (trầu cau têm cánh phượng, bánh cốm – bánh phu thê, chè sen, rượu nếp), đại diện hai họ phát biểu đĩnh đạc, lễ gia tiên đủ 4 lạy 3 vái.",
    trung: "Tại Trung Bộ (Nghệ Tĩnh, Huế, Quảng Nam – Bình Định), gia phong đề cao sự nghiêm cẩn nhưng tiết kiệm, không phô trương; lễ vật gói gọn tinh tế với cơi trầu cau, rượu ngon quấn giấy đỏ, bánh phu thê Huế/bánh hồng và lời thưa chuyện lễ nghĩa trước bàn thờ Từ Đường.",
    nam: "Tại Nam Bộ và Miền Tây, không khí cởi mở nồng hậu, chuộng số chẵn trọn vẹn (4, 6, 8 mâm quả), cặp đèn cầy Long Phụng thắp sáng bàn thờ Gia Tiên và bữa tiệc thân mật kết nối hai bên thông gia (sui gia).",
    originNote:
      "Trong hệ thống Lục Lễ cổ truyền của người Việt (Nạp thái, Vấn danh, Nạp cát, Nạp tệ, Thỉnh kỳ, Thân nghinh), mỗi nghi thức hôn lễ đều mang ý nghĩa công khai xác lập mối giao hảo giữa hai dòng họ, kính cáo Tổ tiên chứng giám và chúc phúc cho đôi uyên ương trăm năm hòa hợp.",
    prepChecklist:
      "• Lễ vật truyền thống: Trầu cau tươi têm đẹp, cặp trà sen, cặp rượu ngon, bánh trái đặc trưng vùng miền (bánh cốm, bánh phu thê), hoa tươi và mâm ngũ quả.\n• Nhân sự & trang phục: Chọn bậc trưởng thượng có uy tín, gia đạo êm ấm làm đại diện phát biểu; hai họ ăn mặc áo dài truyền thống hoặc vest trang nhã.",
    stepsGuide:
      "• Bước 1 – Đón tiếp & Khai lễ: Hai gia đình hội ngộ đúng giờ Hoàng Đạo, đại diện nhà trai giới thiệu thành phần và trình bày lý do buổi lễ.\n• Bước 2 – Trao nhận lễ vật & Lên đèn: Nhà gái đón nhận sính lễ, đặt trang trọng lên bàn thờ Gia Tiên (thắp cặp đèn cầy Long Phụng nếu theo lệ Nam/Trung).\n• Bước 3 – Lễ bái Gia Tiên: Cô dâu chú rể thắp hương bái yết Tổ tiên, dâng trà rượu tỏ lòng tri ân ông bà cha mẹ hai bên.\n• Bước 4 – Lại quả & Chung vui: Nhà gái chia lại quả đúng số chẵn (dùng tay xé nhẹ, không dùng dao kéo) và mời tiệc thân mật.",
    tabooGuide:
      "Tránh chọn ngày Tam Nương (3, 7, 13, 18, 22, 27 ÂL), Nguyệt Kỵ (5, 14, 23 ÂL) hoặc giờ xung khắc tuổi cô dâu chú rể; không làm đổ vỡ bát đĩa, không dùng dao kéo cắt lễ vật lại quả và giữ không khí vui vẻ hòa nhã suốt buổi lễ.",
    modern:
      "Hôn lễ thời nay nên giữ trọn nét đẹp văn hóa cốt lõi (kính cáo Gia Tiên, tôn trọng hai bên cha mẹ) và lược bỏ thủ tục rườm rà tốn kém. Với các cặp đôi kết nối hai miền Bắc – Nam, chỉ cần hai gia đình trao đổi thống nhất trước về số tráp và trình tự là buổi lễ sẽ trọn vẹn ấm áp.",
    faq2Q: "Nếu hai gia đình khác vùng miền (ví dụ Bắc – Nam) thì nên theo phong tục bên nào?",
    faq2A: "Nguyên tắc đẹp nhất là «nhập gia tùy tục»: Lễ diễn ra tại nhà gái (Dạm ngõ, Ăn hỏi, Vu Quy) ưu tiên tôn trọng tập quán nhà gái; Lễ Thành Hôn tại nhà trai theo tập quán nhà trai, có sự bàn bạc vui vẻ trước giữa hai bên.",
    faq3Q: "Có cần chọn giờ Hoàng Đạo và đọc văn khấn Gia Tiên riêng không?",
    faq3A: "Nên chọn giờ Hoàng Đạo để khởi hành và làm lễ Gia Tiên, đồng thời chuẩn bị sẵn bài Văn Khấn Cưới Hỏi cổ truyền (bạn có thể mở trực tiếp tại mục Sớ Khấn & In A4 của ứng dụng).",
    ctaLabel: "→ Xem Ngày Tốt Cưới Hỏi Hợp Tuổi",
    ctaHref: "/xem-ngay",
    soTemplateId: "cuoi-hoi-gia-tien",
  },
  "Tết & Lễ Tiết 3 Miền": {
    bac: "Ở Miền Bắc, phong tục này gắn liền không khí tiết trời se lạnh, hoa đào Nhật Tân, bánh chưng xanh vuông vức, mâm cỗ truyền thống cân đối (bát măng, bóng thả, giò lụa, gà luộc lá chanh, xôi gấc) và lễ nghi đủ tuần tiết theo nông lịch.",
    trung: "Ở Miền Trung, nghi lễ giữ nét mộc mạc, trang trọng của xứ Huế và dải đất miền Trung với bánh tét, dưa món củ kiệu, mâm cơm cúng Tổ tiên chỉnh chu và tinh thần đoàn tụ sâu sắc.",
    nam: "Ở Miền Nam, sắc mai vàng rực rỡ hòa cùng tinh thần phóng khoáng: mâm cúng chuộng trái cây tươi ngọt, bánh tét nhân đậu thịt, thịt kho hột vịt, canh khổ qua nhồi thịt và chè trôi nước cầu mọi sự trôi chảy.",
    originNote:
      "Hệ thống Tết và 24 Tiết Khí trong năm của người Việt phản ánh triết lý sống hài hòa với chu kỳ Mặt Trăng – Mặt Trời và nền văn minh lúa nước. Mỗi dịp lễ tiết là một điểm dừng để con cháu tri ân Trời Đất, tưởng nhớ Tổ tiên và chăm lo sức khỏe dưỡng sinh theo mùa.",
    prepChecklist:
      "• Bàn thờ thanh tịnh: Bao sái lau dọn sạch sẽ bằng nước thảo mộc ấm, thay nước lọc tinh khiết và cắm bình hoa tươi theo mùa (cúc vàng, hoa sen, hoa đào/mai).\n• Lễ vật đặc trưng: Hương trầm sạch (thắp số lẻ 1 hoặc 3 nén), mâm ngũ quả tươi, trầu cau, trà sen, rượu trắng và món ăn đặc trưng của đúng tiết lễ.",
    stepsGuide:
      "• Bước 1 – Chuẩn bị chu đáo: Sắm sửa lễ vật tươi ngon trước giờ hành lễ, tránh sắm đồ giả hay trái cây dập héo.\n• Bước 2 – Bày biện chuẩn mực: Sắp xếp theo quy tắc «Đông Bình – Tây Quả», lễ chay đặt Ban Phật, lễ mặn đặt Ban Thần Linh và Gia Tiên.\n• Bước 3 – Dâng hương đọc văn khấn: Tắm rửa sạch sẽ, mặc trang phục chỉnh tề, thắp 3 nén hương, vái 3 vái rồi đọc văn khấn rõ ràng thành tâm, xong lạy 4 lạy 3 vái.\n• Bước 4 – Hạ lễ thụ lộc: Đợi hương cháy quá 2/3 tuần hương thì lễ tạ, hóa vàng an toàn (nếu có) và cả nhà cùng thụ lộc sum vầy.",
    tabooGuide:
      "Không to tiếng cãi vã, không nói lời xui xẻo trong ngày lễ tiết; không dùng miệng thổi tắt lửa hương/nến; hóa vàng tại nơi thoáng gió an toàn và không vứt tro, túi nilon xuống sông hồ.",
    modern:
      "Giữa nhịp sống hiện đại bận rộn, việc duy trì các lễ tiết truyền thống không cần quá cầu kỳ mâm cao cỗ đầy — chỉ cần một đĩa hoa quả tươi, nén hương trầm sạch và bữa cơm gia đình ấm áp cũng đủ nuôi dưỡng hồn cốt văn hóa cho con trẻ.",
    faq2Q: "Nếu ngày lễ tiết rơi vào ngày đi làm bận rộn, có thể cúng sớm hơn hoặc cúng buổi tối được không?",
    faq2A: "Hoàn toàn được! Gia chủ có thể cúng vào sáng sớm trước khi đi làm, buổi tối trước 19h hoặc cúng trước 1 ngày vào cuối tuần — cốt ở tấm lòng thành kính.",
    faq3Q: "Cúng lễ tiết trong năm nên cúng mâm chay hay mâm mặn?",
    faq3A: "Ban Phật bắt buộc cúng lễ chay 100%; Ban Thần Linh và Gia Tiên có thể cúng mâm chay hoặc mâm mặn tùy gia phong và điều kiện thực tế của gia đình.",
    ctaLabel: "→ Xem Lịch Âm & Ngày Tốt Lễ Tết",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-tat-nien",
  },
  "Làm Nhà & Khai Trương": {
    bac: "Tại Miền Bắc, gia chủ rất coi trọng xem kỹ 3 hạn tuổi (Tam Tai – Kim Lâu – Hoang Ốc), chuẩn bị gà trống tơ luộc ngậm hoa hồng đỏ, xôi gấc, bộ quần áo Quan Thần Linh và làm đúng thủ tục mượn tuổi – chuộc nhà nếu tuổi chưa thuận.",
    trung: "Tại Miền Trung, bên cạnh việc chọn ngày giờ Hoàng Đạo hợp mệnh, gia chủ đặc biệt chú ý hướng nhà đón gió mát tránh gió Lào – bão lũ, xông trầm tẩy uế kỹ trước khi nhập trạch và khai trương.",
    nam: "Tại Miền Nam, mâm cúng Động Thổ – Nhập Trạch – Khai Trương không thể thiếu bộ Tam Sên (thịt luộc, tôm luộc, trứng vịt), heo quay hoặc gà luộc, chè trôi nước và nghi thức lăn trái thơm (dứa) cầu tài lộc.",
    originNote:
      "Người Việt có câu «An cư lạc nghiệp» và «Tậu trâu, lấy vợ, làm nhà». Nghi lễ xây dựng, nhập trạch và khai trương thể hiện sự kính trọng với Thổ Địa Long Mạch bản xứ, giúp gia chủ khởi đầu công trình hay sự nghiệp kinh doanh với tâm thế vững vàng, tự tin.",
    prepChecklist:
      "• Hồ sơ xem ngày: Xác định đúng tuổi mụ gia chủ, kiểm tra hạn Tam Tai – Kim Lâu – Hoang Ốc (hoặc chọn người hợp tuổi mượn tuổi / mở hàng).\n• Mâm lễ đầy đủ: Hoa tươi (9 bông hồng đỏ hoặc hoa đồng tiền), ngũ quả, trầu cau, gạo muối, 3 chén rượu, 3 chén trà, gà luộc/heo quay hoặc lễ chay, giấy sớ khấn.",
    stepsGuide:
      "• Bước 1 – Chọn ngày giờ Đại Cát: Loại bỏ ngày Sát Chủ, Thọ Tử, Tam Nương, Nguyệt Kỵ và ngày Lục Xung với tuổi gia chủ.\n• Bước 2 – Thiết lập bàn lễ đúng hướng: Đặt bàn lễ ngoài trời (Động Thổ/Khai Trương) hoặc chính giữa phòng khách (Nhập Trạch) quay về hướng Hỷ Thần / Tài Thần.\n• Bước 3 – Đọc Sớ Khấn & Khởi sự: Thắp 3 hoặc 5 nén hương, đọc rõ bài văn khấn; đợi hương cháy quá nửa thì cuốc những nhát đầu tiên / đun ấm nước khai bếp / mời người hợp tuổi mở hàng.\n• Bước 4 – Tạ lễ & Hoàn tất: Hóa vàng mã gọn gàng, rải gạo muối cầu bình an và chia lộc cho thợ thuyền, nhân viên.",
    tabooGuide:
      "Tuyệt đối tránh khởi công vào giờ xung tuổi gia chủ; trong ngày Nhập Trạch không để ai đi tay không vào nhà, không cãi vã làm vỡ đồ đạc; với chung cư lưu ý dùng bếp điện và nhang trầm ít khói để đảm bảo an toàn phòng cháy.",
    modern:
      "Phong thủy xây dựng hiện đại là sự kết hợp hài hòa giữa tâm linh truyền thống với kiến trúc khoa học: đảm bảo ánh sáng tự nhiên, thông gió tốt, công năng thuận tiện và tuân thủ nghiêm ngặt an toàn kỹ thuật thi công.",
    faq2Q: "Nếu năm dự định làm nhà bị phạm Kim Lâu hoặc Hoang Ốc thì xử lý thế nào?",
    faq2A: "Gia chủ có thể dời sang năm Đại Cát gần nhất hoặc áp dụng thủ tục «Mượn Tuổi Làm Nhà» nhờ người thân sạch cả 3 hạn đứng ra làm lễ động thổ, cất nóc (xem gợi ý tự động ngay trong mục Xem Ngày).",
    faq3Q: "Mở cửa hàng kinh doanh online hoặc văn phòng nhỏ có cần cúng khai trương không?",
    faq3A: "Rất nên làm một mâm lễ gọn nhẹ (hoa tươi, ngũ quả, trà nước, bánh kẹo) vào giờ Hoàng Đạo để tạo dấu mốc khởi đầu thuận lợi và tinh thần phấn khởi cho cả tập thể.",
    ctaLabel: "→ Xem Ngày Tốt Làm Nhà & Khai Trương",
    ctaHref: "/xem-ngay",
    soTemplateId: "dong-tho",
  },
  "Sinh Nở • Đầy Tháng • Mừng Thọ": {
    bac: "Ở Miền Bắc, lễ Đầy Tháng – Thôi Nôi chú trọng 12 phần lễ nhỏ (xôi, chè, oản, trầu têm cánh phượng) kèm nghi thức «Khai hoa» (bắt miếng); còn lễ Mừng Thọ thường tổ chức trang trọng đầu xuân tại đình làng và gia đình.",
    trung: "Ở Miền Trung, gia đình chuẩn bị mâm cúng Mụ gọn gàng ấm cúng, coi trọng việc chăm sóc mẹ sau sinh bằng thảo mộc dân gian và nghi thức con cháu dâng trà chúc thọ ông bà trước bàn thờ Gia Tiên.",
    nam: "Ở Miền Nam, mâm cúng Mụ phân biệt rõ bé trai cúng chè đậu trắng, bé gái cúng chè trôi nước; dịp Thôi Nôi cực kỳ rộn ràng với mâm đồ bốc nghề nghiệp tương lai cho bé.",
    originNote:
      "Các nghi lễ vòng đời từ khi chào đời (Cúng Mụ Đầy Tháng, Thôi Nôi, Cúng Căn 3–6–9–12 tuổi) đến khi về già (Mừng Thọ Thất Tuần, Bát Tuần, Cửu Tuần) thể hiện sự trân quý sinh mạng, tình yêu thương gia đình và truyền thống «Kính lão đắc thọ» của người Việt.",
    prepChecklist:
      "• Lễ vật Cúng Mụ: 12 chén chè nhỏ + 1 tô lớn, 12 đĩa xôi nhỏ + 1 đĩa lớn, gà luộc chéo cánh, hoa tươi, ngũ quả, trầu cau, 12 đôi hài xanh + 1 đôi lớn.\n• Lễ Mừng Thọ: Hoa tươi, ngũ quả, bánh thọ, áo gấm/quà sức khỏe thiết thực cho ông bà và mâm cơm sum vầy con cháu.",
    stepsGuide:
      "• Bước 1 – Tính đúng ngày Âm lịch: Với Đầy Tháng & Thôi Nôi áp dụng «Gái lùi hai, trai lùi một» theo ngày sinh Âm lịch; với Mừng Thọ tính theo tuổi mụ (70, 80, 90, 100).\n• Bước 2 – Bày mâm lễ cân đối: Xếp bàn lễ 12 Bà Mụ và 3 Đức Ông gọn gàng (bàn trên cao hơn bàn dưới một chút) hoặc bàn thờ Gia Tiên trang nghiêm.\n• Bước 3 – Hành lễ & Chúc phúc: Đọc văn khấn cảm tạ, thực hiện nghi thức Khai Hoa / Bốc Thôi Nôi cho bé hoặc nghi thức dâng trà, lễ 2 lạy chúc thọ ông bà còn tại thế.\n• Bước 4 – Chia lộc sum vầy: Mời họ hàng, người thân cùng thụ lộc và gửi lời chúc tốt đẹp.",
    tabooGuide:
      "Với gia đình có trẻ sơ sinh, tuyệt đối không đốt quá nhiều hương khói trong phòng kín và tránh tụ tập quá đông gây mệt cho mẹ và bé; với lễ Mừng Thọ tránh mở âm thanh quá lớn hay kéo dài khuya ảnh hưởng sức khỏe người cao tuổi.",
    modern:
      "Hãy giữ trọn giá trị yêu thương, gắn kết của phong tục cổ truyền đồng thời áp dụng chăm sóc y khoa hiện đại (không kiêng tắm gội hay nằm than gây ngạt khi ở cữ, khám sức khỏe định kỳ cho ông bà và tiêm chủng đầy đủ cho bé).",
    faq2Q: "Quy tắc «Gái lùi hai, trai lùi một» khi cúng Đầy Tháng được tính cụ thể ra sao?",
    faq2A: "Lấy ngày sinh Âm lịch của bé làm gốc: bé trai lùi 1 ngày, bé gái lùi 2 ngày ở tháng kế tiếp. Ví dụ bé trai sinh 15/5 ÂL thì cúng 14/6 ÂL; bé gái sinh 15/5 ÂL thì cúng 13/6 ÂL.",
    faq3Q: "Khi mừng thọ ông bà cha mẹ còn sống thì lạy mấy lạy mới đúng phép?",
    faq3A: "Theo «Thọ Mai Gia Lễ», lễ người còn tại thế (mừng thọ ông bà cha mẹ, cưới hỏi bái song thân) chỉ lạy 2 lạy (biểu trưng Lưỡng nghi Âm Dương), khác với 4 lạy dành cho người đã khuất.",
    ctaLabel: "→ Xem Ngày Tốt & Văn Khấn Gia Đạo",
    ctaHref: "/xem-ngay",
    soTemplateId: "cung-mu-day-thang",
  },
  "Thờ Cúng & Giỗ Chạp": {
    bac: "Tại Miền Bắc, bàn thờ Gia Tiên thường thiết lập chuẩn 3 bát hương (Thần Linh ở giữa cao nhất, Gia Tiên bên phải, Bà Cô Ông Mãnh bên trái nhìn từ ngoài vào), giữ kỹ lễ Tiên Thường chiều hôm trước và Chính Kỵ sáng hôm sau.",
    trung: "Tại Miền Trung (nhất là xứ Huế, Nghệ Tĩnh, Quảng Nam), hệ thống Từ Đường dòng họ rất phát triển; nghi lễ tế giỗ kỵ giữ trọn nếp cổ truyền với ba tuần trà rượu trang nghiêm.",
    nam: "Tại Miền Nam, ngày giỗ ấm áp tình làng nghĩa xóm với tục «Nhóm Giỗ – Chánh Giỗ», con cháu quây quần gói bánh tét, nấu thịt kho tàu, canh khổ qua và mời bà con cùng chung mâm.",
    originNote:
      "Tín ngưỡng thờ cúng Tổ tiên là nét đẹp văn hóa thiêng liêng nhất của người Việt, bắt nguồn từ đạo lý «Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây», giúp kết nối các thế hệ quá khứ – hiện tại – tương lai thành một dòng chảy huyết thống bền chặt.",
    prepChecklist:
      "• Không gian thờ tự: Bàn thờ lau dọn sạch sẽ bằng khăn riêng và nước ấm pha gừng/ngũ vị, thay nước lọc mới, kiểm tra đèn thờ sáng trang nghiêm.\n• Phẩm vật dâng cúng: Hương trầm sạch (1 hoặc 3 nén), hoa tươi (cúc vàng, huệ trắng, sen), mâm ngũ quả, trầu cau, trà rượu và mâm cơm chay hoặc mặn tùy tâm.",
    stepsGuide:
      "• Bước 1 – Bao sái & Thay nước: Rửa tay sạch sẽ, thay nước thờ mới, bày biện hoa quả theo nguyên tắc «Đông Bình – Tây Quả».\n• Bước 2 – Cáo lễ Thần Linh trước: Thắp hương trình báo ngài Thổ Công, Táo Quân xin phép trước khi mời Tổ tiên về thụ hưởng.\n• Bước 3 – Đọc Văn Khấn Gia Tiên: Đọc rõ danh xưng đúng vai vế (tránh đọc Hiển Khảo/Hiển Tỷ nếu cha mẹ còn sống), khấn xong lạy 4 lạy 3 vái.\n• Bước 4 – Hóa vàng & Thụ lộc: Đợi hết 2/3 tuần hương thì lễ tạ, hạ lễ và cả nhà cùng quây quần thụ lộc.",
    tabooGuide:
      "Không dùng hoa giả, trái cây nhựa dâng cúng; không tự ý xê dịch bát hương khi lau dọn; không đặt đồ mặn lên Ban Phật; không nếm thử đồ ăn trước khi dâng lên bàn thờ.",
    modern:
      "Thờ cúng cốt ở «Lễ bạc tâm thành». Gia đình hiện đại nên ưu tiên nhang thảo mộc sạch không hóa chất để bảo vệ sức khỏe hô hấp, bày biện gọn gàng thanh tịnh và tiết giảm vàng mã để bảo vệ môi trường.",
    faq2Q: "Nhà chung cư diện tích nhỏ nên đặt 1 bát hương hay 3 bát hương?",
    faq2A: "Hoàn toàn có thể đặt 1 bát hương cỡ vừa thờ chung Hội Đồng Thần Linh và Gia Tiên nội ngoại, miễn vị trí đặt trang nghiêm, thông thoáng và sạch sẽ.",
    faq3Q: "Nếu bố mẹ còn sống thì trong bài văn khấn giỗ hoặc Mùng 1 cần lưu ý gì?",
    faq3A: "Không đọc chữ «Hiển Khảo, Hiển Tỷ» (vì đó là danh xưng dành riêng cho cha mẹ đã khuất), mà chỉ đọc «Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Tổ Khảo, Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội».",
    ctaLabel: "→ Mở Bài Văn Khấn Gia Tiên & Giỗ Chạp",
    ctaHref: "/xem-ngay",
    soTemplateId: "cung-gio",
  },
};

export function expandCompactCustoms(
  prefix: string,
  topic: string,
  seeds: CompactCustomSeed[],
  defaultsMap: Record<string, TopicRichProfile> = TOPIC_DEFAULTS
): PhongTucArticle[] {
  const def = defaultsMap[topic] || TOPIC_DEFAULTS["Cưới Hỏi 3 Miền"];
  return seeds.map((item, idx) => {
    const id = `${prefix}-${idx + 1}`;
    const shortTopicName = item.t.replace(/\(.*?\)/g, "").trim();
    const narrative = `1. Nguồn gốc & Ý nghĩa văn hóa\n${item.s} ${def.originNote}\n\n2. Chuẩn bị lễ vật & Không gian thực hành\n${def.prepChecklist}\n\n3. Trình tự thực hành chuẩn mực\n${def.stepsGuide}\n\n4. Lưu ý quan trọng & Kiêng kỵ tinh tế\n${def.tabooGuide}`;

    return {
      id,
      slug: id,
      topic,
      title: item.t,
      tags: [topic.toLowerCase(), item.t.toLowerCase()],
      has3RegionCompare: true,
      summary: `${item.s} Đây là một nét đẹp đặc sắc thuộc nhóm «${topic}» được lưu truyền qua nhiều thế hệ, vừa giữ gìn bản sắc gia phong Việt vừa mang lại sự an tâm, gắn kết cho các thành viên trong gia đình.`,
      regions: {
        BAC: item.b || `Với phong tục «${shortTopicName}»: ${def.bac}`,
        TRUNG: item.m || `Với phong tục «${shortTopicName}»: ${def.trung}`,
        NAM: item.n || `Với phong tục «${shortTopicName}»: ${def.nam}`,
      },
      narrative,
      modernView: def.modern,
      faqs: [
        {
          q: item.q || `Khi thực hành «${shortTopicName}» cần lưu ý điều gì quan trọng nhất?`,
          a:
            item.a ||
            "Điều quan trọng nhất là giữ tâm thành kính, chuẩn bị gọn gàng chu đáo trước giờ hành lễ và thống nhất rõ giữa các thành viên trong gia đình để mọi việc diễn ra thuận hòa, ấm cúng.",
        },
        { q: def.faq2Q, a: def.faq2A },
        { q: def.faq3Q, a: def.faq3A },
      ],
      ctaLabel: def.ctaLabel,
      ctaHref: def.ctaHref,
      soTemplateId: def.soTemplateId,
    };
  });
}

// 1. Cưới Hỏi 3 Miền: +35 bài (tổng 3 + 35 = 38 bài)
const CUOI_HOI_35: CompactCustomSeed[] = [
  { t: "Lễ Xin Dâu (Nghi Thức Mẹ Chú Rể Mang Cơi Trầu Đi Trước)", s: "Trước giờ đoàn rước dâu chính thức đến nhà gái, mẹ chú rể cùng một người thân lớn tuổi mang cơi trầu cau và chai rượu đến trước báo giờ lành và xin phép đón dâu." },
  { t: "Tục Nộp Cheo (Cheo Làng) Trong Hôn Lễ Cổ Truyền Xưa", s: "Xưa kia khi gả con gái sang làng khác, nhà trai phải nộp lễ «cheo» cho làng nhà gái để cộng đồng công nhận hôn nhân hợp pháp («Lấy chồng không cheo, tiền gieo xuống vực»)." },
  { t: "Ý Nghĩa Miếng Trầu Têm Cánh Phượng Trong Đám Cưới Việt", s: "«Miếng trầu là đầu câu chuyện». Trầu cau kết hợp vôi trắng tạo sắc đỏ thắm tượng trưng cho tình nghĩa vợ chồng son sắt thủy chung theo sự tích Trầu Cau." },
  { t: "Lễ Lên Đèn (Thắp Cặp Nến Long Phụng) Trên Bàn Thờ Gia Tiên", s: "Nghi thức đặc trưng của đám cưới Miền Nam và Miền Trung: nhà trai mang cặp đèn cầy Long Phụng lớn, nhà gái chuẩn bị chân đèn để cùng thắp sáng trước bàn thờ Tổ tiên." },
  { t: "Tục Trao Khay Rượu Hồng & Giao Bôi Của Cô Dâu Chú Rể", s: "Đôi uyên ương dâng rượu kính ông bà cha mẹ tỏ lòng tri ân sinh dưỡng rồi cùng uống chén rượu giao bôi hẹn ước đồng cam cộng khổ." },
  { t: "Lễ Nạp Tài (Tiền Dẫn Cưới / Lễ Đen) 3 Miền Khác Nhau Thế Nào?", s: "Tiền nạp tài (Miền Bắc gọi là Lễ Đen, Miền Nam gọi là Tiền Nạp Tài) là khoản lễ nhà trai biếu nhà gái phụ giúp chi phí tổ chức cưới và bày tỏ lòng biết ơn công nuôi dưỡng cô dâu." },
  { t: "Tục Mẹ Đẻ Không Đưa Con Gái Về Nhà Chồng — Thực Hư & Cách Hiểu Nay", s: "Xưa có tục mẹ cô dâu không đi đưa dâu vì sợ cảnh bịn rịn rơi nước mắt hay va chạm hai bà thông gia; ngày nay nhiều gia đình văn minh để cả bố mẹ hai bên cùng chung vui." },
  { t: "Tục Cô Dâu Bước Qua Chậu Bồ Kết / Lò Than Khi Về Nhà Chồng", s: "Nghi thức xưa ở một số vùng quê với mong muốn tẩy trừ vía xấu dọc đường và giúp cô dâu mới mang lại hơi ấm, sinh khí cho gia đình chồng." },
  { t: "Tục Rải Gạo Muối, Tiền Lẻ Dọc Đường Rước Dâu Khi Qua Cầu Ngã Ba", s: "Khi đoàn xe rước dâu đi qua cầu lớn hoặc ngã ba sông, người đại diện rải chút gạo muối hoặc tiền lẻ cầu bình an, thuận buồm xuôi gió." },
  { t: "Cách Chọn Người Trải Giường Tân Hôn (Người Tốt Vía Hạnh Phúc)", s: "Theo tục xưa, giường cưới của đôi trẻ được nhờ một phụ nữ phúc hậu, gia đình êm ấm có đủ nếp đủ tẻ trải ga gối mới để truyền vía hạnh phúc." },
  { t: "Tục Xin Dâu 2 Lần (Cưới Chạy Tang / Hóa Giải Tuổi Xung)", s: "Khi cô dâu chú rể gặp năm Kim Lâu nhẹ hoặc xung tuổi nhẹ, dân gian áp dụng nghi thức đón dâu hai lần tượng trưng để hóa giải trắc trở." },
  { t: "Ý Nghĩa Bức Trướng, Chữ Song Hỷ (囍) Treo Cổng Cưới", s: "Chữ Song Hỷ ghép từ hai chữ Hỷ đứng cạnh nhau, biểu trưng cho niềm vui nhân đôi của cả hai gia đình nhà trai và nhà gái." },
  { t: "Lễ Vấn Danh & So Tuổi (Bát Tự) Trong Lục Lễ Xưa", s: "Bước thứ hai trong Lục Lễ cổ truyền: nhà trai xin tên tuổi giờ sinh của cô dâu để xem sự hài hòa về bản mệnh, cung phi trước khi định ước." },
  { t: "Tục Chọn Người Đại Diện Chủ Hôn (Trưởng Tộc / Người Cao Niên)", s: "Người phát biểu đại diện hai họ thường là bậc trưởng thượng có uy tín, ăn nói đĩnh đạc, gia đình hòa thuận để mở lời tốt đẹp cho đôi trẻ." },
  { t: "Quy Tắc Ăn Mặc Áo Dài Cưới Truyền Thống Đỏ – Vàng – Trắng", s: "Áo dài đỏ tượng trưng may mắn hỷ sự, áo dài vàng đồng tượng trưng phú quý hoàng gia, áo dài trắng/kem mang nét thanh tao tinh khôi." },
  { t: "Tục Cô Dâu Không Ngoái Nhìn Lại Khi Lên Xe Hoa", s: "Quan niệm xưa dặn cô dâu khi rời nhà mẹ đẻ bước lên xe hoa đi thẳng không quay đầu lại để giữ tâm vững vàng xây dựng tổ ấm mới." },
  { t: "Tục Giấu Kim Khâu Hoặc Tỏi Nhỏ Trong Áo Cô Dâu Ngày Cưới", s: "Mẹo dân gian xưa giúp cô dâu giữ bình tĩnh, tránh cảm gió hay gặp vía nặng khi tiếp xúc đông người trong ngày trọng đại." },
  { t: "Lễ Gia Tiên Nhà Trai Khi Đón Cô Dâu Mới Bước Vào Cửa", s: "Ngay khi về đến nhà trai, cô dâu chú rể cùng thắp hương bái yết Tổ tiên nhà chồng để chính thức ra mắt con dâu mới của dòng họ." },
  { t: "Tục Chọn Đội Bê Tráp (Phù Dâu – Phù Rể) & Trao Bao Lì Xì Lại Duyên", s: "Đội bê tráp gồm các thanh niên nam nữ chưa kết hôn, chiều cao tương xứng; sau khi trao tráp hai bên trao lì xì lại duyên chúc nhau sớm tìm được ý trung nhân." },
  { t: "Ý Nghĩa Bánh Phu Thê (Bánh Xu Xê) & Bánh Cốm Trong Tráp Cưới", s: "Bánh cốm vuông xanh (Âm – Đất) kết hợp bánh phu thê tròn đỏ (Dương – Trời) biểu trưng cho sự giao hòa Âm Dương trọn vẹn của vợ chồng." },
  { t: "Lễ Thỉnh Kỳ (Báo Ngày Cưới Chính Thức Giữa Hai Gia Đình)", s: "Bước thứ năm trong Lục Lễ: sau khi đã ăn hỏi, nhà trai sang nhà gái trình ngày giờ Hoàng Đạo chính thức tổ chức lễ rước dâu." },
  { t: "Tục Trao Quà Hồi Môn (Vàng Cưới) Cho Cô Dâu Trước Khi Về Nhà Chồng", s: "Cha mẹ và họ hàng nhà gái trao tặng nhẫn, kiềng, lắc vàng làm vốn riêng cho cô dâu trước khi xuất giá, gửi gắm tình yêu thương và lời chúc sung túc." },
  { t: "Kiêng Kỵ Hai Đám Cưới Gặp Nhau Dọc Đường & Cách Hóa Giải", s: "Nếu hai đoàn xe hoa vô tình chạm mặt nhau trên đường, hai cô dâu trao đổi hoặc thả một cành hoa / phong bao nhỏ để hóa giải «xung hỷ»." },
  { t: "Tục «Cưới Chạy Tang» Khi Gia Đình Có Người Thân Cao Tuổi Ốm Nặng", s: "Tổ chức lễ thành hôn sớm, giản dị ấm cúng để ông bà cha mẹ kịp chứng kiến hạnh phúc của con cháu trước khi trăm tuổi." },
  { t: "Hôn Lễ Của Người Việt Xưa: Rước Dâu Bằng Thuyền Trên Sông Nước Miền Tây", s: "Nét văn hóa độc đáo vùng sông nước Cửu Long với đoàn ghe xuồng kết hoa lá dừa rước dâu rộn rã tiếng cười trên kênh rạch." },
  { t: "Cổng Cưới Lá Dừa Tươi Nghệ Thuật Đặc Trưng Nam Bộ", s: "Nghệ nhân miền Tây khéo léo đan lá dừa non, trái cau, ớt đỏ thành hình rồng phượng uy nghi ngay trước ngõ nhà gái." },
  { t: "Tục Làm Lễ Phản Bái & Cúng Tơ Hồng Đêm Tân Hôn", s: "Một số gia đình cổ truyền giữ lễ khấn Ông Tơ Bà Nguyệt cảm tạ đã xe duyên lành cho đôi vợ chồng trẻ." },
  { t: "Ý Nghĩa Cặp Chè Sen & Cặp Rượu Nếp Trong Mâm Quả Bắc Bộ", s: "Trà sen thanh tao tượng trưng cốt cách thủy chung, rượu nếp nồng đượm tượng trưng tình nghĩa vợ chồng gắn bó keo sơn." },
  { t: "Cách Tính Tuổi Kim Lâu Cho Nữ Giới Khi Xem Năm Cưới", s: "Theo cổ thư «Lấy vợ xem tuổi đàn bà», tuổi mụ chia 9 dư 1, 3, 6, 8 phạm Kim Lâu; tuy nhiên nhiều gia đình chỉ cần qua Đông Chí hoặc chọn ngày Đại Cát để hóa giải." },
  { t: "Tục Hát Trống Quân & Hát Đối Đáp Giao Duyên Mùa Cưới Xưa", s: "Sinh hoạt văn nghệ dân gian giàu chất thơ giúp trai gái làng quê xưa tìm hiểu, kết duyên trong không khí hội hè." },
  { t: "Nghi Thức Mời Trầu & Mời Thuốc Quan Khách Hai Họ", s: "Chú rể và cô dâu kính cẩn bưng khay trầu nước mời từng bậc trưởng thượng trong buổi lễ gia tiên." },
  { t: "Tục Chọn Người Quét Dọn Phòng Tân Hôn & Đặt Bát Hoa Quả May Mắn", s: "Phòng cưới được dọn sạch thơm tho, bày bình hoa tươi và đĩa táo đỏ, hạt sen, long nhãn cầu «tảo sinh quý tử»." },
  { t: "Vì Sao Nhà Gái Thường Treo Bức Chữ «Vu Quy» Còn Nhà Trai Treo «Tân Hôn»?", s: "«Vu Quy» nghĩa là con gái về nhà chồng; «Tân Hôn» là lễ đón dâu mới của nhà trai; còn «Thành Hôn» dùng cho tiệc chung của cả hai họ." },
  { t: "Tục Tổ Chức Lễ Hằng Thuận Tại Chùa Của Các Cặp Đôi Phật Tử", s: "Nghi lễ cưới trang nghiêm tại chùa dưới sự chứng minh của chư Tăng, đôi trẻ nghe giảng đạo lý vợ chồng thuận hòa theo kinh Thiện Sinh." },
  { t: "Lễ Mừng Cưới Vàng (50 Năm) & Cưới Bạc (25 Năm) Của Gia Đình Việt", s: "Con cháu tổ chức buổi lễ tri ân kỷ niệm 25 năm, 50 năm chung sống của cha mẹ ông bà, lan tỏa giá trị bền vững của hôn nhân." },
];

// 2. Tết & Lễ Tiết 3 Miền: +24 bài (tổng 3 + 24 = 27 bài)
const TET_LE_TIET_24: CompactCustomSeed[] = [
  { t: "Tục Dựng Cây Nêu Ngày Tết (23 Tháng Chạp Đến Mùng 7 Khai Hạ)", s: "Cây tre cao treo khánh đất, lá dứa, bùa ngũ sắc dựng trước sân nhà ngày 23 Chạp để báo hiệu lãnh thổ gia đình và xua đuổi tà khí dịp Tết." },
  { t: "Tục Gói Bánh Chưng Xanh Miền Bắc & Bánh Tét Miền Trung – Nam", s: "Đêm 29–30 Tết cả gia đình quây quần bên bếp lửa canh nồi bánh chưng vuông (Đất) hoặc bánh tét tròn (Trời), biểu trưng sự đoàn viên ấm áp." },
  { t: "Tục Xin Chữ Ông Đồ & Khai Bút Đầu Xuân Tháng Giêng", s: "Đầu năm đi xin chữ thư pháp (Phúc, Lộc, Thọ, Tâm, Đức, Nhẫn, An) treo trong nhà để răn mình tu dưỡng đạo đức và cầu học hành tấn tới." },
  { t: "Tục Lì Xì (Mừng Tuổi) Đầu Năm & Ý Nghĩa Phong Bao Màu Đỏ", s: "Người lớn mừng tuổi trẻ nhỏ chúc hay ăn chóng lớn, con cháu mừng tuổi ông bà chúc trường thọ; sắc đỏ bao lì xì tượng trưng cát tường tránh vía xấu." },
  { t: "Tục Hái Lộc Đầu Xuân Đêm Giao Thừa & Cách Hái Lộc Văn Minh", s: "Xưa người Việt ngắt một chồi non mang về nhà đón sinh khí; ngày nay khuyến khích thỉnh túi muối, cành mía hoặc bao lì xì lộc tại chùa thay vì bẻ cành cây xanh." },
  { t: "Lễ Khai Hạ (Hạ Cây Nêu Mùng 7 Tháng Giêng)", s: "Ngày Mùng 7 tháng Giêng đánh dấu kết thúc kỳ nghỉ Tết Nguyên Đán, các gia đình làm lễ hạ cây nêu và chính thức bước vào năm lao động mới." },
  { t: "Tục Tắm Nước Lá Mùi Già Chiều 30 Tết Thanh Tẩy Năm Cũ", s: "Nồi nước lá mùi già trổ hoa thơm nồng chiều 30 Tết giúp gột rửa bụi trần, mệt mỏi năm cũ để đón năm mới tinh tươm sảng khoái." },
  { t: "Tục Đốt Pháo Bông & Đón Giao Thừa Thời Khắc Tống Cựu Nghênh Tân", s: "Đúng 00h00 giờ Tý, cả nước rộn ràng tiếng trống, pháo hoa mừng năm mới, gia đình làm lễ Trừ Tịch ngoài trời và trong nhà." },
  { t: "Ý Nghĩa Câu Đối Đỏ Ngày Tết Treo Hai Bên Cửa Nhà", s: "«Thịt mỡ dưa hành câu đối đỏ / Cây nêu tràng pháo bánh chưng xanh» — câu đối gửi gắm ước vọng thái bình, nhân hòa và hưng thịnh." },
  { t: "Tết Nguyên Tiêu (Rằm Tháng Giêng) — «Lễ Phật Quanh Năm Không Bằng Rằm Tháng Giêng»", s: "Ngày trăng tròn đầu tiên của năm mới, các gia đình dâng lễ chay cầu an, thả hoa đăng và đi lễ chùa cầu bình an suốt 12 tháng." },
  { t: "Tết Hàn Thực (Mùng 3 Tháng 3) & Nguồn Gốc Bánh Trôi Bánh Chay Việt", s: "Mỗi dịp mùng 3/3 Âm lịch, người Việt nặn bánh trôi nhân đường phên và bánh chay đậu xanh dâng lên Tổ tiên thể hiện lòng thành kính và sum vầy." },
  { t: "Tiết Thanh Minh & Phong Tục Tảo Mộ Du Xuân Đầu Tháng 3 Âm Lịch", s: "Tiết trời trong sáng mát mẻ đầu tháng 4 Dương lịch, con cháu đi phát cỏ, đắp đất tu sửa phần mộ ông bà tổ tiên." },
  { t: "Tết Đoan Ngọ (Mùng 5 Tháng 5) — Tục «Giết Sâu Bọ» & Ăn Cơm Rượu Nếp", s: "Sáng sớm mùng 5/5 ÂL, người Việt ăn cơm rượu nếp, bánh ú tro và trái cây đầu hạ (vải, mận, đào) để cân bằng tiêu hóa và cầu mùa màng bội thu." },
  { t: "Lễ Thất Tịch (Mùng 7 Tháng 7) & Tục Ăn Chè Đậu Đỏ Cầu Duyên", s: "Gắn với truyền thuyết Ngưu Lang – Chức Nữ, ngày 7/7 Âm lịch trở thành dịp cầu duyên lành, gia đình hòa thuận và cầu sự khéo léo." },
  { t: "Đại Lễ Vu Lan Báo Hiếu (Rằm Tháng 7) & Nghi Thức Bông Hồng Cài Áo", s: "Người còn mẹ cài hoa hồng đỏ, người mất mẹ cài hoa hồng trắng, nhắc nhở đạo hiếu cao quý theo gương Đức Mục Kiền Liên." },
  { t: "Tết Trung Thu (Rằm Tháng 8) — Rước Đèn Ông Sao, Múa Lân & Phá Cỗ", s: "Tết thiếu nhi và Tết đoàn viên mùa thu với bánh nướng, bánh dẻo, cốm mới, bưởi ngọt và tiếng trống múa lân rộn rã." },
  { t: "Tết Trùng Cửu (Mùng 9 Tháng 9 Âm Lịch) & Tục Uống Trà Hoa Cúc", s: "Ngày hai số 9 dương cực trùng nhau, người xưa lên cao thưởng ngoạn mùa thu, uống trà hoa cúc cầu trường thọ bình an." },
  { t: "Tết Cơm Mới (Tết Trùng Thập 10/10 Âm Lịch) Tạ Ơn Hạt Ngọc Trời", s: "Sau vụ gặt lúa mùa tháng Mười, nhà nông nấu nồi cơm gạo nếp mới thơm lừng dâng cúng Thần Nông và Tổ tiên cảm tạ mùa màng no đủ." },
  { t: "Tết Hạ Nguyên (Rằm Tháng 10 Âm Lịch) & Lễ Hội Ok Om Bok Nam Bộ", s: "Một trong ba ngày Tam Nguyên lớn trong năm, đồng bào Nam Bộ rộn ràng lễ cúng trăng và hội đua ghe Ngo trên sông nước." },
  { t: "Tiết Đông Chí (21–22 Tháng 12 Dương Lịch) & Tục Ăn Chè Trôi Nước", s: "Ngày có đêm dài nhất trong năm, người xưa coi Đông Chí là bước ngoặt dương khí bắt đầu hồi sinh, gia đình quây quần ăn chè trôi nước ấm áp." },
  { t: "Tục Mùng 1 Tết Cha, Mùng 2 Tết Mẹ, Mùng 3 Tết Thầy", s: "Câu tục ngữ gói gọn đạo lý ứng xử ngày Tết của người Việt: kính trọng bên nội, hiếu nghĩa bên ngoại và tri ân thầy cô giáo." },
  { t: "Chợ Phiên Ngày Tết & Chợ Viềng Nam Định (Mùng 8 Tháng Giêng)", s: "Phiên chợ «mua may bán rủi» chỉ họp duy nhất một lần mỗi năm đêm mùng 7 rạng mùng 8 tháng Giêng, người đi chợ mua cây giống, nông cụ lấy lộc." },
  { t: "Tục Đi Chợ Hoa Tết & Ý Nghĩa Hoa Đào, Hoa Mai, Cây Quất", s: "Hoa đào trừ tà đón xuân Bắc Bộ, hoa mai 5 cánh tượng trưng Ngũ Phúc Nam Bộ, cây quất trĩu quả biểu trưng sum suê tài lộc." },
  { t: "Tục Hóa Vàng Tiễn Cụ (Mùng 3 – Mùng 5 Tết) & Hai Cây Mía Gánh Lộc", s: "Lễ kết thúc ba ngày Tết mời Tổ tiên dùng bữa cơm tạ rồi tiễn chân linh; miền Bắc thường đặt 2 cây mía nguyên ngọn cạnh bàn thờ làm gậy gánh lộc." },
];

// 3. Làm Nhà & Khai Trương: +14 bài (tổng 2 + 14 = 16 bài)
const LAM_NHA_14: CompactCustomSeed[] = [
  { t: "Lễ Động Thổ Khởi Công Làm Nhà & Phép Cuốc 5–7 Nhát Đầu Tiên", s: "Nghi lễ trình báo Thổ Địa Long Mạch khi đào móng xây nhà; gia chủ hoặc người mượn tuổi tự tay cuốc 5 hoặc 7 nhát đầu tiên tại góc hướng Cát." },
  { t: "Lễ Cất Nóc / Thượng Lương (Đổ Mái Tầng Cao Nhất)", s: "Cột mốc hoàn thành khung sườn ngôi nhà, xưa gác thanh đòn dông buộc vải đỏ, nay đổ mẻ bê tông mái cuối cùng vào giờ Hoàng Đạo." },
  { t: "Cách Tính 3 Hạn Lớn Khi Làm Nhà: Tam Tai – Kim Lâu – Hoang Ốc", s: "Ba tiêu chí cốt lõi trong phong thủy xây dựng Việt Nam giúp gia chủ chọn được năm Đại Cát (như cung Nhất Cát, Nhì Nghi, Tứ Tấn Tài)." },
  { t: "Thước Lỗ Ban 52.2cm, 42.9cm & 38.8cm Trong Xây Dựng Nhà Ở", s: "Quy tắc dùng đúng từng loại thước: 52.2cm đo thông thủy cửa, 42.9cm đo bậc thang – bàn bếp, 38.8cm đo bàn thờ và phần mộ." },
  { t: "Lễ Khai Trương Cửa Hàng, Công Ty & Mẹo Chọn Người Mở Hàng Hợp Tuổi", s: "Bày bàn lễ hướng ra cửa chính đón Tài Thần, sau khi cúng mời vị khách hợp tuổi, tính tình xởi lởi mua món hàng đầu tiên lấy vía đắt hàng." },
  { t: "Lễ Tạ Đất Hoàn Công Sau Khi Xây Xong Nhà", s: "Cảm tạ chư vị Thần Linh, Long Mạch đã che chở cho công trình thi công an toàn, thợ thuyền bình an vô sự." },
  { t: "Lễ Sửa Chữa, Cải Tạo Nhà Cửa (Khi Nào Cần Xem Tuổi, Khi Nào Chỉ Cần Xem Ngày?)", s: "Sửa nhỏ như sơn tường, lát gạch chỉ cần chọn ngày Hoàng Đạo; cơi nới thêm tầng, phá móng làm lại mái mới cần xem hạn tuổi gia chủ." },
  { t: "Lễ Khởi Công Đào Giếng & Chọn Vị Trí Mạch Nước Tốt Theo Phong Thủy", s: "Xưa nhà nông cúng Thủy Thần và Long Mạch trước khi đào giếng để cầu nguồn nước quanh năm trong mát ngọt lành." },
  { t: "Nguyên Tắc Đặt Bếp «Tọa Hung Hướng Cát» Theo Bát Trạch", s: "Đặt bếp nấu tại cung xấu để thiêu đốt khí hung, nhưng mặt bếp (hướng người đứng nấu quay lưng / hướng cửa bếp) quay về hướng tốt đón vượng khí." },
  { t: "Tục Tân Gia (Mừng Nhà Mới) & Chọn Quà Tặng Mang Ý Nghĩa Cát Tường", s: "Bạn bè họ hàng đến chúc mừng gia chủ an cư lạc nghiệp với tranh Thuận Buồm Xuôi Gió, Mã Đáo Thành Công, cây xanh phong thủy hoặc bộ ấm trà." },
  { t: "Lễ Cúng Khai Xuân Mở Hàng Đầu Năm Cho Doanh Nghiệp & Hộ Kinh Doanh", s: "Chọn ngày đẹp từ Mùng 2 đến Mùng 10 tháng Giêng để khai trương, lì xì đầu năm cho nhân viên tạo khí thế hưng thịnh." },
  { t: "Tục Xông Nhà Tẩy Uế Khi Thuê Mặt Bằng Hoặc Mua Nhà Cũ", s: "Dùng trầm hương, bồ kết, sả chanh xông khắp các phòng kết hợp mở rộng cửa sổ để làm mới trường khí trước khi sử dụng." },
  { t: "Lễ Cúng Xe Mới Mua (Ô Tô, Xe Máy) Cầu Thượng Lộ Bình An", s: "Đặt mâm lễ phía trước đầu xe quay về hướng tốt hợp tuổi chủ xe, thắp hương trình báo Lộ Thần và rắc nhẹ gạo muối quanh bánh xe." },
  { t: "Kiêng Kỵ Xây Cổng Nhà, Cầu Thang (Sinh – Lão – Bệnh – Tử) Chuẩn Phong Thủy", s: "Số bậc cầu thang tính theo công thức 4n+1 (17, 21, 25 bậc) rơi vào cung «Sinh» giúp bước chân nhẹ nhàng và tụ sinh khí." },
];

// 4. Sinh Nở • Đầy Tháng • Mừng Thọ: +21 bài (tổng 2 + 21 = 23 bài)
const SINH_NO_21: CompactCustomSeed[] = [
  { t: "Nghi Thức «Khai Hoa» (Bắt Miếng) Trong Lễ Đầy Tháng Cho Bé", s: "Sau khi cúng 12 Bà Mụ xong, người lớn bế bé ra trước mâm lễ dùng nhành hoa quơ nhẹ trước miệng bé đọc lời chúc bé hay ăn chóng lớn, ăn nói duyên dáng." },
  { t: "Mâm Đồ Bốc Thôi Nôi Tròn 1 Tuổi & Ý Nghĩa Từng Món Đồ", s: "Bé tự chọn 1 món đồ trên mâm (bút, sách, gương lược, máy tính, ống nghe, tiền, nắm xôi...) như lời chúc vui vẻ dự đoán năng khiếu tương lai." },
  { t: "Lễ Cúng Căn (3 Tuổi, 6 Tuổi, 9 Tuổi, 12 Tuổi) — Lễ Tạ Mụ Cuối Cùng", s: "Các mốc tuổi đánh dấu bước trưởng thành của trẻ nhỏ; đặc biệt mốc 12 tuổi là lễ tạ ơn 12 Bà Mụ đã hoàn thành sứ mệnh bảo bọc tuổi thơ." },
  { t: "Tục Đặt Tên Ở Nhà (Tên Cúng Cơm) Dễ Nuôi Cho Trẻ Sơ Sinh", s: "Xưa ông bà hay đặt tên dân dã (Tý, Tèo, Bống, Cún, Sóc...) để mong con dễ nuôi, khỏe mạnh, tránh bị vía nặng quấy phá." },
  { t: "Tục Kiêng Chụp Ảnh Trẻ Sơ Sinh Khi Đang Ngủ & Tránh Khen Quá Lời", s: "Quan niệm dân gian khuyên dùng lời khen nhẹ nhàng («trộm vía bé ngoan quá») thay vì khen thô trực tiếp để giữ bình an cho trẻ." },
  { t: "Tục Đeo Vòng Dâu Tằm, Bạc Nguyên Chất Cho Trẻ Nhỏ", s: "Vòng bạc giúp kỵ gió độc (nhận biết sức khỏe qua độ xỉn màu của bạc), cành dâu tằm dân gian tin giúp bé ngủ ngon ít giật mình." },
  { t: "Tục Bôi Son (Chấm Nhọ Nồi) Lên Trán Bé Khi Ra Đường Lần Đầu", s: "Một chấm son nhỏ giữa trán bé khi đi xa hoặc ra nơi đông người là mẹo dân gian giúp bé vững vía, ít quấy khóc đêm." },
  { t: "Tục Ở Cữ 1 Tháng Của Sản Phụ Xưa & Điều Chỉnh Khoa Học Ngày Nay", s: "Tục ở cữ giúp người mẹ nghỉ ngơi hồi phục sau sinh; ngày nay giữ ấm và ăn đủ chất nhưng vẫn tắm gội sạch bằng nước ấm, tránh nằm than gây ngạt khí." },
  { t: "Tục Treo Lá Dứa / Cành Gai Trước Cửa Phòng Sản Phụ Xưa", s: "Dấu hiệu tế nhị báo cho khách biết nhà có mẹ con mới sinh để giữ không gian yên tĩnh, sạch khuẩn cho trẻ sơ sinh." },
  { t: "Tục Đốt Vía (Đốt Giấy / Quả Bồ Kết) Khi Trẻ Khóc Dạ Đề", s: "Mẹo dân gian khi bé quấy khóc đêm sau khi tiếp xúc chỗ đông người; kết hợp kiểm tra nhiệt độ, tã và giấc ngủ khoa học cho bé." },
  { t: "Lễ Cầu Tự Tại Chùa & Đền Linh Thiêng Của Các Gia Đình Việt", s: "Vợ chồng hiếm muộn thành tâm lễ Phật, lễ Đức Quán Thế Âm Bồ Tát, tích đức làm việc thiện để gieo duyên lành đón con yêu." },
  { t: "Cách Đặt Tên Khai Sinh Cho Bé Hợp Ngũ Hành Bản Mệnh & Gia Phả", s: "Chọn tên hay, ý nghĩa nhân văn, tránh trùng tên húy ông bà tổ tiên trong dòng họ và hài hòa với hành bản mệnh năm sinh." },
  { t: "Tục Tặng Áo Lụa, Bức Trướng Chữ «Thọ» Trong Lễ Mừng Thọ", s: "Con cháu dâng tặng áo gấm đỏ/vàng và bức trướng thêu «Phúc Như Đông Hải – Thọ Tỷ Nam Sơn» chúc ông bà sống lâu trăm tuổi." },
  { t: "Lễ Thượng Thọ 80, 90, 100 Tuổi & Nghi Thức Dâng Trà Chúc Phúc", s: "Con cháu xếp hàng theo thứ bậc dâng chén trà sen thơm chúc ông bà sức khỏe dồi dào, giữ trọn đạo hiếu trong gia đình." },
  { t: "Tục Cắt Tóc Máu Lần Đầu Cho Trẻ Nhỏ & Chọn Ngày Đẹp", s: "Nhiều gia đình chọn ngày Hoàng Đạo sau khi bé cứng cáp (ngoài 3–6 tháng) để cắt tóc máu đầu tiên gọn gàng mát mẻ." },
  { t: "Tục «Bán Khoán» Con Vào Chùa Cho Đức Ông / Thánh Trần", s: "Xưa khi trẻ hay ốm vặt khó nuôi, cha mẹ làm lễ gửi tên (bán khoán) con lên cửa Phật hoặc cửa Thánh đến năm 12 tuổi thì làm lễ chuộc về." },
  { t: "Ý Nghĩa 12 Đôi Hài Xanh & 12 Phần Xôi Chè Trên Mâm Cúng Mụ", s: "Tượng trưng cho 12 vị Tiên Nương (Mỗi bà Mụ chăm lo một bộ phận: mắt, tai, tay, chân, nụ cười, tiếng nói...) cho em bé." },
  { t: "Tục Thăm Đẻ (Thăm Sản Phụ) — Nên Mang Gì & Kiêng Điều Gì?", s: "Nên thăm khi mẹ con đã ổn định sức khỏe, mang quà thiết thực (sữa, trái cây, tã bỉm, phong bì) và tránh ngồi quá lâu hoặc nói chuyện buồn." },
  { t: "Nghi Lễ Lễ Trưởng Thành (Lễ Đội Mũ / Cài Trâm) Trong Gia Phong Xưa", s: "Khi con trai đến tuổi 20 (lễ Quan) và con gái tuổi 15 (lễ Kê), gia đình báo cáo Tổ tiên công nhận con đã trưởng thành có trách nhiệm." },
  { t: "Tục Mời Bà Mụ / Người Mát Tay Tắm Bé Lần Đầu", s: "Chọn người khỏe mạnh, khéo léo, tính tình hiền hậu tắm gội nhẹ nhàng cho trẻ sơ sinh bằng nước lá trà xanh hoặc mướp đắng sạch." },
  { t: "Truyền Thống Kính Lão Đắc Thọ & Hội Người Cao Tuổi Làng Quê Việt", s: "Mỗi dịp đầu xuân, làng xã tổ chức mừng thọ tập trung tại đình làng tôn vinh các bậc cao niên sống mẫu mực cho con cháu noi theo." },
];

// 5. Thờ Cúng & Giỗ Chạp: +14 bài (tổng 2 + 14 = 16 bài)
const THO_CUNG_14: CompactCustomSeed[] = [
  { t: "Phân Biệt Thờ Phật, Thờ Thần Linh & Thờ Gia Tiên Trong Cùng Một Ngôi Nhà", s: "Bàn thờ Phật luôn đặt ở vị trí cao nhất và chỉ cúng lễ chay; bàn thờ Thần Linh & Gia Tiên đặt thấp hơn một bậc, trang nghiêm sạch sẽ." },
  { t: "Cách Bốc Bát Hương Mới & Nạp Bộ Cốt Thất Bảo Chuẩn Cổ Truyền", s: "Dùng tro rơm nếp rây mịn (không dùng cát), gói Thất Bảo (vàng, bạc, ngọc, mã não, san hô, xà cừ, hổ phách) đặt dưới đáy bát hương để tụ linh khí." },
  { t: "Quy Trình Tỉa Chân Nhang & Bao Sái Bàn Thờ Cuối Năm Đúng Phép", s: "Thắp hương xin phép trước, dùng khăn sạch riêng và nước ngũ vị hương ấm lau dọn, một tay giữ bát hương, để lại số lẻ 3, 5 hoặc 7 chân hương." },
  { t: "Bàn Thờ Thần Tài – Ông Địa: Quy Tắc «Tả Tài – Hữu Địa» & 3 Hũ Gạo Muối Nước", s: "Đặt tiếp địa nhìn ra cửa chính; từ ngoài nhìn vào Thần Tài bên trái, Ông Địa bên phải, ở giữa là 3 hũ gạo – muối – nước để cuối năm mới thay." },
  { t: "Thờ Bà Cô Ông Mãnh (Huyền Cô Huyền Cậu) Trong Gia Đạo Việt", s: "Những bậc tiền nhân mất trẻ trong dòng họ thường được thờ tại bát hương riêng bên trái bàn thờ (nhìn từ ngoài vào), rất linh thiêng phù hộ con cháu." },
  { t: "Lễ Giỗ Tổ Dòng Họ Tại Từ Đường (Nhà Thờ Họ) Hằng Năm", s: "Dịp quy tụ con cháu muôn phương về dâng hương tưởng niệm Thủy Tổ, cập nhật gia phả và trao học bổng khuyến học cho thế hệ trẻ." },
  { t: "Lễ Giỗ Hội Cho Các Cụ Đời Xa Không Còn Nhớ Rõ Ngày Mất", s: "Thường tổ chức chung vào tiết Thanh Minh hoặc Rằm tháng Bảy để tưởng nhớ trọn vẹn các bậc tiền nhân từ đời thứ 5 trở lên." },
  { t: "Ý Nghĩa Mâm Cỗ Cúng Mùng 1 & Rằm Hàng Tháng (Ngày Sóc Vọng)", s: "Mùng 1 (Sóc) mở đầu chu kỳ trăng mới, Rằm (Vọng) trăng tròn viên mãn — hai dịp con cháu hướng về Tổ tiên và tĩnh tâm giữa bộn bề cuộc sống." },
  { t: "Các Loại Hoa Nên Cắm & Nên Tránh Trên Bàn Thờ Gia Tiên", s: "Nên cắm hoa cúc vàng, hoa sen, hoa huệ trắng, hoa hồng đỏ, hoa đồng tiền; tránh hoa giả, hoa héo hoặc hoa có mùi quá hắc." },
  { t: "Ý Nghĩa Đôi Đèn Dầu / Nến Thờ & Chén Nước Thanh Tịnh Trên Hương Án", s: "Ánh đèn tượng trưng cho trí tuệ và hành Hỏa ấm áp, chén nước trong tượng trưng cho tâm thanh tịnh và hành Thủy cân bằng Ngũ Hành trên bàn thờ." },
  { t: "Phép Thắp Hương Số Lẻ (1, 3, 5 Nén) & Ý Nghĩa Từng Con Số", s: "Số lẻ thuộc Dương tượng trưng sự sinh sôi: 1 nén là Tâm hương, 3 nén là Tam Bảo / Thiên – Địa – Nhân, 5 nén là Ngũ Hành Ngũ Phương." },
  { t: "Cách Chọn Nhang Trầm Hương Sạch Tự Nhiên Bảo Vệ Sức Khỏe Gia Đình", s: "Nhang sạch làm từ bột gỗ trầm, quế, keo bời lời tự nhiên có màu nâu gỗ dịu, ít khói cay mắt và tàn rụng tự nhiên (không hóa chất cuốn tàn)." },
  { t: "Tục Đổi Bát Hương Khi Chuyển Nhà Mới (Mang Theo Hay Lập Mới?)", s: "Nếu vẫn là gia chủ cũ dọn sang nhà mới thì nên xin phép bưng bát hương cũ theo để giữ linh khí nối tiếp; nếu chuyển cho chủ khác mới cần hóa giải lập mới." },
  { t: "Lập Bàn Thờ Cho Nhà Chung Cư Hiện Đại Gọn Đẹp & Hợp Phong Thủy", s: "Dùng bàn thờ treo tường có tấm chống ám khói hoặc tủ thờ đứng nhỏ gọn đặt nơi yên tĩnh, tránh tựa lưng vào tường nhà vệ sinh hay phòng ngủ." },
];

export const PHONG_TUC_EXTRA_A: PhongTucArticle[] = [
  ...expandCompactCustoms("pt-ch", "Cưới Hỏi 3 Miền", CUOI_HOI_35),
  ...expandCompactCustoms("pt-tl", "Tết & Lễ Tiết 3 Miền", TET_LE_TIET_24),
  ...expandCompactCustoms("pt-ln", "Làm Nhà & Khai Trương", LAM_NHA_14),
  ...expandCompactCustoms("pt-sn", "Sinh Nở • Đầy Tháng • Mừng Thọ", SINH_NO_21),
  ...expandCompactCustoms("pt-tc", "Thờ Cúng & Giỗ Chạp", THO_CUNG_14),
];
