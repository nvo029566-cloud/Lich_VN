import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PRAYER_CATEGORIES = [
  { slug: "nguyen-tac-cung-khan", name: "Nguyên tắc cúng, khấn, vái, lạy", description: "Nghi thức chuẩn mực khi hành lễ tại gia và đình chùa", sortOrder: 1 },
  { slug: "tet-nguyen-dan", name: "Văn khấn Tết Nguyên Đán", description: "Ông Công Ông Táo, Tất Niên, Giao Thừa, Mùng 1–3 Tết", sortOrder: 2 },
  { slug: "cac-tiet-trong-nam", name: "Văn khấn các tiết trong năm", description: "Rằm tháng Giêng, Thanh Minh, Đoan Ngọ, Vu Lan, Trung Thu", sortOrder: 3 },
  { slug: "mong-mot-va-ram", name: "Văn khấn Mồng Một và Mười Rằm", description: "Cúng Thổ Công, Gia Tiên và Thần Tài ngày Sóc Vọng hàng tháng", sortOrder: 4 },
  { slug: "le-tuc-vong-doi", name: "Văn khấn nghi lễ vòng đời", description: "Đầy tháng, Thôi nôi, Cưới hỏi, Động thổ, Nhập trạch, Khai trương", sortOrder: 5 },
  { slug: "dang-sao-giai-han", name: "Văn khấn dâng sao giải hạn", description: "Cúng giải hạn các sao Cửu Diệu (La Hầu, Kế Đô, Thái Bạch...)", sortOrder: 6 },
  { slug: "trong-tang-le", name: "Văn khấn trong tang lễ", description: "Phát tang, Cúng tuần thất 49 ngày, 100 ngày, Tiểu Tường, Đại Tường", sortOrder: 7 },
  { slug: "khi-cung-gio", name: "Văn khấn khi cúng giỗ", description: "Lễ Cáo Giỗ (Tiên Thường) và Lễ Chính Kỵ hàng năm", sortOrder: 8 },
  { slug: "than-linh-tai-gia", name: "Văn khấn Thần Linh tại gia", description: "Cúng Thổ Công, Táo Quân, Thần Tài – Ông Địa, Thổ Địa Long Mạch", sortOrder: 9 },
  { slug: "tai-chua", name: "Văn khấn tại Chùa", description: "Khấn Tam Bảo, Quan Âm, Ban Đức Ông, Ban Thánh Hiền", sortOrder: 10 },
  { slug: "dinh-den-mieu-phu", name: "Văn khấn tại Đình, Đền, Miếu, Phủ", description: "Khấn Thành Hoàng Làng, Ban Công Đồng, Tứ Phủ Thánh Mẫu", sortOrder: 11 },
];

