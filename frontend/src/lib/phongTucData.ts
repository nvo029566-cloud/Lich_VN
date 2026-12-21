import type { RegionKey } from "./vankhanData";

export const PHONG_TUC_TOPICS = [
  "Tất cả chủ đề",
  "Cưới Hỏi 3 Miền",
  "Tết & Lễ Tiết 3 Miền",
  "Làm Nhà & Khai Trương",
  "Sinh Nở • Đầy Tháng • Mừng Thọ",
  "Thờ Cúng & Giỗ Chạp",
  "Lễ Hội & Tín Ngưỡng Vùng Miền",
  "Kiêng Kỵ & Giải Mã",
  "Xưng Hô & Gia Phong",
  "Cổ Lễ & Tang Chế Xưa",
] as const;

export const PHONG_TUC_QUICK_TAGS = [
  "Dạm ngõ 3 miền",
  "Tráp ăn hỏi",
  "Ông Táo 3 miền",
  "Mâm ngũ quả",
  "Nhập trạch",
  "Đầy tháng",
  "Mua muối đầu năm",
  "Anh Hai miền Nam",
] as const;

export interface PhongTucFaq {
  q: string;
  a: string;
}

export interface PhongTucArticle {
  id: string;
  slug: string;
  topic: string;
  title: string;
  tags: string[];
  has3RegionCompare: boolean;
  summary: string;
  regions: Record<RegionKey, string>;
  narrative: string;
  modernView: string;
  faqs: PhongTucFaq[];
  ctaLabel: string;
  ctaHref: string;
  soTemplateId?: string;
}

