import { buildKho88Item, type Kho88Prayer } from "./kho88Part1";

const SPECS_PART_2 = [
  // =========================================================================
  // CHỦ ĐỀ 7: VĂN KHẤN TRONG TANG LỄ (8 bài)
  // =========================================================================
  {
    id: "k88-55",
    title: "Văn khấn Lễ Khâm Liệm, Nhập Quan & Thành Phục (Phát Tang)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Nghi lễ trang nghiêm mở đầu tang sự khi đặt thi hài người thân vào áo quan và con cháu chính thức đội khăn tang (Lễ Thành Phục) tỏ lòng thương tiếc, hiếu kính.",
    offerings: "Bát cơm bông (1 quả trứng luộc cắm đôi đũa bông), hoa cúc trắng, 3 chén nước sạch, 2 cây nến, hương trầm, trầu cau.",
    couplets: "Sinh ký tử quy theo lẽ đạo — Hiếu tâm tưởng niệm khắc ghi ân",
    regionNote: "Theo Thọ Mai Gia Lễ, khi linh cữu còn quàn tại nhà coi như người sống nên lễ 2 lạy.",
    deities: [
      "Con kính lạy Đức Tiếp Dẫn Đạo Sư A Di Đà Phật, Đức Địa Tạng Vương Bồ Tát.",
      "Con kính lạy Bản gia Thổ Công, Táo Phủ Thần Quân cùng Tổ tiên nội ngoại.",
    ],
    body: "Hôm nay gia đình tang quyến chúng con gặp cảnh đại tang, người thân yêu vừa tạ thế. Tuân theo cổ lễ, chúng con thành tâm thiết lập linh sàng, làm lễ Khâm Liệm – Nhập Quan và Thành Phục (Phát Tang) tại {{address}}.",
    wishes:
      "Cúi xin Chư Phật từ bi tiếp dẫn hương linh người quá cố sớm về cõi an lành, và xin chư vị Thổ Công, Gia Tiên che chở cho việc tang lễ những ngày tới diễn ra trang nghiêm, chu toàn.",
  },
  {
    id: "k88-56",
    title: "Văn khấn Lễ Di Quan, Động Quan & Hạ Huyệt (An Táng)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Khấn cáo Thổ Công và Thần Linh nghĩa trang trước giờ di quan đưa linh cữu người quá cố ra nơi an nghỉ cuối cùng (an táng hoặc hỏa táng).",
    offerings: "Hương đèn, hoa cúc trắng, trầu cau, rượu trắng, đĩa xôi gà hoặc lễ chay đặt tại bàn lễ Thần Linh trước khi hạ huyệt.",
    couplets: "An nghỉ ngàn thu miền tịnh thổ — Lưu truyền phúc ấm hậu nhân tâm",
    regionNote: "Nên chọn giờ Hoàng Đạo hợp tuổi tránh giờ xung với tuổi người mất.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Bản cảnh Thành Hoàng, Thổ Địa Long Mạch, Tiền Chu Tước, Hậu Huyền Vũ, Tả Thanh Long, Hữu Bạch Hổ cai quản khu đất nghĩa trang này.",
      "Con kính lạy Hương linh người quá cố.",
    ],
    body: "Hôm nay chọn được giờ lành, tang quyến chúng con làm lễ Di Quan và An Táng đưa linh cữu người thân về an nghỉ ngàn thu tại phần đất này.",
    wishes:
      "Cúi xin chư vị Tôn thần bản xứ cho phép mở huyệt an táng, che chở cho linh hồn người quá cố được yên giấc ngàn thu, mồ yên mả đẹp, âm siêu dương thái.",
  },
  {
    id: "k88-57",
    title: "Văn khấn Lễ Mở Cửa Mả (Lễ Tam Nhật – 3 Ngày Sau An Táng)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Sau khi an táng 3 ngày, gia đình mang lễ ra thăm phần mộ mới đắp (Lễ Mở Cửa Mả / Tam Nhật) để kiểm tra phần mộ và mời hương linh an tâm yên nghỉ.",
    offerings: "1 con gà trống luộc, đĩa xôi, 3 chén rượu, 3 chén nước, hoa cúc trắng/vàng, trầu cau, trái cây, tiền vàng.",
    couplets: "Tam nhật viếng phần tư cựu đức — Nghìn thu yên giấc chốn thanh bình",
    regionNote: "Gia đình đi thăm mộ vào buổi sáng sớm, giữ thái độ trang nghiêm ấm áp.",
    deities: [
      "Con kính lạy ngài Bản cảnh Thành Hoàng, Thổ Địa Long Mạch cai quản khu nghĩa trang này.",
      "Con kính lạy Hương linh người thân mới an nghỉ tại phần mộ này.",
    ],
    body: "Hôm nay đúng ngày Tam Nhật (3 ngày sau lễ an táng), tang quyến chúng con thành tâm sắm sửa hương hoa lễ vật đến trước phần mộ làm lễ Mở Cửa Mả thăm viếng.",
    wishes:
      "Cúi xin Thần Linh bản xứ phù hộ cho phần mộ luôn yên ổn bền vững, mong hương linh người thân sớm siêu thoát nhẹ nhàng, yên giấc ngàn thu.",
  },
  {
    id: "k88-58",
    title: "Văn khấn Lễ Cúng Tuần Thất (Tuần 1 đến Tuần 6 – Mỗi 7 Ngày)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Trong 49 ngày đầu sau khi mất, cứ mỗi 7 ngày gia đình làm một lễ cúng thất (Nhất thất, Nhị thất... đến Lục thất) kèm tụng kinh niệm Phật hồi hướng công đức giúp hương linh nhẹ nhàng siêu thoát.",
    offerings: "Mâm cơm chay thanh tịnh (khuyên dùng theo Phật giáo để tăng phước báu cho hương linh), hoa tươi, trái cây, nước lọc, hương thơm.",
    couplets: "Thất thất tụng kinh hồi hướng đức — Hương linh siêu thoát đáo Tây Phương",
    regionNote: "Nên hạn chế sát sinh trong 49 ngày, ưu tiên lễ chay và phóng sinh làm việc thiện.",
    deities: [
      "Con kính lạy Đức A Di Đà Phật, Đức Địa Tạng Vương Bồ Tát, Đức Quán Thế Âm Bồ Tát.",
      "Con kính lạy Bản gia Thổ Công, Gia Tiên nội ngoại và Hương linh người thân quá cố.",
    ],
    body: "Hôm nay đúng kỳ Tuần Thất của người thân quá cố. Tang quyến chúng con thành tâm sắm sửa lễ chay thanh đạm, hương hoa trà quả dâng lên trước linh sàng và chí thành niệm Phật hồi hướng công đức.",
    wishes:
      "Nguyện đem công đức lành này hồi hướng cho hương linh người quá cố sớm tiêu trừ nghiệp chướng, tâm không còn vướng bận trần duyên, nương nhờ Phật lực vãng sinh miền Cực Lạc.",
  },
  {
    id: "k88-59",
    title: "Văn khấn Lễ Chung Thất (49 Ngày – Đưa Bát Hương Lên Bàn Thờ)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Ngày thứ 49 (Thất Thất / Chung Thất) là mốc quan trọng kết thúc 7 tuần cúng cơm hằng ngày, gia đình làm lễ đưa ảnh thờ và bát hương người quá cố lên bàn thờ Gia Tiên (lễ Thăng Linh).",
    offerings: "Mâm lễ chay dâng Phật, mâm cơm cúng Gia Tiên & hương linh, hoa tươi, ngũ quả, trà rượu, quần áo giấy.",
    couplets: "Chung thất viên thành siêu tịnh cảnh — Linh đài an vị ấm gia hương",
    regionNote: "Khấn xin phép Thổ Công và Tổ tiên cho phép hương linh người mới mất được quy tụ về bàn thờ chung.",
    deities: [
      "Con kính lạy mười phương Chư Phật, Đức A Di Đà Phật tiếp dẫn đạo sư.",
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Cao Tằng Tổ Khảo, Tổ Tỷ nội ngoại.",
      "Con kính lạy Hương linh người thân quá cố.",
    ],
    body: "Hôm nay đúng ngày Chung Thất (49 ngày) của người thân quá cố. Tang quyến chúng con thành tâm sắm sửa hương hoa lễ vật, mâm cơm thanh đạm dâng cúng và xin phép rước linh vị người quá cố lên bàn thờ Gia Tiên cùng Tổ Tiên phối hưởng.",
    wishes:
      "Cúi xin Chư Phật gia hộ cho hương linh vãng sinh cảnh giới an lành; xin Tiên Tổ nội ngoại dang tay tiếp nhận, phù hộ cho con cháu nén đau thương giữ trọn hiếu đạo bình an.",
  },
  {
    id: "k88-60",
    title: "Văn khấn Lễ Tốt Khốc (100 Ngày – Thôi Khóc)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Đúng 100 ngày kể từ ngày mất, gia đình tổ chức Lễ Tốt Khốc (thôi khóc) để tưởng niệm, cầu siêu và cầu mong người sống ổn định lại cuộc sống, tinh thần.",
    offerings: "Hoa tươi, ngũ quả, mâm cơm chay hoặc mặn thanh đạm, trà nước, hương thơm.",
    couplets: "Bách nhật tưởng niệm ân sinh dưỡng — Bình tâm hành thiện báo thâm tình",
    regionNote: "Có thể kết hợp gửi lễ cầu siêu tại chùa trong ngày 100 ngày.",
    deities: [
      "Con kính lạy mười phương Chư Phật, Bản gia Thổ Công và Tổ tiên nội ngoại.",
      "Con kính lạy Hương linh người thân quá cố.",
    ],
    body: "Thấm thoát đã tròn 100 ngày từ khi người thân chúng con quy tiên. Hôm nay là Lễ Tốt Khốc, con cháu thành tâm sắm lễ hương hoa cơm canh dâng lên trước linh án tưởng nhớ công ơn người đã khuất.",
    wishes:
      "Cúi xin hương linh chứng giám lòng hiếu thảo của con cháu, an nghỉ miền tịnh lạc, phù hộ độ trì cho gia đình mạnh khỏe bình an, trên thuận dưới hòa.",
  },
  {
    id: "k88-61",
    title: "Văn khấn Lễ Tiểu Tường (Giỗ Đầu – 1 Năm) & Đại Tường (Giỗ Hết – 2 Năm)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Tiểu Tường là lễ Giỗ Đầu (tròn 1 năm Âm lịch), Đại Tường là lễ Giỗ Hết (tròn 2 năm Âm lịch) — sau Đại Tường 3 tháng (27 tháng) là lễ Đàm Tế xả tang hoàn toàn theo Thọ Mai Gia Lễ.",
    offerings: "Mâm cỗ cúng gia tiên trang trọng, hoa tươi, ngũ quả, trầu cau, rượu trà, đồ mã theo phong tục địa phương.",
    couplets: "Nhất niên Tiểu Tường ghi hiếu đạo — Lưỡng niên Đại Tường trọn tang nghi",
    regionNote: "Thực hiện lễ Tiên Thường (cáo giỗ) vào chiều hôm trước rồi làm lễ chính vào sáng hôm sau.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Thổ Công, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, liệt vị Gia Tiên nội ngoại và Hương linh người quá cố.",
    ],
    body: "Hôm nay đúng ngày Tiểu Tường (Giỗ Đầu) / Đại Tường (Giỗ Hết) của người thân quá cố. Nhớ công ơn trời biển khó phai, tang quyến chúng con cùng nội ngoại họ hàng thành tâm sắm lễ hương hoa cơm canh dâng lên trước án.",
    wishes:
      "Kính mời hương linh người quá cố cùng chư vị Tiên Tổ đồng lai phối hưởng, chứng giám tấm lòng hiếu kính của con cháu, phù hộ độ trì cho toàn gia bình an mạnh khỏe, gia đạo hưng thịnh.",
  },
  {
    id: "k88-62",
    title: "Văn khấn Lễ Cải Táng / Sang Cát (Bốc Mộ)",
    categorySlug: "trong-tang-le",
    categoryName: "Văn khấn trong tang lễ",
    meaning:
      "Nghi lễ trang trọng khi gia đình chọn được ngày giờ tốt để bốc mộ, rước hài cốt người thân sang tiểu sành/quách mới và an vị tại phần mộ khang trang hơn.",
    offerings: "2 mâm lễ riêng (1 mâm tạ Thổ Thần nơi mộ cũ, 1 mâm cáo yết Thổ Thần nơi mộ mới): gà luộc, xôi gấc, trầu cau, rượu trắng, ngũ quả, hoa cúc, tiền vàng.",
    couplets: "Cải táng cát nhật an linh cốt — Long mạch tụ phúc ấm tử tôn",
    regionNote: "Bắt buộc chọn ngày giờ Hoàng Đạo tránh xung tuổi người mất và trưởng nam; giữ gìn sự trang nghiêm tuyệt đối.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Bản cảnh Thành Hoàng, Thổ Địa Long Mạch tại nơi mộ cũ và nơi mộ mới.",
      "Con kính lạy Hương linh người thân quá cố.",
    ],
    body: "Nay đã mãn tang / hội đủ nhân duyên tốt đẹp, con cháu chọn được ngày lành giờ Hoàng Đạo thành tâm sửa biện lễ vật làm lễ Cải Táng (Sang Cát), rước linh cốt người thân về an vị tại phần mộ mới cao ráo khang trang.",
    wishes:
      "Cúi xin chư vị Thổ Thần chứng giám cho phép tiến hành thuận lợi, thời tiết êm dịu; kính xin hương linh hoan hỷ an nghỉ ngàn thu nơi đất mới, phù hộ độ trì cho con cháu đời đời bình an thịnh vượng.",
  },

  // =========================================================================
  // CHỦ ĐỀ 8: VĂN KHẤN KHI CÚNG GIỖ (6 bài)
  // =========================================================================
  {
    id: "k88-63",
    title: "Văn khấn Lễ Tiên Thường (Cáo Giỗ Trước 1 Ngày – Đủ 2 Phần Thần & Gia Tiên)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Lễ Tiên Thường tiến hành vào chiều hôm trước ngày giỗ chính để xin phép ngài Thổ Công cho vong linh người được giỗ cùng chư vị Tổ Tiên về dự bữa cơm giỗ cùng con cháu.",
    offerings: "Mâm cơm gia đình ấm cúng, hoa tươi, trầu cau, rượu trà, 3 nén hương.",
    couplets: "Tiên thường cáo lễ nghênh tiên tổ — Chính kỵ đoàn viên ấm hậu nhân",
    regionNote: "Khấn Thần Linh Thổ Công trước rồi mới khấn mời Gia Tiên.",
    content: `【PHẦN 1: KHẤN THẦN LINH, THỔ ĐỊA XIN PHÉP】
Nam mô A Di Đà Phật! (3 lần)
- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Đức Hoàng Thiên Hậu Thổ, Đông Trù Tư Mệnh Táo Phủ Thần Quân cùng chư vị Thần Linh Thổ Địa cai quản trong xứ này.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}} — Ngụ tại: {{address}}.
Nhân ngày mai là ngày Chính Kỵ của hương linh Gia Tiên, chúng con thành tâm dâng lễ kính cáo Bản gia Thổ Công, cúi xin các Ngài chứng giám và cho phép vong linh người được giỗ cùng Tiên Tổ về nhà thụ hưởng lễ vật. Phục duy cẩn cáo!

----------------------------------------

【PHẦN 2: KHẤN GIA TIÊN NGÀY TIÊN THƯỜNG】
Nam mô A Di Đà Phật! (3 lần)
- Con kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, các bậc Tiên Linh nội ngoại.

Hôm nay là ngày Tiên Thường (cáo giỗ trước 1 ngày), tín chủ con là {{ownerName}} cùng toàn thể gia quyến thành tâm bày biện hương hoa cơm canh dâng lên trước án.
Kính mời hương linh người được giỗ ngày mai cùng các cụ Tổ Tiên nội ngoại, Bà Cô Ông Mãnh giáng lâm thụ hưởng lễ vật và về sum họp chứng giám ngày giỗ cùng con cháu vào ngày mai.

Nam mô A Di Đà Phật! (3 lần) — Phục duy cẩn cáo!`,
  },
  {
    id: "k88-64",
    title: "Văn khấn Lễ Chính Kỵ (Ngày Giỗ Thường Niên Chuẩn Cổ Truyền)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Bài văn khấn chính thức vào ngày húy nhật (ngày mất Âm lịch hằng năm) của ông bà, cha mẹ, tổ tiên, bày tỏ đạo lý «Uống nước nhớ nguồn».",
    offerings: "Mâm cỗ mặn đầy đặn theo khẩu vị quê hương (gà luộc, xôi, giò, nem, canh măng / thịt kho hột vịt, canh khổ qua), hoa tươi, ngũ quả, trầu cau, trà rượu, vàng mã.",
    couplets: "Chính kỵ tưởng ân công dưỡng dục — Hiếu tâm cảm cách phúc trường tồn",
    regionNote: "Cúng vào buổi sáng hoặc trưa ngày giỗ chính trước khi con cháu nội ngoại thụ lộc.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Bản xứ Thổ Địa, Bản gia Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Tổ Khảo, Tổ Tỷ cùng Hương linh người được giỗ hôm nay.",
    ],
    body: "Hôm nay là ngày Chính Kỵ (ngày húy nhật) của hương linh Gia Tiên. Năm qua tháng lại, vừa đến ngày giỗ, nhớ công ơn sinh thành dưỡng dục sâu dày như trời biển, con cháu nội ngoại tề tựu đông đủ tại {{address}}, thành tâm sắm sửa hương hoa lễ vật, mâm cơm thanh đạm dâng lên trước linh án.",
    wishes:
      "Kính mời Hương linh người được giỗ cùng chư vị Tiên Tổ nội ngoại, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội đồng lai phối hưởng, chứng giám tấm lòng hiếu kính của con cháu, phù hộ độ trì cho toàn gia mạnh khỏe bình an, con cháu thảo hiền thành đạt.",
  },
  {
    id: "k88-65",
    title: "Văn khấn Lễ Giỗ Tổ Dòng Họ Tại Nhà Thờ Họ (Từ Đường)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Dùng trong ngày Giỗ Tổ hằng năm của đại gia tộc tại Từ Đường (Nhà Thờ Họ), quy tụ con cháu các chi phái về dâng hương tưởng niệm Thủy Tổ khai sinh dòng họ.",
    offerings: "Lễ tam sinh hoặc gà trống luộc, xôi gấc, bánh chưng, ngũ quả lớn, trầu cau, rượu trắng, trà sen, hoa tươi.",
    couplets: "Tiên tổ khai cơ truyền vạn đại — Hậu nhân kế đức thịnh thiên thu",
    regionNote: "Trưởng tộc hoặc người cao niên đức độ đại diện đọc văn khấn trước đông đủ con cháu.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Thổ Địa Long Mạch Từ Đường.",
      "Con kính lạy Đức Thủy Tổ Khảo, Thủy Tổ Tỷ cùng liệt vị Tiên Tổ các đời của dòng họ.",
    ],
    body: "Hôm nay là ngày Giỗ Tổ dòng họ. Con cháu các chi phái nội ngoại đồng tâm quy tụ về trước Từ Đường linh thiêng, thành tâm sắm sửa lễ vật, hương hoa phẩm thực kính dâng tưởng niệm công đức khai cơ lập nghiệp của Đức Thủy Tổ và chư vị Tiên Tổ.",
    wishes:
      "Cúi xin Tiên Tổ hiển linh chứng giám, phù hộ độ trì cho toàn thể dòng họ đời đời đoàn kết yêu thương, con cháu học hành đỗ đạt, làm ăn hưng vượng, giữ vững gia phong truyền thống.",
  },
  {
    id: "k88-66",
    title: "Văn khấn Lễ Giỗ Hội (Cúng Chung Các Cụ Xa Xưa Không Rõ Ngày Mất)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Dành cho các gia đình muốn tổ chức một ngày Giỗ Hội chung trong năm (thường vào tiết Thanh Minh, Rằm tháng Bảy hoặc cuối năm) để tưởng niệm các bậc tiền nhân đời xa không còn lưu rõ ngày húy nhật.",
    offerings: "Mâm cơm tươm tất, hoa cúc vàng, ngũ quả, trầu cau, rượu trà, hương thơm.",
    couplets: "Bách thế tiên linh đồng phối hưởng — Nhất tâm hiếu kính ấm gia đường",
    regionNote: "Thể hiện lòng thành chu đáo, không để bậc tiền nhân nào bị lãng quên.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Tiên Linh nội ngoại các đời thất truyền ngày húy nhật.",
    ],
    body: "Hôm nay ngày lành tháng tốt, tín chủ con cùng toàn thể con cháu thành tâm làm lễ Giỗ Hội, bày biện hương hoa cơm canh kính mời tất cả các bậc Tiên Tổ đời xa, nội ngoại chư vị Hương linh cùng về thụ hưởng.",
    wishes:
      "Cúi xin các cụ chứng giám tấm lòng thành kính của hậu duệ, phù hộ cho gia đạo bình an, con cháu đời đời nhớ nguồn cội, hưng long thịnh vượng.",
  },
  {
    id: "k88-67",
    title: "Văn khấn Ngày Giỗ Cha / Mẹ (Hiển Khảo / Hiển Tỷ)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Bài văn khấn riêng dạt dào tình cảm hiếu đạo dành cho ngày giỗ Cha (Hiển Khảo) hoặc Mẹ (Hiển Tỷ) đã khuất.",
    offerings: "Mâm cơm gồm những món ăn bình sinh Cha/Mẹ yêu thích, hoa tươi, ngũ quả, trà thơm, rượu trắng, trầu cau.",
    couplets: "Công cha như núi Thái Sơn — Nghĩa mẹ như nước trong nguồn chảy ra",
    regionNote: "Giữ không khí ấm cúng, con cháu sum vầy ôn lại kỷ niệm tốt đẹp về bậc sinh thành.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại.",
      "Con kính lạy Hương linh Hiển Khảo (Cha) / Hiển Tỷ (Mẹ) kính yêu.",
    ],
    body: "Hôm nay lại đến ngày giỗ của Cha / Mẹ kính yêu. Nhớ công ơn sinh thành dưỡng dục, một đời tần tảo vì con cháu, nay chúng con quây quần bên bàn thờ thành tâm dâng mâm cơm hiếu lễ cùng những món bình sinh người yêu thích.",
    wishes:
      "Kính mời Cha / Mẹ cùng Ông Bà Tổ Tiên về thụ hưởng lễ bạc tâm thành, phù hộ cho anh chị em con cháu luôn yêu thương đùm bọc nhau, mạnh khỏe bình an, xứng đáng với công ơn sinh dưỡng.",
  },
  {
    id: "k88-68",
    title: "Văn khấn Ra Mộ Mời Hương Linh Về Dự Giỗ (Sáng Tiên Thường)",
    categorySlug: "khi-cung-gio",
    categoryName: "Văn khấn khi cúng giỗ",
    meaning:
      "Theo phong tục truyền thống, trước ngày giỗ chính (vào sáng Tiên Thường), con cháu mang hương hoa ra nghĩa trang thắp nhang dọn cỏ và mời hương linh người quá cố về nhà dự giỗ.",
    offerings: "Hương thơm, 1 bó hoa cúc tươi, đĩa trái cây nhỏ, trầu cau, nước sạch.",
    couplets: "Viếng mộ mời tiên về hưởng lễ — Hiếu tâm con cháu trọn ân tình",
    regionNote: "Thắp hương tại miếu Thần Linh nghĩa trang trước rồi ra phần mộ.",
    deities: [
      "Con kính lạy Thần Linh Thổ Địa cai quản khu nghĩa trang này.",
      "Con kính lạy Hương linh người thân an nghỉ tại phần mộ này.",
    ],
    body: "Ngày mai là chính ngày giỗ của người thân kính yêu. Hôm nay con cháu mang chút hương hoa ra thăm phần mộ, lau dọn sạch sẽ và kính cẩn thỉnh mời hương linh theo con cháu về nhà tại {{address}} để dự lễ Tiên Thường và Chính Kỵ.",
    wishes:
      "Cúi xin Thần Linh nghĩa trang mở đường dẫn lối, kính mời hương linh hoan hỷ về sum vầy cùng con cháu.",
  },

  // =========================================================================
  // CHỦ ĐỀ 9: VĂN KHẤN THẦN LINH TẠI GIA (7 bài)
  // =========================================================================
  {
    id: "k88-69",
    title: "Văn khấn Lễ An Vị Bát Hương Thần Linh & Gia Tiên Mới",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Dùng khi lập bàn thờ mới hoặc bốc mới bát hương (sau khi đã nạp cốt Thất Bảo và bốc tro rơm nếp sạch), kính thỉnh Thần Linh và Gia Tiên giáng lâm an vị.",
    offerings: "Gà luộc, xôi gấc, ngũ quả, hoa tươi, 3 chén rượu, 3 chén nước, trầu cau, tiền vàng.",
    couplets: "Hương án an vị tụ linh khí — Thần minh gia hộ bảo bình an",
    regionNote: "Sau khi an vị, nên thắp hương liên tục 7 hoặc 100 ngày đầu (mỗi ngày 1 nén) để tụ khí.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Bản xứ Thổ Địa, Đông Trù Tư Mệnh Táo Phủ Thần Quân, Ngũ Phương Ngũ Thổ Long Mạch.",
      "Con kính lạy Tổ tiên nội ngoại và Bà Cô Ông Mãnh.",
    ],
    body: "Hôm nay ngày lành giờ Hoàng Đạo, tín chủ con thành tâm lập bàn thờ và làm lễ An Vị bát hương mới tại địa chỉ {{address}}.",
    wishes:
      "Kính thỉnh chư vị Tôn thần và Gia Tiên hoan hỷ giáng lâm an vị tại bát hương mới, chứng giám lòng thành, phù hộ độ trì cho gia trạch vượng khí, toàn gia bình an thịnh vượng.",
  },
  {
    id: "k88-70",
    title: "Văn khấn Lễ Tạ Đất & Hoàn Công Cuối Năm",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Tạ ơn Thổ Địa, Long Mạch, Ngũ Phương Tôn thần đã che chở cho ngôi nhà bình yên sau khi xây dựng xong hoặc vào dịp tháng Chạp cuối năm.",
    offerings: "Gà trống luộc, xôi gấc, đĩa ngũ quả, hoa hồng đỏ, trầu cau, rượu trà, bộ đồ lễ Ngũ Phương.",
    couplets: "Tạ thổ hoàn công sinh vượng khí — An cư lạc nghiệp hưởng thái bình",
    regionNote: "Thường làm vào tháng Chạp hoặc ngay sau khi hoàn tất xây sửa nhà.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần, Địa Chúa Long Mạch Tôn thần, Táo Phủ Thần Quân.",
    ],
    body: "Hôm nay ngày lành tháng tốt, tín chủ con thành tâm sắm sửa lễ vật làm lễ Tạ Đất tại {{address}}, cảm tạ công đức chư vị Tôn thần đã che chở cho gia trạch bình yên suốt thời gian qua.",
    wishes:
      "Cúi xin các Ngài tiếp tục hộ trì cho long mạch hưng vượng, trong nhà ngoài ngõ yên lành, gia đạo thuận hòa, tài lộc dồi dào.",
  },
  {
    id: "k88-71",
    title: "Văn khấn Lễ Sửa Chữa, Cải Tạo & Phá Dỡ Nhà Cửa",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Xin phép Thổ Công và Gia Tiên trước khi khoan đục, sơn sửa, thay mái hoặc cải tạo nhà ở để công việc thi công suôn sẻ, tránh động thổ bất an.",
    offerings: "Hoa tươi, đĩa trái cây, trầu cau, 3 chén nước, 3 chén rượu, xôi gà hoặc lễ ngọt tùy quy mô sửa chữa.",
    couplets: "Tu tạo gia cư an thổ mạch — Thi công thuận lợi đắc bình an",
    regionNote: "Chọn ngày Hoàng Đạo tránh ngày Sát Chủ, Thọ Tử và tuổi xung gia chủ.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân, Long Mạch Tôn thần cùng Gia Tiên nội ngoại.",
    ],
    body: "Nay vì ngôi nhà tại {{address}} cần tu bổ, sửa chữa cho khang trang sạch đẹp hơn, tín chủ con chọn ngày lành tháng tốt kính cáo xin phép chư vị Tôn thần và Gia Tiên cho khởi công sửa chữa.",
    wishes:
      "Cúi xin các Ngài chứng giám, phù hộ cho việc thi công an toàn thuận lợi, thợ thuyền bình an, công việc sớm hoàn thành tốt đẹp.",
  },
  {
    id: "k88-72",
    title: "Văn khấn Lễ Chuyển Bàn Thờ / Di Dời Bát Hương",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Cáo yết xin phép Thần Linh và Gia Tiên khi cần chuyển vị trí bàn thờ sang phòng mới, tầng trên hoặc chuyển sang nhà mới.",
    offerings: "Mâm ngũ quả, hoa tươi, trầu cau, 3 chén rượu, 3 chén trà, xôi gà hoặc lễ chay, tiền vàng.",
    couplets: "Thiên di hương án an tân vị — Phúc ấm gia môn vĩnh cát tường",
    regionNote: "Đợi hương cháy hết 2/3 mới nhẹ nhàng bưng bát hương sang vị trí mới và thắp hương an vị lại.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân cùng Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Nay vì gia đình sắp xếp lại không gian thờ tự tại {{address}}, tín chủ con thành tâm dâng lễ xin phép chư vị Tôn thần và Gia Tiên cho di chuyển bàn thờ và bát hương sang vị trí mới trang nghiêm thanh tịnh hơn.",
    wishes:
      "Cúi xin các Ngài hoan hỷ chứng giám, phù hộ việc di dời thuận lợi suôn sẻ, tiếp tục che chở cho toàn gia bình an hưng thịnh.",
  },
  {
    id: "k88-73",
    title: "Văn khấn Lễ Trấn Trạch, Xông Nhà Tẩy Uế Đón Sinh Khí",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Dùng khi xông trầm hương, bồ kết tẩy uế nhà mới mua, nhà mới thuê hoặc dịp cuối năm để thanh lọc không gian, đón vượng khí.",
    offerings: "Lư xông trầm hương / nụ trầm sạch, 1 đĩa trái cây, 3 chén nước sạch, 3 nén hương.",
    couplets: "Trầm hương tẩy uế thanh gia trạch — Vượng khí lâm môn nạp phúc tài",
    regionNote: "Mở rộng cửa sổ, đi xông trầm từ trong cùng ra cửa chính theo chiều kim đồng hồ.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần, Long Mạch Tôn thần.",
    ],
    body: "Hôm nay ngày lành giờ tốt, tín chủ con thành tâm đốt trầm hương thảo mộc làm lễ xông nhà tẩy uế, trấn trạch an gia tại địa chỉ {{address}}.",
    wishes:
      "Cúi xin chư vị Tôn thần gia hộ cho mọi uế khí tiêu tan, dương khí cát tường hội tụ, người sống trong nhà luôn khỏe mạnh an vui, làm ăn phát đạt.",
  },
  {
    id: "k88-74",
    title: "Văn khấn Lập Bếp Mới (Kính Cáo Đông Trù Tư Mệnh Táo Quân)",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Dân gian coi gian bếp là nơi giữ lửa ấm và tài lộc gia đình; khi đặt bếp mới cần làm lễ trình báo ngài Táo Phủ Thần Quân.",
    offerings: "Hoa tươi, đĩa ngũ quả, trầu cau, 3 chén nước, 1 đĩa xôi chè ngọt, đun ấm nước sôi đầu tiên trên bếp mới.",
    couplets: "Táo phủ hưng long sinh phúc lộc — Gia đình ấm no thuận hòa vui",
    regionNote: "Đặt bếp theo nguyên tắc «Tọa Hung Hướng Cát» hợp Cung Phi gia chủ.",
    deities: [
      "Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân, Bản gia Thổ Công chư vị Tôn thần.",
    ],
    body: "Hôm nay ngày lành tháng tốt, gia đình chúng con hoàn thiện và khai lửa gian bếp mới tại {{address}}, thành tâm dâng hương hoa trà quả kính cáo Táo Phủ Thần Quân.",
    wishes:
      "Cúi xin Tôn thần giáng lâm chứng giám, giữ cho bếp lửa gia đình luôn đỏ ấm no, cơm lành canh ngọt, tránh mọi tai ương hỏa hoạn, gia đạo thuận hòa.",
  },
  {
    id: "k88-75",
    title: "Văn khấn Ngày Vía Thần Tài (Mùng 10 Tháng Giêng)",
    categorySlug: "than-linh-tai-gia",
    categoryName: "Văn khấn Thần Linh tại gia",
    meaning:
      "Ngày Vía Thần Tài Mùng 10 tháng Giêng là lễ cầu tài lộc lớn nhất năm của giới kinh doanh và các gia đình Việt.",
    offerings: "Bộ Tam Sên (thịt luộc, tôm luộc, trứng vịt), cá lóc nướng trui (Miền Nam) / gà luộc xôi gấc (Miền Bắc), hoa đồng tiền, ngũ quả, 5 chén nước, 3 chén rượu, tiền vàng Thần Tài.",
    couplets: "Thần Tài giáng phúc khai tài vận — Thổ Địa hộ trì vượng kinh doanh",
    regionNote: "Nên cúng vào buổi sáng giờ Thìn (7h–9h) hoặc giờ Tỵ (9h–11h) ngày Mùng 10 tháng Giêng.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy ngài Thần Tài tiền vị và các ngài Thần Linh, Thổ Địa cai quản trong xứ này.",
    ],
    body: "Hôm nay là ngày Mùng 10 tháng Giêng — Ngày Vía Thần Tài năm {{yearCanChi}}. Tín chủ con thành tâm sửa biện bộ Tam Sên, hương hoa trà quả kính dâng trước án Thần Tài – Ông Địa.",
    wishes:
      "Cúi xin các Ngài chứng giám lòng thành, ban tài tiếp lộc cho cả năm mới kinh doanh phát đạt, buôn may bán đắt, tiền vào như nước, gia đạo an khang thịnh vượng.",
  },

  // =========================================================================
  // CHỦ ĐỀ 10: VĂN KHẤN TẠI CHÙA (7 bài)
  // =========================================================================
  {
    id: "k88-76",
    title: "Văn khấn Ban Tam Bảo Tại Chùa (Chính Điện – Cầu Bình An)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Khi đi lễ chùa đầu năm, Mùng 1, Rằm hoặc lễ Phật Đản – Vu Lan, Phật tử chỉ dâng lễ chay tinh khiết tại chính điện Tam Bảo để lễ Phật và cầu bình an.",
    offerings: "Hoa tươi (hoa sen, hoa cúc, hoa huệ), đĩa trái cây sạch, bánh kẹo chay, phẩm oản, nước tinh khiết, dầu đèn công đức (tuyệt đối không đồ mặn, không vàng mã).",
    couplets: "Phật nhật tăng huy chiếu thế gian — Pháp luân thường chuyển độ quần mê",
    regionNote: "Vào chùa đi cửa bên (không đi cửa giữa Tam Quan), lễ Phật chắp tay búp sen lạy 3 lạy.",
    deities: [
      "Nam mô Bổn Sư Thích Ca Mâu Ni Phật.",
      "Con kính lạy mười phương Chư Phật, Chư vị Bồ Tát, Chư Hiền Thánh Tăng, Hộ Pháp Thiện Thần, Thiên Long Bát Bộ.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con thành tâm sửa biện hương hoa lễ chay tinh khiết kính dâng trước điện Tam Bảo.",
    wishes:
      "Cúi xin mười phương Chư Phật từ bi gia hộ cho toàn thể gia đình chúng con thân tâm an lạc, tật bệnh tiêu trừ, tai qua nạn khỏi, trí tuệ sáng suốt, biết hướng thiện tu nhân tích đức, hồi hướng công đức cho Cửu Huyền Thất Tổ siêu sinh Tịnh Độ.",
  },
  {
    id: "k88-77",
    title: "Văn khấn Ban Đức Quán Thế Âm Bồ Tát (Cầu An, Cầu Tự, Giải Nạn)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Đức Quán Thế Âm Bồ Tát đại từ đại bi lắng nghe tiếng khổ cứu độ chúng sinh; Phật tử dâng lễ chay cầu bình an, tai qua nạn khỏi, cầu con cái hiền lương.",
    offerings: "Hoa sen trắng/hồng hoặc hoa huệ trắng, nước tinh khiết, trái cây tươi, hương thơm.",
    couplets: "Thiên xứ hữu cầu thiên xứ ứng — Khổ hải thường tác độ nhân chu",
    regionNote: "Niệm danh hiệu «Nam mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Quán Thế Âm Bồ Tát» 3 lần trước khi khấn.",
    deities: [
      "Nam mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Linh Cảm Quán Thế Âm Bồ Tát (3 lần).",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con nhất tâm tìm về trước tôn tượng Đức Quán Thế Âm Bồ Tát, dâng chút hương hoa thanh tịnh bày tỏ lòng quy kính.",
    wishes:
      "Cúi xin Đức Bồ Tát rưới nước cam lồ tiêu trừ mọi khổ ách bệnh tật, che chở cho gia đình chúng con luôn bình an khỏe mạnh, gặp dữ hóa lành, tâm khởi từ bi, sở nguyện chính đáng đều viên thành.",
  },
  {
    id: "k88-78",
    title: "Văn khấn Ban Đức Ông (Cấp Cô Độc – Hộ Pháp Chùa)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Theo truyền thống chùa miền Bắc, khi vào chùa thường đặt lễ và trình báo tại Ban Đức Ông (Trưởng giả Cấp Cô Độc – vị Đại thí chủ hộ trì Tam Bảo) đầu tiên.",
    offerings: "Hương hoa, trầu cau, bánh kẹo chay, phẩm oản, trái cây sạch, tịnh tài công đức.",
    couplets: "Hộ trì Tam Bảo công vô lượng — Tiếp dẫn thiện nhân phúc tự lai",
    regionNote: "Ban Đức Ông thường đặt ở gian bên phải (nhìn từ ngoài vào) trong chính điện chùa Bắc Bộ.",
    deities: [
      "Con kính lạy Đức Ông Tu Đạt Đa Tôn Giả (Trưởng giả Cấp Cô Độc), Hộ Pháp Long Thiên Thiện Thần tại bổn tự.",
    ],
    body: "Hôm nay đệ tử con về chùa lễ Phật, trước hết thành tâm dâng chút lễ chay thanh tịnh kính trình trước Ban Đức Ông.",
    wishes:
      "Cúi xin Đức Ông chứng giám lòng thành, hộ trì cho gia đình chúng con mạnh khỏe bình an, công việc hanh thông, làm ăn lương thiện phát đạt, gặp nhiều quý nhân giúp đỡ.",
  },
  {
    id: "k88-79",
    title: "Văn khấn Ban Đức Thánh Hiền (Ngài A Nan Đà Tôn Giả)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Ban Đức Thánh Hiền thờ Tôn giả A Nan Đà (vị đệ tử đa văn đệ nhất của Đức Phật), thường đặt bên trái chính điện đối xứng với Ban Đức Ông; cầu trí tuệ sáng suốt, học hành thông tuệ.",
    offerings: "Hoa tươi, trái cây chay, phẩm oản, hương thơm.",
    couplets: "Đa văn trí tuệ khai tâm nhãn — Thanh tịnh thiện căn trưởng phúc điền",
    regionNote: "Chỉ dâng lễ chay tinh khiết.",
    deities: [
      "Con kính lạy Đức Thánh Hiền A Nan Đà Tôn Giả cùng Chư Vị Hiền Thánh Tăng.",
    ],
    body: "Hôm nay đệ tử con về lễ chùa, thành tâm dâng hương hoa quả chay trước Ban Đức Thánh Hiền.",
    wishes:
      "Cúi xin Tôn Giả gia hộ cho con cháu trong gia đình trí tuệ sáng suốt, học hành tấn tới, hiểu rõ chánh pháp, sống đời lương thiện hiếu nghĩa.",
  },
  {
    id: "k88-80",
    title: "Văn khấn Ban Địa Tạng Vương Bồ Tát & Nhà Tổ (Cầu Siêu Cửu Huyền)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Đức Địa Tạng Vương Bồ Tát có đại nguyện cứu độ chúng sinh trong cõi u minh; khi viếng chùa, Phật tử thường vào Ban Địa Tạng và Nhà Tổ để cầu siêu cho ông bà tổ tiên.",
    offerings: "Hoa tươi, trái cây chay, nhang thơm (không đốt vàng mã trong chánh điện).",
    couplets: "Địa Tạng đại nguyện độ u minh — Cửu Huyền siêu thoát đăng liên đài",
    regionNote: "Rất ý nghĩa trong mùa Vu Lan tháng Bảy và dịp giỗ chạp.",
    deities: [
      "Nam mô Đại Nguyện Địa Tạng Vương Bồ Tát (3 lần).",
      "Con kính lạy Chư Vị Lịch Đại Tổ Sư tại Nhà Tổ bổn tự.",
    ],
    body: "Hôm nay đệ tử con về chùa dâng hương trước Ban Địa Tạng Vương Bồ Tát và Nhà Tổ, chí thành tưởng niệm Cửu Huyền Thất Tổ và thân nhân quá vãng.",
    wishes:
      "Cúi xin Đức Bồ Tát từ bi phóng quang tiếp dẫn hương linh ông bà cha mẹ nhiều đời sớm thoát khỏi khổ ách, siêu sinh về cõi Cực Lạc an lành.",
  },
  {
    id: "k88-81",
    title: "Văn khấn Ban Mẫu Tại Chùa (Tiền Phật Hậu Thánh)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Nhiều ngôi chùa Việt theo kiến trúc «Tiền Phật Hậu Thánh» (phía trước thờ Phật, phía sau có Điện Mẫu thờ Tam Tòa Thánh Mẫu). Sau khi lễ Phật, Phật tử sang Điện Mẫu dâng lễ cầu sức khỏe, gia đạo.",
    offerings: "Hoa tươi (hoa hồng, hoa cúc), trầu cau, bánh trái, trà nước, 1 chút tiền vàng dâng Mẫu (chỉ đặt tại Điện Mẫu, không đặt lên Ban Phật).",
    couplets: "Mẫu nghi thiên hạ bảo sinh linh — Thánh đức chiêu chương phù xã tắc",
    regionNote: "Lễ Ban Tam Bảo trước rồi mới sang lễ Điện Mẫu.",
    deities: [
      "Con kính lạy Tam Tòa Thánh Mẫu: Mẫu Đệ Nhất Thượng Thiên, Mẫu Đệ Nhị Thượng Ngàn, Mẫu Đệ Tam Thoải Phủ cùng Hội Đồng Tứ Phủ.",
    ],
    body: "Hôm nay đệ tử con về chùa dâng hương trước Điện Mẫu, thành tâm bày chút lễ mọn kính bái Chư Vị Thánh Mẫu.",
    wishes:
      "Cúi xin Thánh Mẫu từ bi che chở cho gia đình chúng con sức khỏe dồi dào, con cháu ngoan hiền, công việc làm ăn thuận lợi, vạn sự bình an.",
  },
  {
    id: "k88-82",
    title: "Văn khấn Lễ Phóng Sinh Tích Đức Hồi Hướng Công Đức",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning:
      "Nghi thức quy y Tam Bảo ngắn gọn cho các loài thủy tộc, cầm điểu trước khi thả về thiên nhiên, gieo duyên lành bất sát và hồi hướng sức khỏe cho cha mẹ, gia đình.",
    offerings: "Các loài cá, chim, rùa bản địa khỏe mạnh mua ngẫu nhiên (không đặt hàng trước để tránh kích thích săn bắt), thả tại sông hồ sạch.",
    couplets: "Phóng sinh hộ mạng tăng phúc thọ — Từ bi hỷ xả kết thiện duyên",
    regionNote: "Thả nhẹ nhàng sát mặt nước, không xả rác túi nilon, không thả loài ngoại lai gây hại sinh thái.",
    deities: [
      "Nam mô Bổn Sư Thích Ca Mâu Ni Phật, Nam mô Đại Bi Quán Thế Âm Bồ Tát.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con phát tâm từ bi mua thả phóng sinh các loài vật này trở về với thiên nhiên tự do. Nguyện cho các loài được quy y Phật, quy y Pháp, quy y Tăng, sớm thoát thân súc sinh về cõi lành.",
    wishes:
      "Nguyện đem công đức lành phóng sinh này hồi hướng cho cha mẹ ông bà tăng long phúc thọ, toàn gia thân tâm an lạc, tai qua nạn khỏi, vạn sự cát tường.",
  },

  // =========================================================================
  // CHỦ ĐỀ 11: VĂN KHẤN TẠI ĐÌNH, ĐỀN, MIẾU, PHỦ (6 bài)
  // =========================================================================
  {
    id: "k88-83",
    title: "Văn khấn Thành Hoàng Làng Tại Đình Làng",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Đình làng là nơi thờ Đức Thành Hoàng Làng — vị phúc thần có công lập làng, giữ nước và che chở cho dân cư địa phương. Dâng lễ vào dịp đầu năm, lễ hội làng hoặc trước việc đại sự.",
    offerings: "Hương hoa, trầu cau, ngũ quả, oản bánh hoặc xôi gà rượu trắng tùy lệ làng.",
    couplets: "Thành Hoàng hiển hách bảo hương thôn — Dân chúng an cư hưởng thái bình",
    regionNote: "Ăn mặc chỉnh tề, giữ gìn trật tự trang nghiêm chốn đình miếu.",
    deities: [
      "Con kính lạy Đức Đương Cảnh Thành Hoàng Bản Thổ Chư Vị Đại Vương cùng Chư Vị Tôn Thần phụng thờ tại bản đình.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con là người dân (hoặc khách thập phương) thành tâm sắm sửa hương hoa lễ vật đến trước cửa Đình kính bái Đức Thành Hoàng.",
    wishes:
      "Cúi xin Đại Vương chứng giám lòng thành, phù hộ cho dân làng mưa thuận gió hòa, quốc thái dân an, và độ trì cho gia đình chúng con sức khỏe dồi dào, làm ăn hanh thông, vạn sự tốt lành.",
  },
  {
    id: "k88-84",
    title: "Văn khấn Ban Công Đồng Tứ Phủ (Tại Đền, Phủ)",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Tín ngưỡng thờ Mẫu Tứ Phủ (Thiên – Địa – Thoải – Nhạc) là Di sản Văn hóa Phi vật thể của nhân loại. Bài văn khấn trang nghiêm dâng lên Hội Đồng Tứ Phủ tại các đền, phủ linh thiêng.",
    offerings: "Hương hoa tươi, trầu cau, ngũ quả, bánh kẹo, rượu trắng, nước sạch, tịnh tài công đức (lễ mặn chỉ đặt ở Ban Công Đồng / Ngũ Vị Tôn Ông, không đặt lễ mặn tại Cung Cấm hoặc Ban Phật).",
    couplets: "Tứ Phủ công đồng khai phúc vận — Vạn dân kính ngưỡng đắc bình an",
    regionNote: "Giữ thái độ tôn kính, cầu nguyện điều lương thiện chính đáng.",
    deities: [
      "Con kính lạy Cửu Trùng Thanh Vân Lục Cung Công Chúa, Tam Tòa Thánh Mẫu.",
      "Con kính lạy Hội Đồng Ngũ Vị Tôn Ông, Tứ Phủ Chầu Bà, Tứ Phủ Ông Hoàng, Tứ Phủ Thánh Cô, Tứ Phủ Thánh Cậu cùng Ngũ Hổ Thần Tướng, Ông Lốt Thanh Xà Bạch Xà.",
    ],
    body: "Hôm nay ngày lành tháng tốt, đệ tử con nhất tâm tìm về bản đền / bản phủ linh thiêng, thành tâm dâng chút lễ bạc tâm thành kính bái Hội Đồng Tứ Phủ.",
    wishes:
      "Cúi xin Chư Vị Thánh Thần chứng giám lòng thành, xá bỏ lỗi lầm sơ suất, ban tài tiếp lộc, mở đường chỉ lối cho công việc hanh thông, gia đạo bình an khỏe mạnh, vạn sự cát tường.",
  },
  {
    id: "k88-85",
    title: "Văn khấn Tam Tòa Thánh Mẫu (Phủ Dầy, Đền Sòng, Phủ Tây Hồ)",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Kính bái Thánh Mẫu Liễu Hạnh (Mẫu Thượng Thiên), Mẫu Thượng Ngàn và Mẫu Thoải tại các phủ Mẫu nổi tiếng khắp đất nước.",
    offerings: "Hoa hồng đỏ/vàng, trầu cau têm cánh phượng, ngũ quả tươi, bánh kẹo, nước lọc, hương thơm.",
    couplets: "Mẫu đức bao la che vạn họ — Linh từ hiển ứng độ muôn dân",
    regionNote: "Đặt lễ gọn gàng trang nghiêm, cầu bình an sức khỏe và tài lộc lương thiện.",
    deities: [
      "Con kính lạy Mẫu Đệ Nhất Thượng Thiên (Chế Thắng Hòa Diệu Đại Vương Thánh Mẫu Liễu Hạnh).",
      "Con kính lạy Mẫu Đệ Nhị Thượng Ngàn, Mẫu Đệ Tam Thoải Phủ cùng Chư Vị Tiên Nương.",
    ],
    body: "Hôm nay đệ tử con về dâng hương tại cửa Mẫu linh thiêng, thành tâm bày biện hương hoa phẩm vật kính dâng Tam Tòa Thánh Mẫu.",
    wishes:
      "Cúi xin Thánh Mẫu từ bi che chở cho gia đình chúng con bốn mùa bình an, sức khỏe dồi dào, tài lộc hanh thông, gia đạo hòa thuận, sở cầu tất ứng.",
  },
  {
    id: "k88-86",
    title: "Văn khấn Đức Thánh Trần (Đền Trần – Hưng Đạo Đại Vương)",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Tưởng niệm công đức hiển hách ba lần đại thắng quân Nguyên – Mông của Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn tại Đền Trần (Nam Định), Đền Kiếp Bạc (Hải Dương) và các đền thờ Đức Thánh Trần.",
    offerings: "Hương hoa, trầu cau, ngũ quả, rượu trắng, xôi gà hoặc bánh trái thanh tịnh.",
    couplets: "Hào khí Đông A lưu vạn cổ — Anh linh Thánh Tổ bảo giang sơn",
    regionNote: "Thường đi lễ vào dịp Khai Ấn Đền Trần (14–15 tháng Giêng) hoặc Lễ Hội Kiếp Bạc (20/8 ÂL).",
    deities: [
      "Con kính lạy Đức Thánh Trần Triều Hưng Đạo Đại Vương Trần Quốc Tuấn cùng Vương Phụ, Vương Mẫu, Tứ Vị Vương Tử, Nhị Vị Vương Cô và Chư Vị Tướng Sĩ Nhà Trần.",
    ],
    body: "Hôm nay đệ tử con thành tâm tìm về cửa Đền linh thiêng, dâng nén tâm hương tưởng niệm công đức giữ nước vĩ đại của Đức Thánh Trần và các bậc tiền nhân.",
    wishes:
      "Cúi xin Đức Thánh Trần anh linh chứng giám, phù hộ độ trì cho quốc thái dân an, gia đình chúng con luôn bản lĩnh vững vàng, công danh sự nghiệp hanh thông, tránh mọi tiểu nhân tà khí, sức khỏe bình an.",
  },
  {
    id: "k88-87",
    title: "Văn khấn Đền Bà Chúa Kho (Xin Lộc Đầu Năm & Tạ Lễ Cuối Năm)",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Tục đi lễ Đền Bà Chúa Kho (Bắc Ninh) đầu năm xin lộc làm ăn, cuối năm quay lại tạ lễ tri ân công đức vị nữ anh hùng có công chăm lo lương thực giữ nước.",
    offerings: "Hương hoa tươi, trầu cau, ngũ quả, bánh kẹo, trà rượu, xôi gà (hoặc lễ chay tùy tâm), giấy tiền vàng mã vừa phải văn minh.",
    couplets: "Đầu năm cầu lộc chăm làm ăn — Cuối năm tạ lễ trọn ân tình",
    regionNote: "Cốt lõi là cầu lộc làm ăn chân chính và giữ chữ tín; không cần sắm vàng mã quá phô trương tốn kém.",
    deities: [
      "Con kính lạy Đức Bà Chúa Kho hiển linh cùng Hội Đồng Các Quan tại bản đền.",
    ],
    body: "Hôm nay ngày lành tháng tốt, tín chủ con thành tâm sửa biện hương hoa lễ vật về trước cửa Đền kính bái Đức Bà Chúa Kho (xin lộc làm ăn đầu năm / tạ lễ cuối năm).",
    wishes:
      "Cúi xin Bà Chúa chứng giám lòng thành, phù hộ cho công việc kinh doanh buôn bán của chúng con cả năm thuận buồm xuôi gió, nguồn vốn sinh sôi, khách hàng tin yêu, làm ăn lương thiện phát đạt. Đến cuối năm chúng con xin quay về dâng lễ tạ ơn.",
  },
  {
    id: "k88-88",
    title: "Văn khấn Văn Miếu – Khổng Tử & Văn Xương Đế Quân (Cầu Học Hành Thi Cử)",
    categorySlug: "dinh-den-mieu-phu",
    categoryName: "Văn khấn tại Đình, Đền, Miếu, Phủ",
    meaning:
      "Dành cho sĩ tử, học sinh, sinh viên và gia đình khi đến lễ tại Văn Miếu – Quốc Tử Giám, đền thờ Chu Văn An, Nguyễn Bỉnh Khiêm hoặc trước các kỳ thi quan trọng.",
    offerings: "Hoa tươi, đĩa quả ngọt, bánh kẹo, trà sen, 3 nén hương (giữ gìn cảnh quan di tích, không xoa đầu rùa đá).",
    couplets: "Hiền tài quốc gia nguyên khí thịnh — Khổ học thành danh bảng vàng ghi",
    regionNote: "Kết hợp ôn luyện chăm chỉ với tâm thế bình tĩnh tự tin để đạt kết quả cao nhất.",
    deities: [
      "Con kính lạy Đức Tiên Sư Khổng Tử, Tứ Phối, Thất Thập Nhị Hiền, Đức Văn Xương Đế Quân và Thầy Giáo Chu Văn An cùng các bậc Tiên Hiền khoa bảng Việt Nam.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, con thành tâm dâng hương trước án chư vị Tiên Hiền, nguyện chăm chỉ học tập trau dồi tri thức và đạo đức.",
    wishes:
      "Cúi xin chư vị Thánh Hiền phù hộ độ trì cho trí tuệ sáng suốt, nhớ bài thông suốt, tâm lý vững vàng, vượt qua kỳ thi sắp tới với thành tích cao nhất, sau này góp ích cho gia đình và đất nước.",
  },
];

export const KHO_88_PART_2: Kho88Prayer[] = SPECS_PART_2.map(buildKho88Item);