const PRAYERS = [
  {
    categorySlug: "mong-mot-va-ram",
    slug: "van-khan-gia-tien-mung-1-ram",
    title: "Văn khấn Gia Tiên ngày Mùng 1 và Rằm hàng tháng",
    meaning: "Tỏ lòng thành kính, tưởng nhớ công đức tổ tiên, cầu mong ông bà phù hộ cho con cháu bình an, mạnh khỏe, công việc hanh thông.",
    offerings: "Hương thơm, hoa tươi (hoa cúc vàng hoặc hoa huệ), trầu cau, đĩa ngũ quả, nước sạch hoặc trà sen, đèn nến (có thể kèm mâm cơm chay/mặn tùy tâm).",
    couplets: "Tổ công tông đức thiên niên thịnh — Tử hiếu tôn hiền vạn đại vinh",
    regionNote: "Ba miền đều cúng vào buổi sáng hoặc trước 19h tối; miền Bắc thường bày thêm đĩa xôi giò, miền Nam chuộng chè trôi nước và trái cây tươi.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
Con kính lạy Tổ tiên, Hiển khảo, Hiển tỷ, chư vị Hương linh (nếu bố mẹ còn sống thì thay bằng Tổ khảo, Tổ tỷ).

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Tín chủ con nhờ ơn đức trời đất, chư vị Tôn thần, cù lao Tiên tổ, thành tâm sắm lễ, hương hoa trà quả, thắp nén tâm hương dâng lên trước án.

Chúng con kính mời: Bản gia Tiên tổ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội nội ngoại gia tiên cúi xin thương xót con cháu, linh thiêng hiện về, chứng giám lòng thành, thụ hưởng lễ vật.

Phù hộ độ trì cho toàn gia chúng con luôn mạnh khỏe, bình an, mọi sự tốt lành, vạn sự như ý, gia đạo hưng long thịnh vượng.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "mong-mot-va-ram",
    slug: "van-khan-than-tai-tho-dia",
    title: "Văn khấn Thần Tài – Ông Địa ngày Mùng 1, Rằm & Mùng 10",
    meaning: "Cầu tài lộc, buôn may bán đắt, kinh doanh thuận lợi và bảo vệ bình an cho cửa hàng, gia trạch.",
    offerings: "Hoa cúc hoặc hoa đồng tiền, 5 loại trái cây, 5 chén nước sạch, 1 đĩa bánh kẹo, 3 nén hương (ngày mùng 10 thêm bộ tam sên hoặc cá lóc nướng ở miền Nam).",
    couplets: "Thổ năng sinh bạch ngọc — Địa khả xuất hoàng kim",
    regionNote: "Nên lau dọn bàn thờ bằng nước lá bưởi hoặc nước gừng ấm trước khi thắp hương.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Kính lạy ngài Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Đông Trù Tư mệnh Táo phủ Thần quân.
Con kính lạy Thần Tài vị tiền.
Con kính lạy các ngài Thần linh, Thổ địa cai quản trong xứ này.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Tín chủ thành tâm sửa biện hương hoa, lễ vật, kim ngân, trà quả và các thứ cúng dâng, bày ra trước án kính mời ngài Thần Tài vị tiền.

Cúi xin Thần Tài thương xót tín chủ, giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho tín chủ an ninh khang thái, vạn sự tốt lành, gia đạo hưng long thịnh vượng, lộc tài tăng tiến, tâm đạo mở mang, sở cầu tất ứng, sở nguyện tòng tâm.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "tet-nguyen-dan",
    slug: "van-khan-ong-cong-ong-tao",
    title: "Văn khấn cúng Ông Công Ông Táo (23 tháng Chạp)",
    meaning: "Tiễn Táo Quân chầu trời báo cáo việc bếp núc, gia đạo trong năm cũ và cầu xin một năm mới ấm no, thuận hòa.",
    offerings: "3 bộ mũ áo hia Táo Quân, 3 con cá chép sống (miền Bắc) hoặc giấy tiền thỏi vàng (miền Trung/Nam), mâm cơm mặn hoặc xôi gà, trầu cau, hoa cúc, ngũ quả.",
    couplets: "Thượng thiên ngôn hảo sự — Hạ giới bảo bình an",
    regionNote: "Nên cúng trước 12h trưa ngày 23 tháng Chạp, sau lễ phóng sinh cá chép nhẹ nhàng ở ao hồ sạch.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.

Tín chủ chúng con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày 23 tháng Chạp năm {{yearCanChi}}, tín chủ chúng con thành tâm sắp sửa hương hoa phẩm oản, xiêm hài áo mũ, kính dâng Tôn thần. Thắp nén tâm hương tín chủ con thành tâm kính bái.

Chúng con kính mời ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân hiển linh trước án hưởng thụ lễ vật.
Cúi xin Tôn thần gia ân xá tội cho mọi lỗi lầm trong năm qua gia chủ chúng con sai phạm. Xin Tôn thần ban phước lộc, phù hộ toàn gia chúng con, trai gái, già trẻ sức khỏe dồi dào, an khang thịnh vượng, vạn sự tốt lành.

Chúng con lễ bạc tâm thành, kính lễ cầu xin, mong Tôn thần phù hộ độ trì.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "tet-nguyen-dan",
    slug: "van-khan-giao-thua-ngoai-troi",
    title: "Văn khấn Giao Thừa ngoài trời (Lễ Trừ Tịch)",
    meaning: "Tiễn vị Hành Khiển năm cũ, nghênh đón vị Hành Khiển năm mới, cầu quốc thái dân an và phúc lộc tràn đầy cho gia đình.",
    offerings: "Gà trống luộc nguyên con, xôi gấc, bánh chưng/bánh tét, trầu cau, rượu trắng, trà, hoa tươi, mũ áo giấy dâng quan Hành Khiển.",
    couplets: "Tân niên hạnh phúc bình an tiến — Xuân nhật vinh hoa phú quý lai",
    regionNote: "Thực hiện đúng thời khắc 00:00 đêm Giao Thừa ở sân trước hoặc ban công hướng thoáng.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Đương Lai Hạ Sinh Di Lặc Tôn Phật.
Con kính lạy Đức Bồ Tát Quán Thế Âm cứu nạn cứu khổ chúng sinh.
Con kính lạy Hoàng Thiên, Hậu Thổ, chư vị Tôn thần.
Con kính lạy ngài Cựu Niên Đương Cai Hành Khiển cùng chư vị Phán Quan.
Con kính lạy ngài Đương Niên Hành Khiển năm mới {{yearCanChi}} cùng chư vị Tôn thần.

Nay phút giao thừa vừa tới, giờ Tý đầu xuân, đón mừng Nguyên Đán, tín chủ chúng con là: {{ownerName}}
Ngụ tại: {{address}}

Nhân phút thiêng liêng giao thừa vừa tới, năm cũ qua đi, đón mừng năm mới, tam dương khai thái, vạn tượng canh tân. Chúng con thành tâm sửa biện hương hoa lễ vật, dâng lên trước án, kính cẩn tâu trình:
Cúi xin chư vị Tôn thần giáng lâm trước án, thụ hưởng lễ vật, phù hộ độ trì cho toàn gia chúng con năm mới an khang thịnh vượng, sức khỏe dồi dào, vạn sự hanh thông, tai qua nạn khỏi.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "le-tuc-vong-doi",
    slug: "van-khan-dong-tho-xay-nha",
    title: "Văn khấn Lễ Động Thổ xây dựng nhà ở",
    meaning: "Trình báo với Thổ Công, Long Mạch, chư vị Thần linh cai quản mảnh đất để xin phép khởi công xây dựng bình an, thuận lợi.",
    offerings: "Bộ tam sên, 1 con gà trống luộc, đĩa xôi hoặc bánh chưng, mâm ngũ quả, 1 đĩa gạo muối, 3 chén trà, 3 chén rượu, trầu cau, hoa cúc, vàng mã.",
    couplets: "Địa linh nhân kiệt gia môn thịnh — Trạch cát tinh minh phúc lộc trường",
    regionNote: "Gia chủ (hoặc người được mượn tuổi) tự tay cuốc nhát đất đầu tiên sau khi khấn xong.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy Quan Đương Niên, các ngài Tôn thần bản xứ cai quản trong khu vực này.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, quả cau lá trầu, hương hoa trà quả, thắp nén tâm hương, dâng lên trước án, có lời thưa rằng:
Hôm nay tín chủ con khởi tạo xây dựng ngôi dương cơ làm nơi cư ngụ cho gia đình con cháu. Nay chọn được ngày lành tháng tốt, kính cáo chư vị linh thần, cúi mong soi xét và cho phép được động thổ.

Tín chủ con lòng thành kính mời ngài Kim Niên Đương cai Thái Tuế chí đức tôn thần, ngài Bản cảnh Thành Hoàng Chư vị Đại Vương, ngài Bản xứ Thần linh Thổ địa, ngài Định phúc Táo quân, các ngài Địa chúa Long Mạch tôn thần và tất cả các vị Thần linh cai quản trong khu vực này.

Cúi xin các Ngài giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, độ cho chúng con mọi sự hanh thông, thợ thuyền bình an, công trình vững bền, gia đạo hưng thịnh.

Tín chủ lại xin phổ cáo với các vị Tiền chủ, Hậu chủ và các vị Hương linh, cô hồn y thảo phụ mộc phảng phất quanh khu vực này, xin mời các vị tới đây thụ hưởng lễ vật, phù trì tín chủ, cũng như chủ thợ đôi bên khiến cho an lạc, công việc chóng thành.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "le-tuc-vong-doi",
    slug: "van-khan-nhap-trach-ve-nha-moi",
    title: "Văn khấn Nhập Trạch (Về Nhà Mới)",
    meaning: "Kính cáo Thần linh và rước Gia tiên về an vị tại ngôi nhà mới, cầu gia đạo bình an, vượng khí lâu dài.",
    offerings: "Mâm ngũ quả, hoa tươi, hương đèn, trầu cau, xôi gà/mâm cơm mặn, 3 hũ muối - gạo - nước, bếp lửa và ấm nước đun sôi tượng trưng khai hỏa.",
    couplets: "Tân cư cát khánh thiên tường tập — Gia đạo bình an vạn phúc lai",
    regionNote: "Mang bếp lửa/bát hương vào nhà trước tiên, bật sáng đèn và đun nước sôi pha trà dâng Thần linh.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy các ngài Thần linh Thổ địa, Bản gia Táo Quân, Long Mạch cai quản trong xứ này.

Tín chủ con là: {{ownerName}}
Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, quả cau lá trầu, hương hoa trà quả, thắp nén tâm hương dâng lên trước án.

Nay gia đình chúng con hoàn thành ngôi nhà mới tại địa chỉ: {{address}}. Chọn được ngày lành tháng tốt, chúng con thiết lập linh án, kính mời chư vị Tôn thần giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, cho phép gia đình chúng con được nhập trạch vào nhà mới và rước bát hương Gia tiên về thờ phụng.

Cúi xin chư vị Tôn thần phù hộ độ trì cho gia đình chúng con tại ngôi nhà mới luôn được bình an, mạnh khỏe, hòa thuận, làm ăn phát đạt, vạn sự cát tường.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "le-tuc-vong-doi",
    slug: "van-khan-khai-truong-mo-hang",
    title: "Văn khấn Khai Trương cửa hàng / công ty",
    meaning: "Cầu xin Thần linh bản xứ và Thần Tài phù hộ việc kinh doanh khai trương hồng phát, khách hàng tấp nập, tài lộc dồi dào.",
    offerings: "Mâm ngũ quả, lọ hoa đồng tiền/cúc, 3 chén nước, 3 chén trà, 3 chén rượu, đĩa gạo muối, gà luộc hoặc heo quay, xôi gấc, trầu cau, vàng mã.",
    couplets: "Khai trương đại cát tài nguyên quảng — Sinh ý hưng long khách mãn môn",
    regionNote: "Nên đặt bàn cúng hướng ra mặt tiền cửa hàng, chọn người hợp tuổi mở hàng lấy vía đầu tiên.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Quan Đương Niên Hành Khiển Thái Tuế đức Tôn thần.
Con kính lạy các ngài Bản cảnh Thành Hoàng chư vị Đại Vương.
Con kính lạy các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Tài Thần, Định Phúc Táo Quân cùng tất cả các vị Thần linh cai quản trong xứ này.

Tín chủ con là: {{ownerName}}
Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm sửa lễ vật, hương hoa trà quả, thắp nén tâm hương dâng lên trước án, lòng thành tâu trình:

Tín chủ con xây cất / thuê được cửa hàng (công ty) tại địa chỉ: {{address}}. Nay muốn khai trương khởi đầu việc kinh doanh phục vụ nhân sinh, chọn được ngày lành tháng tốt sắm sanh lễ vật cáo yết Tôn thần.

Cúi xin các Ngài soi xét, giáng lâm trước án, thụ hưởng lễ vật, phù hộ cho tín chủ con buôn bán hanh thông, làm ăn thuận lợi, lộc tài vượng tiến, khách gần khách xa tìm đến nườm nượp, nhân hòa vật thịnh, sở cầu tất ứng.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "khi-cung-gio",
    slug: "van-khan-cung-gio-chinh-ky",
    title: "Văn khấn Lễ Chính Kỵ (Ngày Giỗ hàng năm)",
    meaning: "Con cháu tưởng nhớ ngày mất của ông bà, cha mẹ, dâng mâm cơm hiếu thảo và cầu nguyện hương linh siêu thoát, phù hộ gia tộc.",
    offerings: "Mâm cơm giỗ trang trọng theo khẩu vị lúc sinh thời của người quá cố, hương hoa tươi, trầu cau, trà rượu, trái cây, vàng mã.",
    couplets: "Mộc bản thủy nguyên tư tổ đức — Xuân sương thu lộ niệm thân ân",
    regionNote: "Trước ngày Chính Kỵ 1 ngày làm Lễ Cáo Giỗ (Tiên Thường) mời Thổ Công và gia tiên về dự.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Đương Cảnh Thành Hoàng chư vị Đại Vương.
Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.
Con kính lạy các ngài Thần linh Thổ địa cai quản trong xứ này.
Con kính lạy chư gia Tiên tổ nội ngoại họ tộc.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Chính ngày giỗ của người thân quá cố trong gia tộc.
Tín chủ chúng con là: {{ownerName}} cùng toàn thể con cháu nội ngoại.
Ngụ tại: {{address}}.

Nhân ngày Chính Kỵ, con cháu thiết lễ mọn tâm thành, kính dâng mâm cơm canh, hương hoa trà quả, trầu cau tửu thủy.
Cúi xin hương linh người quá cố cùng chư vị Gia tiên nội ngoại giáng lâm linh sàng, chứng giám lòng hiếu thảo của con cháu và thụ hưởng lễ vật.

Nguyện cầu hương linh an nhàn nơi cõi vĩnh hằng, phù hộ độ trì cho toàn thể con cháu nội ngoại luôn mạnh khỏe, đoàn kết, hiếu thuận, công thành danh toại, gia môn hưng thịnh.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "cac-tiet-trong-nam",
    slug: "van-khan-ram-thang-bay-vu-lan",
    title: "Văn khấn Lễ Vu Lan (Rằm Tháng Bảy) tại gia",
    meaning: "Mùa báo hiếu cha mẹ, tri ân tổ tiên và cầu siêu cho các hương linh gia tộc trong tiết Trung Nguyên.",
    offerings: "Mâm cúng Phật (đồ chay), mâm cúng Gia Tiên (cơm canh trang trọng, hoa sen/cúc, ngũ quả), nước sạch, trà thơm.",
    couplets: "Ân cha nghĩa mẹ sâu như biển — Hiếu thảo muôn đời sáng tựa gương",
    regionNote: "Nên cúng Phật và Gia tiên vào ban ngày, cúng chúng sinh ngoài trời vào buổi chiều tối.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Địa Tạng Vương Bồ Tát, Đức Mục Kiền Liên Tôn Giả.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia tiên nội ngoại.

Hôm nay là ngày Rằm tháng Bảy năm {{yearCanChi}} — mùa Vu Lan Báo Hiếu.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.

Chúng con thành tâm sắm sửa hương hoa lễ vật, cơm canh thanh tịnh dâng lên trước án, kính mời chư vị Gia tiên nội ngoại về chứng giám lòng thành, thụ hưởng lễ vật.
Cầu nguyện cho cửu huyền thất tổ siêu sinh tịnh độ, cha mẹ hiện tiền tăng long phúc thọ, con cháu bình an hiếu thuận.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "dang-sao-giai-han",
    slug: "van-khan-dang-sao-giai-han-dau-nam",
    title: "Văn khấn Dâng Sao Giải Hạn đầu năm",
    meaning: "Cầu bình an, hóa giải vận hạn của các hung tinh Cửu Diệu (La Hầu, Kế Đô, Thái Bạch), hướng tâm làm việc thiện lành.",
    offerings: "Hương hoa tươi, trái cây ngũ quả, phẩm oản, nước sạch, nến/đèn theo số lượng sao tương ứng, bài vị giấy ghi tên sao.",
    couplets: "Tâm thiện tự sinh ngàn phúc đức — Đạo lành hóa giải vạn tai ương",
    regionNote: "Cúng vào buổi tối ngày sao đăng viên (ví dụ La Hầu mùng 8, Kế Đô 18, Thái Bạch 15 âm lịch), quay mặt về hướng tương ứng.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Trung Thiên Tinh Chúa Bắc Cực Tử Vi Trường Sinh Đại Đế.
Con kính lạy ngài Tả Nam Tào Lục Ty Duyên Thọ Tinh Quân, ngài Hữu Bắc Đẩu Cửu Hàm Giải Ách Tinh Quân.
Con kính lạy Bản Mệnh Nguyên Thần Tinh Quân.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Tín chủ con là: {{ownerName}}, ngụ tại: {{address}}.
Thành tâm sắm biện hương hoa trà quả, đèn nến lễ vật dâng lên trước án, kính cẩn cầu xin chư vị Tinh Quân giáng lâm chứng giám.

Cúi xin các Ngài rủ lòng từ bi giải trừ vận hạn, tiêu tai giải ách, ban cho tín chủ cùng gia đình một năm mới thân tâm an lạc, tật bệnh tiêu trừ, tài lộc hanh thông, vạn sự cát tường.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "tai-chua",
    slug: "van-khan-ban-tam-bao-tai-chua",
    title: "Văn khấn Ban Tam Bảo khi đi lễ Chùa",
    meaning: "Đảnh lễ Chư Phật, Chư Bồ Tát nơi cửa thiền, phát tâm hướng thiện và cầu bình an cho gia đình, chúng sinh.",
    offerings: "Chỉ dâng lễ chay (hoa tươi, trái cây, oản, bánh kẹo, hương đèn); tuyệt đối không đặt lễ mặn hay vàng mã lên ban Tam Bảo.",
    couplets: "Phật pháp vô biên độ chúng sinh — Từ bi hỷ xả chiếu tâm minh",
    regionNote: "Đi qua cửa Giả Quan (bên phải) khi vào chùa, ăn mặc trang nghiêm kín đáo, nói khẽ.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con lạy mười phương Chư Phật, Chư vị Bồ Tát, Chư Hiền Thánh Tăng.
Đệ tử con là: {{ownerName}}, ngụ tại: {{address}}.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con phát tâm thanh tịnh đến trước bảo điện dâng chút hương hoa lễ chay cúng dường Tam Bảo.
Cúi xin Đức Phật từ bi gia hộ cho quốc thái dân an, phong điều vũ thuận, gia đình đệ tử bình an mạnh khỏe, trí tuệ sáng suốt, biết tu nhân tích đức, xa lìa điều dữ, gần gũi điều lành.

Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "nguyen-tac-cung-khan",
    slug: "nguyen-tac-bai-tri-va-vai-lay",
    title: "Nguyên tắc bài trí bàn thờ & nghi thức vái lạy chuẩn cổ truyền",
    meaning: "Hướng dẫn quy chuẩn Đông Bình Tây Quả, Nam Tả Nữ Hữu, số lượng lạy (3 lạy Phật, 4 lạy Thần/Tổ tiên) theo Thọ Mai Gia Lễ.",
    offerings: "Giữ bàn thờ sạch sẽ, nước sạch thay mới mỗi khi thắp hương, không dùng hoa giả hoặc trái cây nhựa.",
    couplets: "Thành tâm nhất nén hương thơm — Kính lễ Tổ tiên phúc đức bền",
    regionNote: "Quy chuẩn chung cho cả 3 miền Bắc – Trung – Nam.",
    content: `1. NGUYÊN TẮC BÀI TRÍ:
- Đông Bình – Tây Quả: Đứng nhìn từ ngoài vào bàn thờ, lọ hoa đặt bên trái (hướng Đông), đĩa ngũ quả đặt bên phải (hướng Tây).
- Nam Tả – Nữ Hữu: Ảnh/bài vị Cụ Ông đặt bên trái (nhìn từ trong bàn thờ ra là bên trái, tức phía tay phải người đứng khấn), Cụ Bà đặt bên còn lại.
- Số nén hương: Luôn thắp số lẻ (1 hoặc 3 nén), tượng trưng cho Dương khí và sự kết nối Thiên – Địa – Nhân.

2. NGHI THỨC LẠY & VÁI:
- Lễ Phật: 3 lạy (kính lễ Phật – Pháp – Tăng).
- Lễ Thần Linh & Tổ Tiên đã khuất: 4 lạy 3 vái (hoặc 2 lạy 3 vái đối với người còn sống như chúc thọ cha mẹ).
- Khi khấn đọc chậm rãi, rõ ràng, giữ tâm thanh tịnh, thành kính.`,
  },
  {
    categorySlug: "tet-nguyen-dan",
    slug: "van-khan-tat-nien-chieu-30-tet",
    title: "Văn khấn Lễ Tất Niên (Chiều 30 Tết)",
    meaning: "Tổng kết năm cũ, mời Thần linh và Gia tiên nội ngoại về sum họp đón Xuân mới cùng con cháu.",
    offerings: "Mâm cơm Tất Niên đầy đủ (bánh chưng/bánh tét, giò lụa, gà luộc, nem rán, canh măng/khổ qua), mâm ngũ quả, hoa đào/mai, trầu cau, rượu trà.",
    couplets: "Tống cựu nghênh tân gia đạo vượng — Khai xuân nạp phúc tổ tiên linh",
    regionNote: "Nên cúng vào buổi chiều ngày 29 hoặc 30 tháng Chạp trước khi cả nhà quây quần bữa cơm Tất Niên.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Kim Niên Đương cai Thái Tuế chí đức Tôn thần, ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo Quân.
Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia tiên nội ngoại.

Hôm nay là ngày 30 tháng Chạp năm {{yearCanChi}}.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Trước án kính lễ, thành tâm sửa biện hương hoa phẩm vật, cơm canh Tất Niên, kính mời chư vị Tôn thần và Gia tiên nội ngoại giáng lâm thụ hưởng, chứng giám lòng thành và phù hộ cho toàn gia năm mới bình an, hạnh phúc, vạn sự cát tường.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "tet-nguyen-dan",
    slug: "van-khan-mung-1-tet-nguyen-dan",
    title: "Văn khấn Mùng 1 Tết Nguyên Đán (Lễ Nguyên Đán)",
    meaning: "Kính cáo tổ tiên và Thần linh sáng mùng 1 đầu năm, cầu một năm mới an khang thịnh vượng.",
    offerings: "Mâm cơm mặn hoặc chay ngày Tết, mâm ngũ quả, bánh chưng, trầu cau, rượu trắng, trà sen, hoa tươi.",
    couplets: "Tân xuân đại cát thiên tường tập — Gia đạo bình an vạn phúc lai",
    regionNote: "Cúng vào sáng sớm mùng 1 Tết sau khi cả nhà đã chỉnh tề trang phục.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Đương Lai Hạ Sinh Di Lặc Tôn Phật.
Con kính lạy Hoàng Thiên Hậu Thổ, chư vị Tôn thần bản xứ.
Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.

Hôm nay là ngày Mùng 1 tháng Giêng năm mới {{yearCanChi}}.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Nhân tiết Nguyên Đán đầu xuân, con cháu sum vầy thành tâm dâng lễ hương hoa trà quả, kính mời chư vị Tôn thần và Tiên tổ về chứng giám, thụ hưởng lễ vật, ban phước độ trì cho toàn gia năm mới sức khỏe dồi dào, tài lộc hanh thông, vạn sự như ý.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "cac-tiet-trong-nam",
    slug: "van-khan-ram-thang-gieng",
    title: "Văn khấn Tết Nguyên Tiêu (Rằm Tháng Giêng)",
    meaning: "Cúng Rằm lớn đầu tiên trong năm ('Lễ Phật quanh năm không bằng Rằm tháng Giêng') cầu bình an trọn năm.",
    offerings: "Hoa tươi, ngũ quả, bánh trôi/chè trôi nước, xôi gấc, gà luộc hoặc mâm cơm chay thanh tịnh, hương đèn.",
    couplets: "Nguyên Tiêu nguyệt mãn thiên tâm hiện — Xuân nhật hoa khai vạn phúc lai",
    regionNote: "Có thể cúng vào tối 14 hoặc sáng ngày 15 tháng Giêng.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần, Bản gia Táo Quân, Long Mạch Thổ Địa.
Con kính lạy Tổ tiên nội ngoại họ tộc.

Hôm nay là ngày Rằm tháng Giêng (Tết Nguyên Tiêu) năm {{yearCanChi}}.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Thành tâm sắm sửa hương hoa lễ vật, trà quả tinh khiết dâng lên trước án, kính mời chư vị Tôn thần và Gia tiên chứng giám lòng thành, phù hộ cho gia đạo suốt năm mới bình an vô sự, công việc hanh thông, phúc lộc dồi dào.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "cac-tiet-trong-nam",
    slug: "van-khan-tet-thanh-minh-tao-mo",
    title: "Văn khấn Tiết Thanh Minh & Tảo Mộ ngoài nghĩa trang",
    meaning: "Con cháu đi thăm viếng, dọn cỏ, tu sửa phần mộ ông bà tổ tiên và mời gia tiên về dự lễ tại gia.",
    offerings: "Hương đèn, hoa cúc tươi, trầu cau, trái cây, rượu trắng, nước sạch, xôi gà hoặc bánh kẹo.",
    couplets: "Thanh Minh tảo mộ tư tiên đức — Hiếu tử hiền tôn vạn đại xương",
    regionNote: "Khấn Thần Linh Thổ Địa cai quản khu nghĩa trang trước, sau đó khấn trước phần mộ gia tiên.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy chư vị Tôn thần cai quản khu vực nghĩa trang nơi đây.
Con kính lạy hương linh Tổ tiên, Ông Bà nội ngoại yên nghỉ tại phần mộ này.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, nhân tiết Thanh Minh.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}, cùng con cháu thành tâm đến phần mộ dâng chút hương hoa lễ vật, sửa sang phần mộ cho được sạch sẽ trang nghiêm.
Cúi xin Thần linh bảo hộ âm phần yên ổn, cầu chúc hương linh Tổ tiên siêu thoát an nhàn, phù hộ cho con cháu mạnh khỏe, đoàn kết, làm ăn phát đạt.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "cac-tiet-trong-nam",
    slug: "van-khan-tet-doan-ngo",
    title: "Văn khấn Tết Đoan Ngọ (Mùng 5 tháng 5 Âm lịch)",
    meaning: "Lễ diệt sâu bọ, dâng hoa trái đầu mùa tạ ơn trời đất và tổ tiên vào giữa mùa Hạ.",
    offerings: "Cơm rượu nếp, bánh tro (bánh ú tro), hoa quả mùa hè (mận, vải, dưa hấu), thịt vịt (miền Trung/Nam), hương hoa.",
    couplets: "Đoan Ngọ nhật trung dương khí vượng — Gia môn an thái phúc lộc trường",
    regionNote: "Nên cúng vào giờ Ngọ (11h–13h trưa) ngày mùng 5/5 âm lịch.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy chín phương Trời, mười phương Chư Phật, Hoàng Thiên Hậu Thổ chư vị Tôn thần và Gia tiên nội ngoại.

Hôm nay là ngày mùng 5 tháng 5 năm {{yearCanChi}} — Tết Đoan Ngọ.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Thành tâm sắm sửa cơm rượu nếp, bánh tro, hoa trái mùa hạ dâng lên trước án. Kính mời chư vị Tôn thần và Gia tiên thụ hưởng lễ vật, phù hộ cho toàn gia tránh mọi dịch bệnh mùa hè, thân tâm an lạc, vạn sự cát tường.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "le-tuc-vong-doi",
    slug: "van-khan-day-thang-thoi-noi-cho-be",
    title: "Văn khấn Cúng Mụ (Đầy Tháng / Thôi Nôi cho bé)",
    meaning: "Tạ ơn 12 Bà Mụ và Đức Ông đã nặn ra và che chở cho em bé khỏe mạnh, cầu chúc bé hay ăn chóng lớn, thông minh bình an.",
    offerings: "12 chén chè nhỏ + 1 tô chè lớn (bé trai chè đậu trắng, bé gái chè trôi nước), 12 đĩa xôi nhỏ + 1 đĩa xôi lớn, gà luộc, trầu têm cánh phượng, hoa tươi, ngũ quả.",
    couplets: "Thập nhị Tiên Nương phù ấu tử — Thiên niên phúc thọ rạng gia đường",
    regionNote: "Tính ngày theo tục 'Gái lùi hai, trai lùi một' theo lịch âm.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy Đệ nhất Thiên tỷ đại tiên chúa, Đệ nhị Thiên đế đại tiên chúa cùng Thập nhị bộ Tiên Nương (12 Bà Mụ) và Tam thập lục cung chư vị Tiên Nương.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Gia đình tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Nhân ngày đầy tháng / thôi nôi của cháu bé, gia đình thành tâm sắm biện lễ vật, xôi chè, hương hoa kính dâng lên chư vị Tiên Nương và Gia tiên nội ngoại.
Cúi xin các Ngài chứng giám lòng thành, tiếp tục chở che cho cháu bé luôn khỏe mạnh, ngoan hiền, thông minh sáng dạ, bình an khôn lớn.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "le-tuc-vong-doi",
    slug: "van-khan-gia-tien-ngay-cuoi-hoi",
    title: "Văn khấn Gia Tiên Lễ Ăn Hỏi & Lễ Cưới (Vu Quy / Tân Hôn)",
    meaning: "Kính cáo tổ tiên về ngày trọng đại kết duyên trăm năm của đôi trẻ, cầu chúc vợ chồng hòa thuận, bách niên giai lão.",
    offerings: "Mâm tráp trầu cau, bánh cốm/phu thê, chè rượu, mâm ngũ quả, hoa tươi, nến long phụng.",
    couplets: "Bách niên giai lão cầm sắt hảo — Thiên tuế đồng tâm phượng hoàng phi",
    regionNote: "Cô dâu chú rể cùng thắp hương vái lạy trước bàn thờ gia tiên hai bên gia đình.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần và Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia tiên nội ngoại.

Hôm nay là ngày lành tháng tốt {{lunarDate}} năm {{yearCanChi}}.
Tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Nhân lễ thành hôn / vu quy của hai cháu, gia đình thành tâm dâng trầu cau, hương hoa trà quả kính cáo Tiên tổ.
Cúi xin ông bà tổ tiên chứng giám lòng thành, phù hộ cho đôi vợ chồng trẻ trăm năm hạnh phúc, thuận vợ thuận chồng, sớm sinh quý tử, gia đạo hưng long.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "trong-tang-le",
    slug: "van-khan-cung-49-ngay-chung-that",
    title: "Văn khấn Lễ Chung Thất (Cúng 49 Ngày)",
    meaning: "Lễ cúng tuần thất thứ 7 quan trọng giúp hương linh buông bỏ luyến ái trần gian, nhẹ nhàng siêu sinh tịnh độ.",
    offerings: "Mâm cơm chay hoặc mặn thanh tịnh, hoa cúc trắng/vàng, ngũ quả, trà thơm, nước sạch, hương đèn.",
    couplets: "Tứ thập cửu nhật quy tịnh độ — Hiếu tử thành tâm niệm Phật ân",
    regionNote: "Nên mời sư thầy hoặc gia đình cùng tụng kinh A Di Đà / Địa Tạng hồi hướng công đức.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy Đức Phật A Di Đà, Đức Địa Tạng Vương Bồ Tát cùng chư vị Tôn thần bản xứ.
Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, nhân lễ Chung Thất (49 ngày) của hương linh người thân quá cố.
Tang gia hiếu quyến chúng con là: {{ownerName}}, ngụ tại: {{address}}.
Thành tâm sắm sửa lễ vật, cơm canh thanh tịnh kính dâng trước linh sàng, nguyện đem công đức ăn chay niệm Phật, làm việc thiện lành hồi hướng cho hương linh sớm siêu sinh về cảnh giới an lành.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "than-linh-tai-gia",
    slug: "van-khan-tho-cong-nhap-gia-binh-an",
    title: "Văn khấn Thổ Công – Thần Linh bản gia cầu bình an",
    meaning: "Cúng lễ định kỳ hoặc khi gia đình có việc quan trọng nhằm tri ân vị Thần linh cai quản đất đai, nhà cửa.",
    offerings: "Hương thơm, hoa tươi, trái cây, trầu cau, 3 chén nước sạch, rượu trắng.",
    couplets: "Thổ địa bình an gia đạo thịnh — Long mạch hưng vượng phúc lộc trường",
    regionNote: "Thắp hương vào buổi sáng hoặc trước giờ Tuất (19h–21h).",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy ngài Bản xứ Thần linh Thổ địa, ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân, ngài Ngũ Phương Ngũ Thổ Long Mạch Tôn thần.
Tín chủ con là: {{ownerName}}, ngụ tại: {{address}}.
Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ thành tâm dâng hương hoa trà quả, kính mời các Ngài giáng lâm chứng giám, bảo hộ cho gia trạch bình an, người trong nhà mạnh khỏe hòa thuận, mọi việc hanh thông tốt đẹp.
Nam mô A Di Đà Phật! (3 lần)`,
  },
  {
    categorySlug: "dinh-den-mieu-phu",
    slug: "van-khan-thanh-hoang-lang-tai-dinh-den",
    title: "Văn khấn Đức Thành Hoàng Làng & Ban Công Đồng tại Đình, Đền",
    meaning: "Kính lễ bậc Tiền nhân có công với nước với dân tại Đình, Đền, Miếu, cầu quốc thái dân an và gia đình bình an.",
    offerings: "Hương hoa tươi, trầu cau, bánh kẹo, ngũ quả, rượu trà (lễ mặn chỉ đặt ở ban Công Đồng hoặc ban Hạ).",
    couplets: "Thánh đức anh linh phù xã tắc — Nhân tâm hướng thiện hưởng thái bình",
    regionNote: "Ăn mặc lịch sự kín đáo, khấn từ Ban Công Đồng trước rồi tới các ban Tả/Hữu.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Con kính lạy Đức Đương Cảnh Thành Hoàng Chư vị Đại Vương, cùng chư vị Tôn thần cai quản nơi Đình / Đền linh thiêng này.
Tín chủ con là: {{ownerName}}, ngụ tại: {{address}}.
Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ thành tâm đến trước cửa Đình / Đền dâng nén tâm hương cùng chút lễ mọn, kính cẩn cúi đầu bái lễ.
Nguyện cầu Thánh Thần anh linh phù hộ cho quốc thái dân an, gia đình con luôn bình an mạnh khỏe, công việc thuận lợi, tâm sáng trí minh.
Nam mô A Di Đà Phật! (3 lần)`,
  },
];