export const PHONG_TUC_ARTICLES: PhongTucArticle[] = [
  // ===== 1. CƯỚI HỎI 3 MIỀN =====
  {
    id: "pt-dam-ngo",
    slug: "le-dam-ngo-3-mien",
    topic: "Cưới Hỏi 3 Miền",
    title: "Lễ Dạm Ngõ 3 Miền Bắc – Trung – Nam Gồm Những Gì & Trình Tự Chuẩn",
    tags: ["Dạm ngõ 3 miền", "cưới hỏi", "chạm ngõ", "đám nói"],
    has3RegionCompare: true,
    summary:
      "Lễ dạm ngõ (chạm ngõ, đám nói) là nghi thức mở đầu trong hôn lễ cổ truyền người Việt, nơi nhà trai chính thức sang thăm nhà gái để đặt vấn đề trăm năm cho đôi trẻ. Tuy giản dị và ấm cúng trong phạm vi nội tộc, buổi lễ mang ý nghĩa xác lập mối giao hảo thông gia và xin phép gia tiên cho đôi uyên ương chính thức tìm hiểu trước khi tiến tới ăn hỏi, rước dâu.",
    regions: {
      BAC: "Miền Bắc gọi là lễ Chạm ngõ hoặc Dạm ngõ. Lễ vật đặt trong một tráp hoặc giỏ mây phủ khăn đỏ, đặc biệt chú trọng con số chẵn (biểu trưng có đôi có cặp): cặp trà sen, cặp rượu nếp, bánh cốm/bánh phu thê, trầu cau têm cánh phượng (thường 9 hoặc 11 quả cau đẹp) và hoa quả tươi. Thành phần tham dự gọn nhẹ 5–7 người thân cận hai bên.",
      TRUNG: "Miền Trung chuộng sự trang trọng nhưng tiết kiệm, lễ vật thường gọn trong một khay trầu cau (cơi trầu), chai rượu ngon quấn giấy đỏ và đặc sản quê hương như bánh phu thê, bánh ít lá gai hoặc trà Cung Đình. Hai họ chú trọng lời thưa chuyện lễ nghĩa và ấn định ngày ăn hỏi – cưới ngay trong buổi dạm.",
      NAM: "Miền Nam gọi là Đám Nói hoặc lễ Xem Mặt. Lễ vật không thể thiếu cặp rượu trắng/rượu vang, cặp trà, đĩa trầu cau têm sẵn, bánh phu thê (bánh xu xê) và mâm trái cây tươi. Không khí cởi mở, thân tình, nhà gái thường đãi nhà trai bữa cơm gia đình đầm ấm sau khi thắp hương gia tiên.",
    },
    narrative:
      "Trong lục lễ cổ truyền (Nạp thái, Vấn danh, Nạp cát, Nạp tệ, Thỉnh kỳ, Thân nghinh), lễ Dạm ngõ chính là bước Nạp thái mở đầu cho mối nhân duyên giữa hai họ. Trước đây, nhiều gia đình còn giữ tục nhờ ông mai bà mối đi trước dò hỏi, ngày nay bố mẹ hai bên trực tiếp gặp gỡ trò chuyện chân thành.\n\nTrình tự chuẩn của buổi lễ gồm 4 bước gọn gàng: (1) Nhà trai đến đúng giờ lành, trao lễ vật và đại diện phát biểu đặt vấn đề trăm năm; (2) Nhà gái nhận lễ, mời hai bên gia đình lên thắp hương bàn thờ Gia Tiên cáo lễ; (3) Hai họ ngồi uống trà, thống nhất ngày ăn hỏi, số tráp sính lễ và ngày cưới; (4) Dùng bữa cơm thân mật thắt chặt tình thông gia.",
    modernView:
      "Ngày nay, nhiều cặp đôi ở xa hai miền có thể linh hoạt gộp lễ Dạm ngõ và Ăn hỏi hoặc tổ chức Dạm ngõ gọn nhẹ không nặng nề lễ vật đắt tiền. Điều cốt lõi nhất vẫn là sự tôn trọng phong tục vùng miền của hai gia đình và thái độ chân thành, cởi mở.",
    faqs: [
      {
        q: "Lễ dạm ngõ có cần xem ngày tốt không?",
        a: "Nên chọn ngày Hoàng Đạo, tránh ngày Tam Nương (3, 7, 13, 18, 22, 27 ÂL), Nguyệt Kỵ (5, 14, 23 ÂL) và ngày xung khắc tuổi cô dâu chú rể để hai họ thêm an tâm.",
      },
      {
        q: "Nhà trai đi dạm ngõ gồm những ai?",
        a: "Thường đi từ 5 đến 7 người gồm bố mẹ chú rể, chú rể, ông bà hoặc cô chú ruột đại diện phát biểu; tránh đi quá đông làm mất không khí ấm cúng nội tộc.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Cưới Hỏi Hợp Tuổi Gia Chủ",
    ctaHref: "/xem-ngay",
    soTemplateId: "dam-ngo-gia-tien",
  },
  {
    id: "pt-trap-an-hoi",
    slug: "le-an-hoi-quy-tac-so-trap-3-mien",
    topic: "Cưới Hỏi 3 Miền",
    title: "Lễ Ăn Hỏi & Quy Tắc Số Tráp (Lẻ – Chẵn) Khác Nhau Giữa 3 Miền",
    tags: ["Tráp ăn hỏi", "cưới hỏi", "sính lễ", "ăn hỏi"],
    has3RegionCompare: true,
    summary:
      "Lễ ăn hỏi (đính hôn) là nghi thức công bố chính thức hai họ đã định ước thông gia. Điểm thú vị nhất giữa ba miền nằm ở quy tắc chọn số mâm quả: Miền Bắc chuộng số lẻ (5, 7, 9 tráp), trong khi Miền Nam lại chọn số chẵn (4, 6, 8 mâm).",
    regions: {
      BAC: "Miền Bắc chọn số tráp LẺ (5, 7, 9 hoặc 11 tráp) theo quan niệm số lẻ tượng trưng sự sinh sôi phát triển; nhưng lễ vật bên trong mỗi tráp lại là số CHẴN (100 bánh cốm, 100 bánh phu thê, 2 chai rượu) mang ý nghĩa có đôi có cặp. Đặc trưng có bánh cốm Hàng Than, mứt sen trần và lợn sữa quay.",
      TRUNG: "Miền Trung thường chọn 5 hoặc 7 mâm quả gọn gàng phủ khăn đỏ. Lễ vật đặc trưng gồm bánh phu thê Huế, bánh hồng Bình Định, trầu cau, trà rượu và cặp nến tơ hồng (đèn cầy long phụng).",
      NAM: "Miền Nam chuộng số mâm quả CHẴN (6 mâm 'Lục Lộc' hoặc 8 mâm 'Bát Phát'), tượng trưng cho sự trọn vẹn, song hỷ. Đặc biệt luôn có cặp đèn cầy Long Phụng kích thước lớn để thắp trên bàn thờ Gia Tiên trong lễ lên đèn.",
    },
    narrative:
      "Trong lễ Ăn hỏi, nghi thức «Lại quả» (nhà gái chia lại một phần sính lễ cho nhà trai mang về) mang ý nghĩa chia sẻ phúc lộc giữa hai họ. Khi lại quả, nhà gái bắt buộc phải lấy số chẵn lễ vật, đặt ngửa nắp tráp lên trên và tuyệt đối dùng tay xé nhẹ trầu cau, bánh trái chứ không dùng dao kéo cắt vì sợ phạm chữ «đứt đoạn».\n\nNgoài ra, đội bê tráp nam thanh nữ tú chưa lập gia đình sau khi trao tráp sẽ trao nhau phong bao lì xì «lại duyên» tượng trưng cho việc không bị mất duyên và chúc nhau sớm gặp ý trung nhân.",
    modernView:
      "Với các đám cưới kết nối hai miền Bắc – Nam, nhà trai và nhà gái chỉ cần trao đổi trước để chọn số tráp phù hợp (phổ biến nhất hiện nay là 5 tráp hoặc 7 tráp theo nhà gái, hoặc 6 tráp hiện đại). Sự đồng thuận vui vẻ của hai gia đình quan trọng hơn hình thức cầu kỳ.",
    faqs: [
      {
        q: "Tại sao lại quả không được dùng dao kéo cắt?",
        a: "Dân gian quan niệm dùng dao kéo cắt chia lễ vật ăn hỏi mang điềm «cắt đứt», nên dùng tay tách nhẹ nhàng để giữ trọn duyên lành cho cô dâu chú rể.",
      },
      {
        q: "Nên chuẩn bị bao nhiêu phong bao lì xì cho đội bê tráp?",
        a: "Số phong bao bằng đúng số người bê tráp của hai bên (ví dụ 7 tráp thì 7 nam – 7 nữ trao chéo cho nhau), mệnh giá tượng trưng may mắn.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Ăn Hỏi & Cưới Hỏi",
    ctaHref: "/xem-ngay",
    soTemplateId: "cuoi-hoi-gia-tien",
  },
  {
    id: "pt-le-lai-mat",
    slug: "le-lai-mat-nhi-hy-sau-ngay-cuoi",
    topic: "Cưới Hỏi 3 Miền",
    title: "Lễ Lại Mặt (Nhị Hỷ) Sau Ngày Cưới & Ý Nghĩa Gắn Kết Hai Họ",
    tags: ["cưới hỏi", "lại mặt", "nhị hỷ"],
    has3RegionCompare: true,
    summary:
      "Lễ Lại Mặt (còn gọi là lễ Nhị Hỷ) diễn ra sau ngày cưới từ 1 đến 3 ngày, khi vợ chồng trẻ mang lễ vật quay lại thăm nhà gái, thắp hương gia tiên bên ngoại và dùng bữa cơm đầm ấm.",
    regions: {
      BAC: "Thường làm ngay sáng hôm sau ngày cưới (Nhị Hỷ). Nhà trai chuẩn bị lễ vật gồm gà luộc, xôi gấc, giò chả, bánh trái hoặc phong bì lễ để đôi trẻ mang về thắp hương bàn thờ nhà gái.",
      TRUNG: "Tổ chức sau cưới 1–3 ngày, chú trọng lời chào hỏi lễ phép của chàng rể mới với ông bà, cô bác bên nhà vợ cùng mâm cơm thân mật.",
      NAM: "Gọi là lễ Phản Bái hoặc Về Thăm Nhà Gái, không khí vui vẻ nhẹ nhàng; nhiều cặp đôi kết hợp lễ lại mặt ngay trước khi đi tuần trăng mật.",
    },
    narrative:
      "Lễ Lại Mặt thể hiện nét nhân văn sâu sắc của hôn lễ Việt: cô dâu mới về nhà chồng không bị cắt đứt với gia đình ruột thịt, đồng thời là dịp để chàng rể mới thể hiện lòng hiếu kính, biết ơn công sinh thành dưỡng dục của bố mẹ vợ.",
    modernView:
      "Nếu nhà trai và nhà gái ở cách xa hai tỉnh thành, lễ Lại Mặt có thể linh hoạt tổ chức vào dịp nghỉ lễ gần nhất hoặc ngay trước khi đôi trẻ lên đường về quê chồng.",
    faqs: [
      {
        q: "Lễ lại mặt vợ chồng mới cưới có ngủ lại nhà gái không?",
        a: "Theo tục xưa thường chỉ ăn cơm trưa rồi về trước tối; ngày nay nếu đường xa hai gia đình hoàn toàn có thể linh hoạt nghỉ lại cho an toàn sức khỏe.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Cho Gia Đạo",
    ctaHref: "/xem-ngay",
    soTemplateId: "cuoi-hoi-gia-tien",
  },

  // ===== 2. TẾT & LỄ TIẾT 3 MIỀN =====
  {
    id: "pt-ong-tao",
    slug: "cung-ong-cong-ong-tao-23-thang-chap-3-mien",
    topic: "Tết & Lễ Tiết 3 Miền",
    title: "Cúng Ông Công Ông Táo 23 Tháng Chạp 3 Miền Bắc – Trung – Nam Khác Nhau Thế Nào?",
    tags: ["Ông Táo 3 miền", "23 tháng chạp", "cá chép", "tết nguyên đán"],
    has3RegionCompare: true,
    summary:
      "Ngày 23 tháng Chạp hằng năm là dịp các gia đình Việt làm lễ tiễn Táo Quân (2 ông 1 bà) về trời tâu báo việc bếp núc, gia đạo trong năm cũ và cầu một năm mới ấm no, bình an.",
    regions: {
      BAC: "Miền Bắc cúng từ sáng sớm đến trước 12h trưa ngày 23 tháng Chạp. Bắt buộc có 3 con cá chép đỏ sống thả trong chậu nước sạch để phóng sinh sau khi cúng, kèm 3 bộ mũ áo hia Táo Quân và mâm cơm mặn truyền thống (gà luộc, xôi gấc, giò chả, canh măng).",
      TRUNG: "Miền Trung đặc biệt có tục dâng một con ngựa giấy có đầy đủ yên cương cùng giấy tiền vàng bạc, và thường thay mới tượng hoặc bài vị Táo Quân cũ mang đặt trang nghiêm dưới gốc cây cổ thụ hay miếu xóm.",
      NAM: "Miền Nam thường cúng vào tối 22 hoặc sáng 23 tháng Chạp. Lễ vật đặc trưng nhất là đĩa kẹo thèo lèo (mè xửng, kẹo đậu phộng) để «ngọt miệng» Táo Quân khi tâu báo, kèm bộ tranh giấy «Cò bay ngựa chạy» và chè trôi nước.",
    },
    narrative:
      "Theo truyền thuyết dân gian Việt Nam, Táo Quân gồm 2 ông và 1 bà (Thổ Công – Thổ Địa – Thổ Kỳ) cai quản việc bếp núc, đất đai và chợ búa trong gia đình. Tục thả cá chép ở miền Bắc gắn với tích «Cá chép hóa Rồng» — cá chép là phương tiện đưa Táo Quân vượt Vũ Môn lên Thiên đình.\n\nGia chủ nên bày mâm cúng trên bàn thờ Gia Tiên hoặc bàn thờ Thổ Công trang nghiêm, không nên đặt mâm cúng ngay cạnh bếp nấu chật chội bám dầu mỡ.",
    modernView:
      "Khi phóng sinh cá chép ngày 23 tháng Chạp, hãy nghiêng nhẹ bát sát mặt nước ở ao hồ, sông sạch để cá bơi tự nhiên; tuyệt đối không thả từ trên cầu cao xuống và không vứt túi nilon hay tro vàng mã xuống sông hồ để bảo vệ môi trường.",
    faqs: [
      {
        q: "Cúng Ông Công Ông Táo vào ngày 22 tháng Chạp có được không?",
        a: "Hoàn toàn được! Gia đình bận rộn có thể cúng từ chiều 21, ngày 22 cho đến trước 12h trưa ngày 23 tháng Chạp.",
      },
      {
        q: "Nên cúng Ông Táo trên bàn thờ chính hay dưới bếp?",
        a: "Nên cúng trang trọng trên bàn thờ Thần Linh / Gia Tiên (nếu nhà có bàn thờ Táo Quân riêng trên bếp sạch sẽ thì thắp thêm 1 nén hương dưới bếp).",
      },
    ],
    ctaLabel: "→ Xem Ngày Giờ Đẹp Tháng Chạp",
    ctaHref: "/xem-ngay",
    soTemplateId: "ong-cong-ong-tao",
  },
  {
    id: "pt-mam-ngu-qua",
    slug: "mam-ngu-qua-ngay-tet-3-mien",
    topic: "Tết & Lễ Tiết 3 Miền",
    title: "Ý Nghĩa Mâm Ngũ Quả Ngày Tết Cổ Truyền 3 Miền Bắc – Trung – Nam",
    tags: ["Mâm ngũ quả", "tết nguyên đán", "ngũ hành"],
    has3RegionCompare: true,
    summary:
      "Mâm ngũ quả gồm 5 loại trái cây dâng lên bàn thờ Tổ tiên dịp Tết Nguyên Đán tượng trưng cho Ngũ Hành (Kim – Mộc – Thủy – Hỏa – Thổ) và Ngũ Phúc Lâm Môn (Phú – Quý – Thọ – Khang – Ninh).",
    regions: {
      BAC: "Miền Bắc bày theo triết lý Ngũ Hành phối màu hài hòa: Nải chuối xanh (Mộc – như bàn tay Phật nâng đỡ) ôm trọn quả bưởi vàng hoặc phật thủ (Thổ) ở giữa, điểm thêm hồng đỏ/ớt (Hỏa), quýt/cam (Kim) và lê trắng/nho (Thủy). Nải chuối thường chọn số quả lẻ (15, 17, 19 quả).",
      TRUNG: "Miền Trung khí hậu khắc nghiệt nên không câu nệ tên gọi, cốt ở tấm lòng thành kính: có gì cúng nấy, miễn quả tươi ngon tròn trịa như thanh long, chuối, mãng cầu, dưa hấu, cam, quýt, dứa (thơm).",
      NAM: "Miền Nam bày theo lối chơi chữ đọc chệch gửi gắm ước vọng: «Cầu – Dừa – Đủ – Xài – Sung» (Mãng cầu, dừa, đu đủ, xoài, sung). Kiêng bày chuối ('chúi nhủi'), cam/quýt ('quýt làm cam chịu'), lê ('lê lết').",
    },
    narrative:
      "Dù khác biệt về loại trái cây do đặc thù khí hậu và thổ nhưỡng ba miền, mâm ngũ quả ngày Tết đều mang chung ý nghĩa tri ân Trời Đất đã ban cho mùa màng bội thu, dâng lên Tổ tiên những trái ngọt đầu xuân và gửi gắm ước nguyện năm mới no đủ, bình an.",
    modernView:
      "Không nên rửa trái cây quá ướt trước khi bày (dễ bị thối mốc khi để nhiều ngày Tết), chỉ nên dùng khăn ẩm lau sạch nhẹ nhàng lớp bụi phấn bên ngoài và giữ nguyên cuống lá xanh tươi để tăng sinh khí cho bàn thờ.",
    faqs: [
      {
        q: "Có bắt buộc phải đúng 5 loại quả trên mâm ngũ quả không?",
        a: "Truyền thống chọn 5 loại tượng trưng Ngũ Hành – Ngũ Phúc, nhưng hoàn toàn có thể bày thêm 7 hoặc 9 loại quả tươi đẹp nếu mâm bồng rộng.",
      },
    ],
    ctaLabel: "→ Xem Lịch Tết Nguyên Đán & Ngày Tốt",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-tat-nien",
  },
  {
    id: "pt-xong-dat-dau-nam",
    slug: "tuc-xong-dat-dau-nam-moi-3-mien",
    topic: "Tết & Lễ Tiết 3 Miền",
    title: "Tục Xông Đất Đầu Năm Mới & Cách Chọn Người Hợp Tuổi Xông Nhà",
    tags: ["tết nguyên đán", "xông đất", "đầu năm"],
    has3RegionCompare: true,
    summary:
      "Xông đất (đạp đất) là nghi thức đón vị khách đầu tiên bước vào nhà sau thời khắc Giao Thừa, với niềm tin người xông đất hợp tuổi, vía tốt, tính tình xởi lởi sẽ mang lại may mắn cả năm cho gia chủ.",
    regions: {
      BAC: "Miền Bắc rất coi trọng việc chọn trước người xông đất hợp tuổi Tam Hợp / Lục Hợp với gia chủ và năm mới, tránh người đang có tang hoặc tuổi Tứ Hành Xung. Người xông đất thường mang phong bao lì xì đỏ chúc Tết gia đình.",
      TRUNG: "Miền Trung chuộng người xông đất là người hiền lành, gia đình hạnh phúc, làm ăn khấm khá trong họ hàng hoặc hàng xóm thân thiết đến chúc Tết sáng mùng 1.",
      NAM: "Miền Nam gọi là Xông Nhà, không khí cởi mở; nhiều gia đình chọn chính gia chủ đi lễ chùa đêm Giao Thừa rồi mang cành lộc trở về tự xông đất cho ngôi nhà của mình.",
    },
    narrative:
      "Theo quan niệm cổ truyền, khi chọn người xông đất nên ưu tiên theo thứ tự: (1) Đạo đức tốt, tính tình vui vẻ rộng rãi, sức khỏe dồi dào; (2) Tuổi nằm trong nhóm Tam Hợp hoặc Lục Hợp với tuổi gia chủ và địa chi năm mới; (3) Mệnh Ngũ Hành tương sinh với mệnh gia chủ.",
    modernView:
      "Nếu không tiện nhờ người ngoài, gia chủ hoàn toàn có thể tự xuất hành trước Giao Thừa vài phút, hít thở không khí đầu xuân rồi bước vào nhà sau 00h00 để tự xông đất cho gia đình mình.",
    faqs: [
      {
        q: "Phụ nữ có thể xông đất đầu năm không?",
        a: "Hoàn toàn được! Miễn là người vui vẻ, thiện lương, khỏe mạnh và hợp tuổi gia chủ thì nam hay nữ xông đất đều rất tốt.",
      },
    ],
    ctaLabel: "→ Xem Tuổi Xông Đất & Ngày Đẹp Đầu Năm",
    ctaHref: "/xem-ngay",
    soTemplateId: "giao-thua-ngoai-troi",
  },

  // ===== 3. LÀM NHÀ & KHAI TRƯƠNG =====
  {
    id: "pt-nhap-trach",
    slug: "nghi-le-nhap-trach-ve-nha-moi-3-mien",
    topic: "Làm Nhà & Khai Trương",
    title: "Nghi Lễ Nhập Trạch Về Nhà Mới & 5 Bước Khai Khí Đón Lộc Chuẩn Cổ Truyền",
    tags: ["Nhập trạch", "về nhà mới", "làm nhà"],
    has3RegionCompare: true,
    summary:
      "Lễ Nhập Trạch là nghi thức trình báo với Thổ Địa, Thần Linh bản xứ khi gia đình chính thức dọn vào sinh sống tại ngôi nhà mới (nhà xây mới, nhà mua lại hoặc căn hộ chung cư).",
    regions: {
      BAC: "Gia chủ tự tay bưng bát hương Gia Tiên và bài vị bước vào nhà đầu tiên, theo sau là các thành viên mang bếp lửa, gạo, muối, nước và tiền bạc. Đun ấm nước sôi pha trà cúng Thần Linh rồi mới dọn đồ đạc vào.",
      TRUNG: "Chú trọng chọn giờ Hoàng Đạo hợp tuổi gia chủ, xông nhà bằng trầm hương hoặc bồ kết trước khi vào lễ để tẩy uế khí xây dựng, sau lễ cúng Thổ Công và Gia Tiên sẽ mời họ hàng bữa cơm tân gia.",
      NAM: "Thường có nghi thức lăn quả dứa (trái thơm) từ cửa chính vào nhà kết hợp hô lời chúc «Tiền vô như nước, gia đạo bình an», kèm mâm cúng chè trôi nước cầu mọi sự trôi chảy hanh thông.",
    },
    narrative:
      "5 bước chuẩn khi làm lễ Nhập Trạch: (1) Xông nhà tẩy uế bằng trầm hương hoặc thảo mộc trước giờ lành; (2) Gia chủ cầm bát hương/bài vị bước vào trước, các thành viên mang theo gạo, muối, nước, chiếu/đệm, không ai đi tay không; (3) Mở hết cửa sổ, bật sáng toàn bộ đèn điện và đun sôi một ấm nước trên bếp mới để kích hoạt dương khí; (4) Đọc văn khấn Nhập Trạch trình báo Thần Linh và Gia Tiên; (5) Gia chủ ở lại ngủ đêm đầu tiên tại nhà mới để xác lập nhân khí.",
    modernView:
      "Với căn hộ chung cư không được đốt bếp than tổ ong, gia chủ chỉ cần dùng bếp từ / bếp điện đun sôi một ấm nước pha trà nóng và đốt nụ trầm sạch ít khói là đã đầy đủ ý nghĩa khai hỏa, tụ sinh khí mà vẫn an toàn phòng cháy.",
    faqs: [
      {
        q: "Mua nhà chung cư cũ có cần làm lễ Nhập Trạch không?",
        a: "Rất nên làm để trình báo Thổ Công bản xứ về chủ nhân mới và thanh tẩy năng lượng cũ, giúp gia đình an cư lạc nghiệp.",
      },
      {
        q: "Có thể nhập trạch lấy ngày trước rồi mới chuyển đồ sau không?",
        a: "Được! Nếu ngày đẹp rơi vào giữa tuần bận rộn, gia chủ có thể làm lễ nhập trạch đúng giờ đẹp, ngủ lại 1 đêm rồi cuối tuần mới chuyển toàn bộ nội thất vào.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Nhập Trạch Hợp Tuổi",
    ctaHref: "/xem-ngay",
    soTemplateId: "nhap-trach",
  },
  {
    id: "pt-muon-tuoi-lam-nha",
    slug: "tuc-muon-tuoi-lam-nha-va-le-chuoc-nha",
    topic: "Làm Nhà & Khai Trương",
    title: "Tục Mượn Tuổi Làm Nhà & Quy Trình 5 Bước Chuộc Nhà Chuẩn Phong Thủy",
    tags: ["làm nhà", "động thổ", "mượn tuổi", "kim lâu"],
    has3RegionCompare: true,
    summary:
      "Khi gia chủ muốn xây nhà nhưng năm đó tuổi phạm Tam Tai, Kim Lâu hoặc Hoang Ốc (Ngũ Thọ Tử, Tam Địa Sát, Lục Hoang Ốc), dân gian áp dụng phép «Mượn Tuổi» nhờ người thân sạch cả 3 hạn đứng ra làm lễ động thổ, cất nóc.",
    regions: {
      BAC: "Miền Bắc giữ rất kỹ thủ tục viết giấy bán nhà tượng trưng (tượng trưng 99.000đ) cho người được mượn tuổi trước khi động thổ, và đến ngày Nhập Trạch sẽ làm lễ «Chuộc Nhà» mua lại tượng trưng.",
      TRUNG: "Miền Trung ưu tiên mượn tuổi người nam giới lớn tuổi hơn gia chủ trong họ hàng nội ngoại, sức khỏe tốt, gia đạo êm ấm, tránh mượn người đang chịu tang.",
      NAM: "Miền Nam thực hiện thủ tục nhẹ nhàng, trọng chữ tín và tình cảm; khi người mượn tuổi khấn động thổ, gia chủ tạm lánh ra khỏi khu đất một quãng ngắn cho đến khi xong lễ.",
    },
    narrative:
      "Quy trình 5 bước chuẩn: (1) Chọn người sạch 3 hạn Tam Tai – Kim Lâu – Hoang Ốc và chưa cho ai khác mượn tuổi trong cùng thời gian; (2) Làm giấy bán đất tượng trưng; (3) Người mượn tuổi thay mặt gia chủ khấn Động Thổ và cuốc những nhát đầu tiên; (4) Người mượn tuổi tiếp tục đứng lễ Đổ Mái / Cất Nóc; (5) Khi nhà xong, làm lễ Chuộc Nhà và gia chủ tự tay làm lễ Nhập Trạch.",
    modernView:
      "Mượn tuổi là giải pháp tâm lý – phong thủy giúp gia chủ an tâm khi buộc phải xây nhà vào năm không hợp tuổi, không hề gây ảnh hưởng đến quyền sở hữu pháp lý trên sổ đỏ.",
    faqs: [
      {
        q: "Có được mượn tuổi khi chỉ sửa chữa nhỏ trong nhà không?",
        a: "Chỉ khi động thổ làm móng mới, cơi nới thêm tầng hoặc thay đổi lớn kết cấu mái mới cần xem hạn tuổi và mượn tuổi; sửa chữa sơn phết nhẹ chỉ cần chọn ngày tốt.",
      },
    ],
    ctaLabel: "→ Kiểm Tra Hạn Tuổi Làm Nhà & Gợi Ý Mượn Tuổi",
    ctaHref: "/xem-ngay",
    soTemplateId: "dong-tho",
  },

  // ===== 4. SINH NỞ • ĐẦY THÁNG • MỪNG THỌ =====
  {
    id: "pt-day-thang-thoi-noi",
    slug: "tuc-cung-mu-day-thang-thoi-noi-3-mien",
    topic: "Sinh Nở • Đầy Tháng • Mừng Thọ",
    title: "Tục Cúng Mụ Đầy Tháng – Thôi Nôi & Quy Tắc «Gái Lùi Hai, Trai Lùi Một»",
    tags: ["Đầy tháng", "thôi nôi", "cúng mụ", "sinh nở"],
    has3RegionCompare: true,
    summary:
      "Theo tín ngưỡng dân gian Việt Nam, mỗi đứa trẻ sinh ra đều nhờ 12 Bà Mụ (Thập Nhị Mụ Nương) nặn nên hình hài và 3 Đức Ông che chở. Lễ Đầy Tháng (1 tháng) và Thôi Nôi (1 tuổi) là dịp tạ ơn và đặt tên chính thức cho bé.",
    regions: {
      BAC: "Miền Bắc cúng 12 phần lễ nhỏ (xôi, chè, oản, trầu têm cánh phượng) và 1 phần lễ lớn, gà trống luộc chéo cánh. Sau lễ cúng có nghi thức «Khai hoa» (bắt miếng): bế bé ra trước mâm lễ dùng nhành hoa quơ nhẹ trước miệng bé đọc lời chúc phúc.",
      TRUNG: "Miền Trung chuẩn bị mâm cúng gọn gàng gồm xôi, chè đậu xanh hoặc chè trôi nước, gà luộc và trầu cau. Chú trọng chọn người đức độ, khỏe mạnh trong họ đọc lời chúc phúc cho bé.",
      NAM: "Miền Nam phân biệt rõ: bé trai cúng chè đậu trắng, bé gái cúng chè trôi nước. Dịp Thôi Nôi tổ chức mâm đồ bốc dự đoán thiên hướng tương lai (sách, bút, gương, lược, xôi, tiền, máy tính...) rất rộn ràng.",
    },
    narrative:
      "Cách tính ngày cúng Đầy Tháng và Thôi Nôi theo Âm lịch áp dụng câu truyền miệng «Gái lùi hai, trai lùi một» (tức bé gái lùi 2 ngày, bé trai lùi 1 ngày so với ngày sinh Âm lịch). Ví dụ: Bé trai sinh 15/5 ÂL thì đầy tháng cúng 14/6 ÂL; bé gái sinh 15/5 ÂL thì đầy tháng cúng 13/6 ÂL.\n\nÝ nghĩa của quy tắc này theo dân gian là mong con gái luôn nhanh nhẹn tháo vát lo toan trước, con trai luôn chủ động vững vàng làm trụ cột gia đình.",
    modernView:
      "Hiện nay nhiều gia đình kết hợp cúng Mụ theo ngày Âm lịch truyền thống trong phạm vi gia đình và tổ chức tiệc sinh nhật theo ngày Dương lịch cho bạn bè. Nên dùng hương trầm sạch ít khói để đảm bảo an toàn hô hấp cho trẻ sơ sinh.",
    faqs: [
      {
        q: "Nếu năm có tháng nhuận thì tính ngày Thôi Nôi thế nào?",
        a: "Tính đủ 12 tháng Âm lịch kể từ tháng sinh (ví dụ sinh tháng 2 ÂL năm có tháng 4 nhuận thì thôi nôi rơi vào tháng Giêng năm sau, vẫn áp dụng gái lùi 2 trai lùi 1).",
      },
    ],
    ctaLabel: "→ Mở Bài Văn Khấn Cúng Mụ Đầy Tháng & Thôi Nôi",
    ctaHref: "/xem-ngay",
    soTemplateId: "cung-mu-day-thang",
  },
  {
    id: "pt-mung-tho",
    slug: "le-mung-tho-ong-ba-cha-me-truyen-thong",
    topic: "Sinh Nở • Đầy Tháng • Mừng Thọ",
    title: "Lễ Mừng Thọ Đầu Xuân & Ý Nghĩa Các Mốc Hạ Thọ – Trung Thọ – Thượng Thọ",
    tags: ["mừng thọ", "hiếu đạo", "đầu năm"],
    has3RegionCompare: true,
    summary:
      "Lễ Mừng Thọ (chúc thọ) thường tổ chức vào dịp đầu xuân tháng Giêng khi ông bà cha mẹ bước sang tuổi 70 (Thất tuần – Hạ thọ), 80 (Bát tuần – Trung thọ), 90 (Cửu tuần – Thượng thọ) và 100 tuổi (Bách tuế).",
    regions: {
      BAC: "Miền Bắc thường tổ chức lễ Mừng Thọ rộn ràng vào mùng 4 đến mùng 6 Tết tại đình làng/nhà văn hóa xã kết hợp tiệc gia đình; các cụ mặc áo gấm đỏ/vàng, nhận bằng chúc thọ và bức trướng chữ Thọ.",
      TRUNG: "Miền Trung chú trọng lễ dâng trà chúc thọ trang nghiêm trước bàn thờ Gia Tiên, con cháu quây quần đọc bài thơ chúc phúc đầm ấm.",
      NAM: "Miền Nam tổ chức bữa tiệc đoàn viên ấm cúng, con cháu chúc rượu mừng tuổi ông bà và tặng quà sức khỏe thiết thực.",
    },
    narrative:
      "«Kính lão đắc thọ» là truyền thống tốt đẹp ngàn đời của dân tộc Việt Nam. Theo sách *Thọ Mai Gia Lễ*, khi con cháu làm lễ mừng thọ bái lạy ông bà cha mẹ còn tại thế thì chỉ lạy **2 lạy** (biểu trưng Âm Dương sống động), khác với 4 lạy dành cho người đã khuất.",
    modernView:
      "Mừng thọ nên tổ chức gọn gàng, ấm cúng, tránh âm thanh quá ồn ào hay kéo dài quá khuya làm ảnh hưởng sức khỏe người cao tuổi.",
    faqs: [
      {
        q: "Mừng thọ tính theo tuổi Dương lịch hay tuổi Âm lịch (tuổi mụ)?",
        a: "Theo truyền thống Việt Nam, lễ Mừng Thọ tính theo tuổi mụ (tuổi Âm lịch): ví dụ sinh năm 1957 thì năm 2026 tròn 70 tuổi mụ sẽ làm lễ mừng thọ 70.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Tổ Chức Lễ Mừng Thọ",
    ctaHref: "/xem-ngay",
    soTemplateId: "mung-tho-ong-ba",
  },

  // ===== 5. THỜ CÚNG & GIỖ CHẠP =====
  {
    id: "pt-tien-thuong-chinh-ky",
    slug: "le-tien-thuong-cao-gio-va-chinh-ky",
    topic: "Thờ Cúng & Giỗ Chạp",
    title: "Lễ Tiên Thường (Cáo Giỗ) & Lễ Chính Kỵ Trong Gia Phong Người Việt",
    tags: ["giỗ chạp", "tiên thường", "chính kỵ", "thờ cúng"],
    has3RegionCompare: true,
    summary:
      "Trong truyền thống hiếu đạo Việt Nam, mỗi kỳ giỗ thường gồm hai buổi: Lễ Tiên Thường (cúng chiều hôm trước ngày giỗ) để cáo Thổ Công mời Tổ tiên về dự và Lễ Chính Kỵ (đúng ngày mất Âm lịch).",
    regions: {
      BAC: "Chiều hôm trước làm mâm cơm Tiên Thường cúng Thổ Công xin phép cho vong linh gia tiên về nhà; sáng hôm sau làm lễ Chính Kỵ mời nội ngoại đông đủ quây quần bên mâm cỗ truyền thống.",
      TRUNG: "Cúng Tiên Thường (cúng kỵ trước) rất được coi trọng tại các nhà thờ họ xứ Huế và Quảng Nam, giữ đúng nghi thức đọc văn khấn và dâng trà rượu ba tuần.",
      NAM: "Gọi là «Nhóm Giỗ» (hôm trước con cháu tụ họp gói bánh, nấu nướng và cúng cáo giỗ) và «Chánh Giỗ» (hôm sau thiết đãi bà con lối xóm đầm ấm với thịt kho hột vịt, khổ qua nhồi thịt).",
    },
    narrative:
      "Lễ Tiên Thường mang ý nghĩa vô cùng nhân văn: trước khi mời ông bà về dự giỗ, con cháu phải thắp hương trình báo xin phép ngài Thổ Công cai quản trong nhà, thể hiện phép tắc «Đất có Thổ Công, sông có Hà Bá». Ngoài ra, sáng ngày Tiên Thường con cháu thường ra mộ dọn cỏ mời hương linh về nhà.",
    modernView:
      "Các gia đình trẻ bận rộn có thể làm lễ Tiên Thường đơn giản bằng đĩa hoa quả, trầu cau và mâm cơm gia đình hằng ngày; cốt ở tấm lòng nhớ về nguồn cội.",
    faqs: [
      {
        q: "Ngày giỗ tính theo lịch Âm hay lịch Dương?",
        a: "Theo truyền thống Việt Nam, ngày giỗ luôn tính theo ngày mất Âm lịch hằng năm (bạn có thể lưu sẵn ngày giỗ Âm lịch tự lặp hằng năm tại mục Ghi Chú của ứng dụng).",
      },
    ],
    ctaLabel: "→ Mở Bài Văn Khấn Lễ Tiên Thường & Chính Kỵ",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-tien-thuong",
  },
  {
    id: "pt-dong-binh-tay-qua",
    slug: "quy-tac-bay-ban-tho-dong-binh-tay-qua",
    topic: "Thờ Cúng & Giỗ Chạp",
    title: "Quy Tắc Bày Bàn Thờ «Đông Bình – Tây Quả» & Vị Trí 3 Bát Hương Chuẩn",
    tags: ["thờ cúng", "đông bình tây quả", "bát hương"],
    has3RegionCompare: true,
    summary:
      "«Đông Bình – Tây Quả» là nguyên tắc bài trí bàn thờ kinh điển dựa theo quy luật Mặt Trời mọc phương Đông (bình hoa tươi tỏa hương) và lặn phương Tây (mâm trái cây kết trái ngọt).",
    regions: {
      BAC: "Bàn thờ Bắc Bộ thường có 3 bát hương (giữa thờ Thần Linh cao hơn một chút, phải nhìn từ ngoài vào là Gia Tiên, trái là Bà Cô Ông Mãnh), lọ hoa đặt bên trái (nhìn từ bàn thờ ra), mâm bồng quả đặt bên phải.",
      TRUNG: "Bàn thờ xứ Huế và Trung Bộ trang nghiêm với tủ thờ gỗ chạm khảm, bộ tam sự/ngũ sự bằng đồng sáng bóng và bài vị Tổ tiên đặt chính giữa.",
      NAM: "Bàn thờ Nam Bộ rộng thoáng với tủ thờ Gò Công, thường bày đối xứng 2 bình hoa tươi 2 bên và mâm trái cây lớn ở giữa trước bát hương.",
    },
    narrative:
      "Hiểu đúng hướng nhìn của câu «Đông Bình – Tây Quả»: Nếu đứng TỪ BÀN THỜ NHÌN RA CỬA CHÍNH thì bên trái là hướng Đông (đặt bình hoa), bên phải là hướng Tây (đặt đĩa quả). Ngược lại, nếu đứng TỪ NGOÀI NHÌN VÀO BÀN THỜ thì bình hoa ở bên phải, đĩa quả ở bên trái.",
    modernView:
      "Với bàn thờ treo tường chung cư diện tích nhỏ, gia chủ có thể dùng 1 bát hương thờ chung Thần Linh – Gia Tiên, 1 bình hoa tươi nhỏ và 1 đĩa quả gọn gàng, miễn luôn sạch sẽ và thông thoáng.",
    faqs: [
      {
        q: "Có nên đặt 2 bình hoa đối xứng trên bàn thờ không?",
        a: "Nếu bàn thờ rộng trên 1m53, bày 2 bình hoa đối xứng hai bên rất cân đối và đẹp mắt; khi đó mâm ngũ quả đặt chính giữa phía trước bát hương.",
      },
    ],
    ctaLabel: "→ Xem Hướng Bàn Thờ Hợp Tuổi Gia Chủ",
    ctaHref: "/xem-ngay",
    soTemplateId: "an-vi-bat-huong",
  },

  // ===== 6. LỄ HỘI & TÍN NGƯỠNG VÙNG MIỀN =====
  {
    id: "pt-gio-to-hung-vuong",
    slug: "tin-nguong-tho-cung-hung-vuong-10-3",
    topic: "Lễ Hội & Tín Ngưỡng Vùng Miền",
    title: "Tín Ngưỡng Thờ Cúng Hùng Vương & Lễ Hội Giỗ Tổ 10/3 Âm Lịch",
    tags: ["giỗ tổ", "đền hùng", "tín ngưỡng", "lễ hội"],
    has3RegionCompare: true,
    summary:
      "Tín ngưỡng thờ cúng Hùng Vương được UNESCO công nhận là Di sản Văn hóa Phi vật thể đại diện của nhân loại, biểu trưng cho tinh thần đại đoàn kết và đạo lý «Uống nước nhớ nguồn».",
    regions: {
      BAC: "Trung tâm lễ hội diễn ra tại Khu di tích lịch sử Đền Hùng (núi Nghĩa Lĩnh, Phú Thọ) với lễ rước kiệu của các xã vùng ven, dâng bánh chưng – bánh giầy và hội thi gói bánh truyền thống.",
      TRUNG: "Các đền thờ Quốc Tổ tại Huế, Đà Nẵng, Nha Trang tổ chức lễ dâng hương trang nghiêm tưởng niệm 18 đời Vua Hùng.",
      NAM: "Đền tưởng niệm các Vua Hùng tại Công viên Lịch sử – Văn hóa Dân tộc (TP.HCM) và Đền thờ Vua Hùng Cần Thơ thu hút đông đảo bà con phương Nam dâng hương, dâng bánh tét và trái cây đặc sản.",
    },
    narrative:
      "Sự tích bánh chưng hình vuông tượng trưng cho Đất và bánh giầy hình tròn tượng trưng cho Trời gắn liền với Hoàng tử Lang Liêu thời Vua Hùng thứ 6. Qua hàng ngàn năm, tín ngưỡng thờ cúng Hùng Vương trở thành sợi dây tâm linh gắn kết cộng đồng người Việt khắp trong nước và hải ngoại.",
    modernView:
      "Khi hành hương về Đền Hùng hay các đền thờ Quốc Tổ, hãy ăn mặc trang nghiêm kín đáo, dâng lễ bằng tấm lòng thành kính, không chen lấn xô đẩy và giữ gìn vệ sinh chung.",
    faqs: [
      {
        q: "Ở nhà có thể thắp hương tưởng niệm ngày Giỗ Tổ 10/3 không?",
        a: "Rất tốt! Gia đình có thể bày đĩa bánh chưng/bánh giầy hoặc mâm ngũ quả thắp hương tưởng niệm Quốc Tổ và Gia Tiên ngay tại nhà.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt & Lịch Lễ Hội Trong Năm",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-dinh-den-mieu-phu",
  },
  {
    id: "pt-tho-mau-tu-phu",
    slug: "tin-nguong-tho-mau-tam-phu-tu-phu",
    topic: "Lễ Hội & Tín Ngưỡng Vùng Miền",
    title: "Tín Ngưỡng Thờ Mẫu Tứ Phủ & Đạo Mẫu Việt Nam Trong Đời Sống Tâm Linh",
    tags: ["tín ngưỡng", "thờ mẫu", "tứ phủ", "đền phủ"],
    has3RegionCompare: true,
    summary:
      "Thực hành Tín ngưỡng thờ Mẫu Tam Phủ của người Việt (được UNESCO vinh danh năm 2016) tôn vinh người Mẹ bảo hộ thiên nhiên (Trời – Rừng – Nước – Đất) và đề cao lòng yêu nước, nhân ái.",
    regions: {
      BAC: "Phát triển rực rỡ với hệ thống Phủ Dầy (Nam Định), Phủ Tây Hồ (Hà Nội), Đền Mẫu Âu Cơ (Phú Thọ) cùng nghệ thuật Hát Văn – Hầu Đồng uy nghi.",
      TRUNG: "Giao thoa độc đáo với tín ngưỡng thờ Thiên Y A Na Thánh Mẫu tại Điện Hòn Chén (Huế) và Tháp Bà Ponagar (Nha Trang).",
      NAM: "Gắn liền với tín ngưỡng thờ Bà Chúa Xứ Núi Sam (An Giang), Bà Đen (Tây Ninh) và Bà Thiên Hậu, thu hút hàng triệu khách hành hương cầu bình an mỗi năm.",
    },
    narrative:
      "Khác với nhiều tôn giáo hướng về thế giới bên kia, Đạo Mẫu Việt Nam hướng thẳng tới cuộc sống hiện tại của con người với ước nguyện dung dị: Sức khỏe – Bình an – Tài lộc – Hạnh phúc, đồng thời tôn vinh các vị anh hùng dân tộc có công với đất nước.",
    modernView:
      "Đi lễ Đền Phủ nên giữ tâm trong sáng, sắm lễ vừa phải văn minh, tránh mê tín cực đoan hay phô trương đốt nhiều vàng mã.",
    faqs: [
      {
        q: "Đi lễ Đền, Phủ có được đặt lễ mặn ở Cung Cấm không?",
        a: "Không! Lễ mặn chỉ đặt ở Ban Công Đồng hoặc ban Ngũ Vị Tôn Ông; tại Ban Phật và Cung Cấm chỉ đặt lễ chay (hoa tươi, quả ngọt, bánh oản).",
      },
    ],
    ctaLabel: "→ Mở Bài Văn Khấn Đền, Phủ & Tứ Phủ",
    ctaHref: "/xem-ngay",
    soTemplateId: "le-dinh-den-mieu-phu",
  },

  // ===== 7. KIÊNG KỴ & GIẢI MÃ =====
  {
    id: "pt-mua-muoi-dau-nam",
    slug: "dau-nam-mua-muoi-cuoi-nam-mua-voi",
    topic: "Kiêng Kỵ & Giải Mã",
    title: "«Đầu Năm Mua Muối, Cuối Năm Mua Vôi» – Giải Mã Ý Nghĩa Văn Hóa Sâu Xa",
    tags: ["Mua muối đầu năm", "kiêng kỵ", "đầu năm"],
    has3RegionCompare: true,
    summary:
      "Sáng mùng 1 Tết, người Việt xưa thường mua một túi muối nhỏ đựng trong bao giấy đỏ mang về nhà, gửi gắm ước mong tình cảm gia đình đậm đà mặn nồng và xua tan tà khí.",
    regions: {
      BAC: "Sáng mùng 1 Tết tại các đình chùa, chợ quê Bắc Bộ thường có người bán túi muối nhỏ kèm bao diêm (tượng trưng cho lửa ấm – ánh sáng), mua không mặc cả để lấy lộc cả năm.",
      TRUNG: "Người miền Trung mua muối đầu năm đặt trong hũ sành nơi gian bếp với niềm tin giữ lửa gia đình êm ấm, con cháu thuận hòa, làm ăn dư dả.",
      NAM: "Tại các chùa Nam Bộ đêm Giao Thừa và sáng mùng 1, Phật tử thường thỉnh túi muối gạo lộc cầu «mặn mà tình nghĩa, no ấm quanh năm».",
    },
    narrative:
      "Vế thứ hai «Cuối năm mua vôi» xuất phát từ tập quán quét lại tường nhà bằng vôi trắng mỗi dịp giáp Tết để làm mới không gian, tẩy trừ ẩm mốc và xóa đi những điều không may của năm cũ. Người xưa kiêng mua vôi đầu năm vì sợ chữ «bạc» (bạc như vôi).",
    modernView:
      "Đầu năm mua một túi muối sạch nhỏ về dùng nấu ăn cho cả gia đình vừa thiết thực, tiết kiệm, vừa gìn giữ được nét văn hóa dân gian ấm áp.",
    faqs: [
      {
        q: "Muối mua đầu năm nên để ở đâu trong nhà?",
        a: "Đặt gọn gàng trong hũ sạch nơi gian bếp hoặc một bát nhỏ đặt gần bàn thờ Thần Tài, sau đó dùng nấu nướng hằng ngày bình thường.",
      },
    ],
    ctaLabel: "→ Xem Ngày Tốt Đầu Năm Mới",
    ctaHref: "/xem-ngay",
    soTemplateId: "giao-thua-trong-nha-mung-1",
  },
  {
    id: "pt-kieng-quet-nha-mung-1",
    slug: "giai-ma-tuc-kieng-quet-nha-mung-1-tet",
    topic: "Kiêng Kỵ & Giải Mã",
    title: "Giải Mã Tục Kiêng Quét Nhà, Đổ Rác Ngày Mùng 1 Tết Của Người Việt",
    tags: ["kiêng kỵ", "mùng 1 tết", "tết nguyên đán"],
    has3RegionCompare: true,
    summary:
      "Dân gian Việt Nam có tục dọn dẹp nhà cửa thật sạch trước Giao Thừa và kiêng quét nhà hất rác ra cửa trong ngày Mùng 1 Tết vì sợ «quét đi tài lộc» đầu năm.",
    regions: {
      BAC: "Miền Bắc thường cất chổi gọn gàng từ tối 30 Tết; trong ngày mùng 1 nếu cần quét vụn vỏ hạt dưa thì chỉ vun gọn vào một góc nhà chứ không hất ra ngoài sân.",
      TRUNG: "Miền Trung giữ kỹ nếp quét dọn tinh tươm trước chiều 30 Tết để mùng 1 cả nhà hoàn toàn thảnh thơi đón xuân.",
      NAM: "Miền Nam cũng kiêng quét rác ra ngoài cửa trong 3 ngày Tết (nếu có quét thì quét từ ngoài cửa quét ngược vào trong nhà tượng trưng «kéo lộc vào nhà»).",
    },
    narrative:
      "Tục kiêng này xuất phát từ điển tích cổ về người lái buôn Âu Minh và nàng hầu Như Nguyện ẩn mình trong đống rác góc nhà mang lại giàu sang; đồng thời về mặt đời sống, đây là cách người xưa nhắc nhau hoàn tất mọi việc dọn dẹp trước Tết để ngày đầu năm được nghỉ ngơi trọn vẹn.",
    modernView:
      "Nếu nhà có trẻ nhỏ làm rơi đồ ăn cần dọn cho sạch sẽ vệ sinh, gia đình cứ lau dọn bình thường vào thùng rác có nắp đậy trong nhà — giữ nhà sạch thoáng chính là đón vượng khí tốt nhất.",
    faqs: [
      {
        q: "Ngày mùng mấy Tết thì được quét nhà đổ rác bình thường?",
        a: "Thường từ ngày Mùng 2 hoặc sau lễ Hóa Vàng Mùng 3 Tết, sinh hoạt dọn dẹp trở lại hoàn toàn bình thường.",
      },
    ],
    ctaLabel: "→ Xem Tờ Lịch & Việc Nên Làm – Kiêng Kỵ Hôm Nay",
    ctaHref: "/",
    soTemplateId: "giao-thua-trong-nha-mung-1",
  },

  // ===== 8. XƯNG HÔ & GIA PHONG =====
  {
    id: "pt-anh-hai-mien-nam",
    slug: "vi-sao-mien-nam-goi-con-dau-la-anh-hai-chi-hai",
    topic: "Xưng Hô & Gia Phong",
    title: "Vì Sao Miền Nam Gọi Con Đầu Lòng Là «Anh Hai / Chị Hai» Chứ Không Phải «Anh Cả»?",
    tags: ["Anh Hai miền Nam", "xưng hô", "gia phong"],
    has3RegionCompare: true,
    summary:
      "Một trong những nét văn hóa thú vị nhất trong cách xưng hô ba miền là thứ bậc anh chị em: Miền Bắc gọi con đầu là Cả (Anh Cả, Chị Cả), trong khi Miền Nam gọi con đầu lòng là Anh Hai / Chị Hai.",
    regions: {
      BAC: "Gọi con đầu lòng là Anh Cả / Chị Cả (hoặc Bác Cả trong họ), con kế tiếp là Thứ Hai, Thứ Ba... Phân biệt rất rạch ròi vai vế nội – ngoại (Bác, Chú, Cô bên nội; Cậu, Dì bên ngoại).",
      TRUNG: "Vùng Bắc Trung Bộ gọi giống Miền Bắc (Anh Cả, Chị Cả); từ Quảng Nam – Bình Định trở vào bắt đầu giao thoa gọi Anh Hai, Chị Hai.",
      NAM: "Gọi con đầu lòng là Anh Hai / Chị Hai, con kế tiếp là Ba, Tư, Năm... cho đến Út. Không gọi «Cả» trong thứ bậc con cái gia đình.",
    },
    narrative:
      "Theo các nhà nghiên cứu văn hóa Nam Bộ, có hai lý giải sâu sắc nhất:\n1. Lịch sử mở cõi phương Nam (thế kỷ XVII–XVIII): Những lưu dân rời quê hương đi khai hoang lập ấp thường là con thứ (người con cả ở lại quê giữ từ đường thờ cúng tổ tiên), nên con cháu họ tiếp nối nếp gọi «Hai» để nhớ về người anh cả nơi cố hương.\n2. Tâm lý kính nhường & khiêm tốn: Chữ «Cả» (Thứ Nhất) dành để tôn kính bậc tiền nhân, hoặc tránh trùng danh xưng quan lớn xưa (Hương Cả), lâu dần trở thành nét văn hóa nghĩa tình đặc trưng của người Nam Bộ.",
    modernView:
      "Hiểu sự khác biệt xưng hô 3 miền giúp con cháu khi đi làm ăn xa hay kết hôn khác vùng miền dễ dàng hòa nhập, cư xử tinh tế và thêm yêu sự giàu đẹp của tiếng Việt.",
    faqs: [
      {
        q: "Miền Nam gọi em trai của cha và anh trai của cha thế nào?",
        a: "Anh trai của cha gọi là Bác, em trai của cha gọi là Chú (tương tự Miền Bắc); còn bên ngoại, cả anh lẫn em trai của mẹ đều gọi là Cậu.",
      },
    ],
    ctaLabel: "→ Mở Bảng Tra Cứu Xưng Hô Họ Hàng 3 Miền",
    ctaHref: "/tien-ich",
  },
  {
    id: "pt-gia-phong-mam-com",
    slug: "nep-nha-gia-phong-tren-mam-com-viet",
    topic: "Xưng Hô & Gia Phong",
    title: "Nếp Nhà & Phép Tắc Ứng Xử Trên Mâm Cơm Gia Đình Việt («Ăn Trông Nồi, Ngồi Trông Hướng»)",
    tags: ["gia phong", "xưng hô", "mâm cơm"],
    has3RegionCompare: true,
    summary:
      "Mâm cơm gia đình là trường học đầu tiên dạy con cháu lễ nghĩa: biết mời ông bà cha mẹ trước khi cầm đũa, biết gắp thức ăn nhường người lớn tuổi và giữ không khí đầm ấm.",
    regions: {
      BAC: "Rất coi trọng lời «Cháu mời ông bà, con mời bố mẹ ăn cơm» đầy đủ thứ bậc từ cao xuống thấp trước khi cầm đũa; người lớn tuổi cầm đũa trước rồi con cháu mới ăn.",
      TRUNG: "Đề cao sự nền nếp, tiết kiệm, không để thừa cơm rơi vãi («Hạt gạo là hạt ngọc trời»).",
      NAM: "Không khí mâm cơm rộng mở thân tình, hay gắp thức ăn mời khách quý và gọi nhau sum vầy đầm ấm.",
    },
    narrative:
      "Câu tục ngữ «Ăn trông nồi, ngồi trông hướng» dạy sự tinh tế trong sinh hoạt chung: khi ăn biết để ý phần cơm canh cho người ăn sau, không cắm thẳng đôi đũa vào bát cơm (giống bát cơm cúng), không khua chén đũa tạo tiếng ồn.",
    modernView:
      "Giữa nhịp sống bận rộn, duy trì ít nhất một bữa cơm tối cả nhà không cầm điện thoại, trò chuyện lắng nghe nhau chính là cách giữ gìn gia phong quý giá nhất.",
    faqs: [
      {
        q: "Vì sao người Việt kiêng cắm thẳng đũa vào bát cơm?",
        a: "Vì hình ảnh cắm thẳng đũa giống nén hương cắm trên bát cơm bông trong tang lễ, mang cảm giác không may mắn và thiếu lịch sự trên bàn ăn.",
      },
    ],
    ctaLabel: "→ Mở Bảng Tra Cứu Xưng Hô Họ Hàng 3 Miền",
    ctaHref: "/tien-ich?tab=xung-ho",
  },

  // ===== 9. CỔ LỄ & TANG CHẾ XƯA =====
  {
    id: "pt-tho-mai-tuan-that",
    slug: "cac-moc-tuan-that-49-ngay-100-ngay-theo-tho-mai-gia-le",
    topic: "Cổ Lễ & Tang Chế Xưa",
    title: "Các Mốc Tuần Thất (49 Ngày), 100 Ngày, Tiểu Tường & Đại Tường Theo «Thọ Mai Gia Lễ»",
    tags: ["tang lễ", "49 ngày", "thọ mai gia lễ", "cổ lễ"],
    has3RegionCompare: true,
    summary:
      "Theo sách «Thọ Mai Gia Lễ» và phong tục cổ truyền, sau khi người thân qua đời, gia đình tổ chức các mốc lễ tưởng niệm nhằm bày tỏ lòng hiếu đạo và cầu nguyện cho hương linh sớm siêu thoát.",
    regions: {
      BAC: "Cúng đủ 7 tuần thất (mỗi 7 ngày 1 lần, trọng tâm là Chung Thất 49 ngày), lễ Tốt Khốc (100 ngày), Tiểu Tường (Giỗ Đầu – 1 năm), Đại Tường (Giỗ Hết – 2 năm) và lễ Đàm Tế (27 tháng, chính thức xả tang).",
      TRUNG: "Rất coi trọng lễ cúng cơm hằng ngày trong 49 ngày và lễ cầu siêu tại chùa; đến lễ Tiểu Tường và Đại Tường con cháu nội ngoại tề tựu đầy đủ.",
      NAM: "Tổ chức cúng thất mỗi tuần trang nghiêm, lễ Chung Thất (49 ngày) và lễ 100 ngày thường mời chư Tăng tụng kinh cầu siêu, phóng sinh làm phước hồi hướng.",
    },
    narrative:
      "Theo quan niệm Phật giáo kết hợp Nho giáo trong *Thọ Mai Gia Lễ*, 49 ngày (7 tuần thất) là giai đoạn thân trung ấm quan trọng nhất của hương linh. Việc con cháu ăn chay, tụng kinh, phóng sinh và làm việc thiện hồi hướng công đức trong 49 ngày mang lại phước báu rất lớn cho người đã khuất.",
    modernView:
      "Các gia đình hiện nay nên tổ chức tang lễ văn minh, hạn chế đốt nhiều vàng mã gây ô nhiễm, thay vào đó dành kinh phí làm từ thiện, phóng sinh hoặc cúng dường hồi hướng công đức cho hương linh.",
    faqs: [
      {
        q: "Trong thời gian 49 ngày có nên cúng cơm mặn hay cơm chay?",
        a: "Theo Phật giáo và xu hướng văn minh hiện nay, cúng cơm chay thanh tịnh trong 49 ngày là tốt nhất để tránh tạo nghiệp sát sinh, tăng phước lành cho người quá cố.",
      },
    ],
    ctaLabel: "→ Mở Công Cụ Tính Tuần Thất & Cung Thọ Mai Gia Lễ",
    ctaHref: "/van-khan",
    soTemplateId: "tuan-that-49-100-ngay",
  },
  {
    id: "pt-phep-lay-vai-tho-mai",
    slug: "phep-lay-vai-2-lay-3-lay-4-lay-chuan-tho-mai",
    topic: "Cổ Lễ & Tang Chế Xưa",
    title: "Phép Lạy 2 Lạy – 3 Lạy – 4 Lạy Chuẩn «Thọ Mai Gia Lễ» & Ý Nghĩa Âm Dương",
    tags: ["thọ mai gia lễ", "cổ lễ", "lạy vái"],
    has3RegionCompare: true,
    summary:
      "Hiểu rõ khi nào lạy 2 lạy, 3 lạy hay 4 lạy giúp thế hệ trẻ hành lễ đúng chuẩn cổ truyền trong mọi dịp từ lễ chùa, cúng giỗ, cưới hỏi cho đến tang lễ.",
    regions: {
      BAC: "Giữ chuẩn mực 3 lạy trước Tam Bảo (Phật – Pháp – Tăng), 4 lạy 3 vái trước Thần Linh & Gia Tiên đã khuất, và 2 lạy khi mừng thọ ông bà còn sống hoặc lễ linh cữu chưa hạ huyệt.",
      TRUNG: "Tương đồng phép lạy cổ truyền, đặc biệt trong lễ tế Từ Đường dòng họ xứ Huế nghi thức hành lễ 4 lạy rất trang nghiêm chuẩn mực.",
      NAM: "Giữ đúng phép 3 lạy cửa Phật, 4 lạy Gia Tiên và 2 lạy người sống; nhiều gia đình tại chùa chắp tay xá 3 xá trang trọng.",
    },
    narrative:
      "Ý nghĩa triết lý phía sau các con số:\n• 2 Lạy (Lưỡng Nghi Âm – Dương): Dành cho người sống (Mừng thọ, Cưới hỏi bái cha mẹ) và người mới mất chưa chôn cất (coi như còn hiện diện giữa dương gian).\n• 3 Lạy (Tam Bảo / Tam Tài): Dành riêng cho Phật – Pháp – Tăng.\n• 4 Lạy (Tứ Tượng / Bốn phương Trời Đất): Dành cho Thần Linh, Thổ Công và Tổ Tiên đã khuất.",
    modernView:
      "Nắm vững 3 quy tắc ngắn gọn này giúp bạn luôn tự tin, đĩnh đạc trong mọi lễ nghi gia đình và dòng họ.",
    faqs: [
      {
        q: "Khi chắp tay hành lễ, tay nào đặt ngoài?",
        a: "Theo quy tắc «Nam Tả – Nữ Hữu»: Nam đặt bàn tay trái bọc ngoài bàn tay phải; Nữ đặt bàn tay phải bọc ngoài bàn tay trái (riêng lễ Phật thì chắp 2 lòng bàn tay khép kín hình búp sen).",
      },
    ],
    ctaLabel: "→ Xem Cẩm Nang Thọ Mai Gia Lễ Chi Tiết",
    ctaHref: "/van-khan",
  },
];