const FOLK_CUSTOMS = [
  {
    slug: "mam-ngu-qua-3-mien",
    topic: "Tết Nguyên Đán",
    title: "Ý nghĩa Mâm Ngũ Quả ngày Tết ở 3 miền",
    region: "BAC",
    summary: "Miền Bắc bày mâm ngũ quả theo ngũ hành: chuối xanh, bưởi vàng, đào/hồng đỏ, quýt cam, lê trắng.",
    details: "Nải chuối xanh đặt dưới cùng như bàn tay nâng đỡ che chở; chính giữa đặt quả bưởi hoặc phật thủ màu vàng tượng trưng cho phúc lộc viên mãn; xung quanh điểm xuyết quất, ớt đỏ, táo xanh tạo thế ngũ hành hài hòa Kim – Mộc – Thủy – Hỏa – Thổ.",
    tags: "Tết, Ngũ quả, Ngũ hành, Miền Bắc",
  },
  {
    slug: "mam-ngu-qua-mien-trung",
    topic: "Tết Nguyên Đán",
    title: "Mâm Ngũ Quả giản dị thành kính của Miền Trung",
    region: "TRUNG",
    summary: "Miền Trung không quá câu nệ kiêng kỵ tên gọi, ưu tiên hoa quả tươi ngon theo mùa như thanh long, chuối, dưa hấu, mãng cầu, cam quýt.",
    details: "Do đặc thù khí hậu miền Trung khắc nghiệt, người dân đặt trọn tấm lòng thành kính lên trên hình thức. Các loại quả tròn đầy, màu sắc tươi sáng được chọn lựa kỹ lưỡng và lau sạch sẽ trước khi dâng lên bàn thờ gia tiên.",
    tags: "Tết, Ngũ quả, Miền Trung",
  },
  {
    slug: "mam-ngu-qua-mien-nam",
    topic: "Tết Nguyên Đán",
    title: "Mâm Ngũ Quả 'Cầu Dừa Đủ Xài' của Miền Nam",
    region: "NAM",
    summary: "Người Nam Bộ đọc lái tên quả gửi gắm ước nguyện sung túc: Mãng cầu, Dừa, Đu đủ, Xoài (thêm Sung thành Cầu Sung Dừa Đủ Xài).",
    details: "Miền Nam thường kiêng bày chuối (chúi nhủi), cam quýt (quýt làm cam chịu), lê (lê lết) trên mâm ngũ quả Tết, đồng thời thường đặt thêm cặp dưa hấu vỏ xanh ruột đỏ hai bên bàn thờ để cầu may mắn.",
    tags: "Tết, Ngũ quả, Miền Nam, Cầu Dừa Đủ Xài",
  },
  {
    slug: "nghi-le-bao-sai-ban-tho",
    topic: "Thờ Cúng",
    title: "Nghi thức Bao Sái (lau dọn) bàn thờ và tỉa chân nhang cuối năm",
    region: "BAC",
    summary: "Thực hiện sau lễ Ông Công Ông Táo (23 tháng Chạp), dùng nước ngũ vị hương ấm lau sạch tượng, bài vị, tránh xê dịch bát hương.",
    details: "Trước khi bao sái phải thắp 1 nén hương xin phép Thần linh và Gia tiên. Dùng khăn mới sạch thấm nước nấu từ 5 loại thảo mộc (quế, hồi, đinh hương, gỗ vang, bạch đàn hoặc lá bưởi). Khi tỉa chân nhang giữ lại số lẻ (3, 5 hoặc 7 chân đẹp nhất), phần chân nhang cũ đem hóa tro sạch thả xuống sông hoặc bón gốc cây.",
    tags: "Bao sái, Bàn thờ, Thờ cúng, Tháng Chạp",
  },
  {
    slug: "le-cao-gio-tien-thuong",
    topic: "Giỗ Chạp",
    title: "Tục làm Lễ Cáo Giỗ (Tiên Thường) trước ngày Chính Kỵ",
    region: "TRUNG",
    summary: "Trước ngày giỗ chính 1 ngày, gia chủ làm lễ nhỏ kính cáo Thổ Công cho phép hương linh người quá cố về dự giỗ cùng con cháu.",
    details: "Theo Thọ Mai Gia Lễ, lễ Tiên Thường giúp gia tiên được phép về nhà sum họp trước một ngày và cũng là dịp con cháu chuẩn bị chu đáo mọi lễ vật, dọn dẹp nhà cửa đón họ hàng nội ngoại về tụ hội.",
    tags: "Giỗ chạp, Tiên Thường, Thọ Mai Gia Lễ",
  },
  {
    slug: "tuc-xong-dat-dau-nam",
    topic: "Khai Xuân",
    title: "Tục Xông Đất đầu năm mới đón cát khí",
    region: "NAM",
    summary: "Người đầu tiên bước vào nhà sau thời khắc Giao Thừa mang ý nghĩa khởi đầu vận khí cả năm cho gia chủ.",
    details: "Gia chủ thường chọn người có tính tình xởi lởi, gia đạo êm ấm, làm ăn phát đạt và có Thiên Can – Địa Chi tương hợp (Tam Hợp hoặc Lục Hợp) với tuổi gia chủ và năm mới, tránh Tứ Hành Xung. Người xông đất thường mang phong bao lì xì đỏ và lời chúc tốt lành.",
    tags: "Xông đất, Khai xuân, Tam Hợp",
  },
];

const HOUSEHOLD_TIPS = [
  { category: "Thờ cúng & Phong thủy", title: "Cách chọn hoa tươi lâu trên bàn thờ", content: "Cắt vát gốc hoa cúc/huệ dưới vòi nước, thả 1 viên vitamin B1 hoặc vài giọt nước cốt chanh vào bình để giữ hoa tươi 7–10 ngày mà không có mùi." },
  { category: "Thờ cúng & Phong thủy", title: "Nấu nước ngũ vị bao sái bàn thờ thơm ấm", content: "Đun sôi 1.5 lít nước với vỏ bưởi, sả đập dập, vài lát gừng và thanh quế nhỏ trong 10 phút rồi để ấm. Dùng khăn riêng sạch lau bàn thờ giúp tẩy uế và lưu hương dễ chịu." },
  { category: "Bếp núc & Mâm cỗ", title: "Luộc gà cúng da vàng bóng không bị nứt", content: "Cho gà vào nồi nước lạnh ngập mình kèm 1 củ gừng đập dập và vài hạt muối; đun sôi liu riu 10 phút rồi tắt bếp ngâm thêm 15 phút. Vớt ra nhúng nước đá lạnh rồi phết nhẹ mỡ gà pha chút bột nghệ." },
  { category: "Bếp núc & Mâm cỗ", title: "Đồ xôi gấc đỏ đẹp, dẻo thơm lâu", content: "Ngâm nếp cái hoa vàng 6–8 tiếng, đánh ruột gấc với 1 thìa rượu trắng để lên màu đỏ tươi. Đồ 2 lửa, trước khi bắc ra trộn thêm chút dầu ăn và đường để hạt xôi căng bóng." },
  { category: "Dưỡng sinh theo Tiết khí", title: "Giữ ấm đúng cách mùa Đông (Tiết Đại Tuyết – Đông Chí)", content: "Giữ ấm vùng cổ, gáy và lòng bàn chân; ngâm chân nước gừng muối ấm 15 phút trước khi ngủ giúp lưu thông khí huyết và ngủ sâu giấc." },
  { category: "Dưỡng sinh theo Tiết khí", title: "Giải nhiệt mùa Hạ (Tiết Tiểu Thử – Đại Thử)", content: "Uống nước đậu đen rang, nước sắn dây hoặc trà hoa cúc thanh nhiệt; tránh tắm nước quá lạnh ngay sau khi đi nắng về." },
  { category: "Thờ cúng & Phong thủy", title: "Cách bốc lại và nạp cốt Thất Bảo cho bát hương", content: "Dùng tro rơm nếp sạch rây mịn (không dùng cát), đặt bộ Thất Bảo (vàng lá, bạc lá, ngọc, mã não, xà cừ, san hô, hổ phách) bọc giấy trang kim dưới đáy bát hương rồi mới đổ tro và lau sạch miệng bát hương bằng nước ngũ vị." },
  { category: "Thờ cúng & Phong thủy", title: "Bố trí bàn thờ Thần Tài – Ông Địa đúng chuẩn", content: "Tựa lưng vững chắc vào tường, nhìn từ ngoài vào Thần Tài bên trái – Ông Địa bên phải, giữa là 3 hũ gạo-muối-nước, trước bát hương đặt khay 5 chén nước xếp hình chữ Nhất hoặc chữ Thập." },
  { category: "Gia đình & Đời sống", title: "Khử mùi ẩm mốc trong nhà mùa nồm ẩm miền Bắc", content: "Đóng kín cửa khi trời nồm, lau sàn bằng giẻ khô vắt kiệt, đặt vài bát nhỏ vôi sống hoặc than hoạt tính ở góc phòng giúp hút ẩm tự nhiên rất hiệu quả." },
  { category: "Gia đình & Đời sống", title: "Giữ chuối xanh trên mâm ngũ quả chín đều đẹp mắt", content: "Chọn nải chuối quả căng tròn, còn râu, rửa nhẹ nhàng rồi lau thật khô. Đặt nơi thoáng mát tránh ánh nắng trực tiếp và không đặt sát hương nến nóng." },
  { category: "Bếp núc & Mâm cỗ", title: "Nấu nước dùng phở / canh măng trong veo thơm ngọt", content: "Chần xương qua nước sôi 3 phút rồi rửa sạch bọt bẩn; khi ninh mở vung để lửa liu riu và cho thêm 1 củ hành tây nướng cùng gừng đập dập." },
  { category: "Sức khỏe cổ truyền", title: "Trà gừng mật ong buổi sáng ấm tỳ vị", content: "3 lát gừng tươi hãm với nước nóng 80°C và 1 thìa mật ong uống vào buổi sáng giúp ấm bụng, tăng đề kháng (tránh uống gừng vào tối muộn)." },
];

async function main() {
  console.log("Seeding Lịch Việt & Gia Lễ database...");

  // 1. Seed Prayer Categories & Prayers
  for (const cat of PRAYER_CATEGORIES) {
    await prisma.prayerCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  const allCats = await prisma.prayerCategory.findMany();
  const catBySlug = new Map(allCats.map((c) => [c.slug, c.id]));

  for (let i = 0; i < PRAYERS.length; i++) {
    const p = PRAYERS[i];
    const categoryId = catBySlug.get(p.categorySlug);
    if (!categoryId) continue;
    await prisma.prayer.upsert({
      where: { slug: p.slug },
      update: {
        categoryId,
        title: p.title,
        meaning: p.meaning,
        offerings: p.offerings,
        content: p.content,
        couplets: p.couplets,
        regionNote: p.regionNote,
        sortOrder: i + 1,
      },
      create: {
        categoryId,
        slug: p.slug,
        title: p.title,
        meaning: p.meaning,
        offerings: p.offerings,
        content: p.content,
        couplets: p.couplets,
        regionNote: p.regionNote,
        sortOrder: i + 1,
      },
    });
  }

  // 2. Seed Folk Customs
  for (const c of FOLK_CUSTOMS) {
    await prisma.folkCustom.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
  }

  // 3. Seed Household Tips (idempotent check)
  const existingTips = await prisma.householdTip.count();
  if (existingTips === 0) {
    await prisma.householdTip.createMany({ data: HOUSEHOLD_TIPS });
  }

  // 4. Seed Default Guest Profile
  await prisma.hostProfile.upsert({
    where: { guestKey: "default-guest" },
    update: {},
    create: {
      guestKey: "default-guest",
      ownerName: "Nguyễn Văn An",
      spouseName: "Trần Thị Bình",
      birthYear: 1991,
      gender: "MALE",
      region: "TRUNG",
      roleInFamily: "Gia chủ",
      address: "Phường Dịch Vọng, Quận Cầu Giấy, TP. Hà Nội",
      uiSkin: "traditional",
      fontScale: 1.0,
    },
  });

  // 5. Seed Sample Notes for default-guest
  const existingNotes = await prisma.note.count({ where: { guestKey: "default-guest" } });
  if (existingNotes === 0) {
    const today = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const d1 = new Date(today.getTime() + 2 * 86400000);
    const d2 = new Date(today.getTime() + 5 * 86400000);

    await prisma.note.createMany({
      data: [
        {
          guestKey: "default-guest",
          title: "Cúng Rằm & thắp hương Gia Tiên",
          content: "Mua hoa cúc vàng, trái cây ngũ quả và trầu cau từ sáng sớm.",
          category: "Tâm linh",
          dateType: "LUNAR",
          solarDate: fmt(d1),
          lunarDay: 15,
          lunarMonth: 11,
          isRecurring: true,
          priority: "HIGH",
        },
        {
          guestKey: "default-guest",
          title: "Thanh toán tiền điện, nước & Internet",
          content: "Kiểm tra hóa đơn định kỳ hàng tháng.",
          category: "Gia đình",
          dateType: "SOLAR",
          solarDate: fmt(d2),
          isRecurring: true,
          priority: "NORMAL",
        },
      ],
    });
  }

  // 6. Seed Sample Memorial Events (Sổ Giỗ)
  const existingMemorials = await prisma.memorialEvent.count({ where: { guestKey: "default-guest" } });
  if (existingMemorials === 0) {
    await prisma.memorialEvent.createMany({
      data: [
        {
          guestKey: "default-guest",
          branchLabel: "Bên Nội",
          eventName: "Giỗ Cụ Ông Nội",
          deceasedTitle: "Cụ Ông",
          deceasedName: "Nguyễn Đức Minh",
          lunarDay: 18,
          lunarMonth: 11,
          deathYear: 2005,
          notes: "Con cháu tập trung tại nhà thờ họ Chi Trưởng từ 9h sáng.",
        },
        {
          guestKey: "default-guest",
          branchLabel: "Bên Nội",
          eventName: "Giỗ Cụ Bà Nội",
          deceasedTitle: "Cụ Bà",
          deceasedName: "Lê Thị Hoa",
          lunarDay: 9,
          lunarMonth: 12,
          deathYear: 2012,
          notes: "Chuẩn bị mâm cơm mặn, bánh chưng và chè kho.",
        },
        {
          guestKey: "default-guest",
          branchLabel: "Bên Ngoại",
          eventName: "Giỗ Ông Ngoại",
          deceasedTitle: "Ông Ngoại",
          deceasedName: "Trần Văn Hùng",
          lunarDay: 12,
          lunarMonth: 1,
          deathYear: 2018,
          notes: "Báo trước cho các cậu, dì trước 5 ngày.",
        },
      ],
    });
  }

  // 7. Seed Sample 3-Generation Family Tree (Cây Gia Phả)
  const existingFamily = await prisma.familyMember.count({ where: { guestKey: "default-guest" } });
  if (existingFamily === 0) {
    const rootNoi = await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NOI",
        generation: 1,
        fullName: "Nguyễn Đức Minh",
        courtesyName: "Húy Phúc An",
        gender: "MALE",
        birthYear: 1928,
        deathYear: 2005,
        isAlive: false,
        roleTitle: "Thủy Tổ Đời 1",
        branchName: "Chi Trưởng",
        spouseName: "Lê Thị Hoa (1932–2012)",
        address: "Làng Cổ Nhuế, Bắc Từ Liêm, Hà Nội",
      },
    });

    const gen2a = await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NOI",
        generation: 2,
        fullName: "Nguyễn Văn Thành",
        gender: "MALE",
        birthYear: 1960,
        isAlive: true,
        roleTitle: "Trưởng Nam",
        branchName: "Chi Trưởng",
        parentId: rootNoi.id,
        spouseName: "Phạm Thị Lan (1963)",
        phone: "0912345678",
        address: "Cầu Giấy, Hà Nội",
      },
    });

    await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NOI",
        generation: 2,
        fullName: "Nguyễn Thị Mai",
        gender: "FEMALE",
        birthYear: 1965,
        isAlive: true,
        roleTitle: "Con Gái Thứ Hai",
        branchName: "Chi Thứ",
        parentId: rootNoi.id,
        spouseName: "Hoàng Văn Dũng",
        phone: "0987654321",
        address: "TP. Đà Nẵng",
      },
    });

    await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NOI",
        generation: 3,
        fullName: "Nguyễn Văn An",
        gender: "MALE",
        birthYear: 1991,
        isAlive: true,
        roleTitle: "Đích Tôn (Gia Chủ)",
        branchName: "Chi Trưởng",
        parentId: gen2a.id,
        spouseName: "Trần Thị Bình (1993)",
        phone: "0901234567",
        address: "Dịch Vọng, Cầu Giấy, Hà Nội",
      },
    });

    await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NOI",
        generation: 3,
        fullName: "Nguyễn Thị Thảo",
        gender: "FEMALE",
        birthYear: 1995,
        isAlive: true,
        roleTitle: "Con Gái Út",
        branchName: "Chi Trưởng",
        parentId: gen2a.id,
        phone: "0909876543",
        address: "Thanh Xuân, Hà Nội",
      },
    });

    const rootNgoai = await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NGOAI",
        generation: 1,
        fullName: "Trần Văn Hùng",
        gender: "MALE",
        birthYear: 1938,
        deathYear: 2018,
        isAlive: false,
        roleTitle: "Ông Ngoại",
        branchName: "Bên Ngoại",
        spouseName: "Đỗ Thị Tâm (1941)",
        address: "TP. Huế",
      },
    });

    await prisma.familyMember.create({
      data: {
        guestKey: "default-guest",
        treeSide: "NGOAI",
        generation: 2,
        fullName: "Trần Thị Bình",
        gender: "FEMALE",
        birthYear: 1993,
        isAlive: true,
        roleTitle: "Con Gái",
        branchName: "Bên Ngoại",
        parentId: rootNgoai.id,
        spouseName: "Nguyễn Văn An",
        address: "Cầu Giấy, Hà Nội",
      },
    });
  }

  // 8. Seed Sample Gift Ledger Entries (Sổ Hiếu Hỷ & Lì Xì)
  const existingLedger = await prisma.giftLedgerEntry.count({ where: { guestKey: "default-guest" } });
  if (existingLedger === 0) {
    await prisma.giftLedgerEntry.createMany({
      data: [
        {
          guestKey: "default-guest",
          eventType: "CUOI_HOI",
          direction: "GIVEN",
          personName: "Lê Minh Tuấn",
          relation: "Đồng nghiệp",
          amount: 1000000,
          eventDate: "2026-11-20",
          eventTitle: "Đám cưới Tuấn & Hương",
          returned: false,
          notes: "Tổ chức tại Trống Đồng Palace",
        },
        {
          guestKey: "default-guest",
          eventType: "TAN_GIA",
          direction: "RECEIVED",
          personName: "Phạm Quang Huy",
          relation: "Bạn đại học",
          amount: 2000000,
          eventDate: "2026-10-12",
          eventTitle: "Mừng tân gia nhà mới",
          returned: false,
          notes: "Nhớ đáp lễ dịp cưới em gái Huy năm sau",
        },
        {
          guestKey: "default-guest",
          eventType: "LI_XI",
          direction: "GIVEN",
          personName: "Các cháu nội ngoại",
          relation: "Họ hàng",
          amount: 1500000,
          eventDate: "2026-02-17",
          eventTitle: "Lì xì Tết Bính Ngọ",
          returned: true,
        },
      ],
    });
  }

  console.log("Database seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
