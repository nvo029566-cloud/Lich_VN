// Dữ liệu chuẩn cổ truyền cho trang Văn Khấn & Gia Lễ
// Tham khảo chuẩn mực từ: Văn Khấn Cổ Truyền Việt Nam (NXB Văn Hóa Thông Tin),
// Thọ Mai Gia Lễ, Việt Nam Phong Tục (Phan Kế Bính) & Bát Trạch Minh Cảnh.

export type RegionKey = "BAC" | "TRUNG" | "NAM";

// Bảng 12 vị Quan Hành Khiển, Hành Binh Chi Thần & Phán Quan theo 12 Địa Chi (chuẩn Ngọc Hạp Thông Thư)
export interface QuanHanhKhienInfo {
  chi: string;
  hanhKhien: string;
  hanhBinh: string;
  phanQuan: string;
}

export const QUAN_HANH_KHIEN_TABLE: QuanHanhKhienInfo[] = [
  { chi: "Tý", hanhKhien: "Chu Vương Hành Khiển", hanhBinh: "Thiên Ôn Hành Binh Chi Thần", phanQuan: "Lý Tào Phán Quan" },
  { chi: "Sửu", hanhKhien: "Triệu Vương Hành Khiển", hanhBinh: "Tam Thập Lục Thương Hành Binh Chi Thần", phanQuan: "Khúc Tào Phán Quan" },
  { chi: "Dần", hanhKhien: "Ngụy Vương Hành Khiển", hanhBinh: "Mộc Tinh Hành Binh Chi Thần", phanQuan: "Tiêu Tào Phán Quan" },
  { chi: "Mão", hanhKhien: "Trịnh Vương Hành Khiển", hanhBinh: "Thạch Tinh Hành Binh Chi Thần", phanQuan: "Liễu Tào Phán Quan" },
  { chi: "Thìn", hanhKhien: "Sở Vương Hành Khiển", hanhBinh: "Hỏa Tinh Hành Binh Chi Thần", phanQuan: "Biểu Tào Phán Quan" },
  { chi: "Tỵ", hanhKhien: "Ngô Vương Hành Khiển", hanhBinh: "Thiên Hao Hành Binh Chi Thần", phanQuan: "Hứa Tào Phán Quan" },
  { chi: "Ngọ", hanhKhien: "Tần Vương Hành Khiển", hanhBinh: "Thiên Mao Hành Binh Chi Thần", phanQuan: "Ngọc Tào Phán Quan" },
  { chi: "Mùi", hanhKhien: "Tống Vương Hành Khiển", hanhBinh: "Ngũ Đạo Hành Binh Chi Thần", phanQuan: "Lâm Tào Phán Quan" },
  { chi: "Thân", hanhKhien: "Tề Vương Hành Khiển", hanhBinh: "Ngũ Miếu Hành Binh Chi Thần", phanQuan: "Tống Tào Phán Quan" },
  { chi: "Dậu", hanhKhien: "Lỗ Vương Hành Khiển", hanhBinh: "Ngũ Nhạc Hành Binh Chi Thần", phanQuan: "Cự Tào Phán Quan" },
  { chi: "Tuất", hanhKhien: "Việt Vương Hành Khiển", hanhBinh: "Thiên Bá Hành Binh Chi Thần", phanQuan: "Thành Tào Phán Quan" },
  { chi: "Hợi", hanhKhien: "Lưu Vương Hành Khiển", hanhBinh: "Ngũ Ôn Hành Binh Chi Thần", phanQuan: "Nguyễn Tào Phán Quan" },
];

export function getQuanHanhKhienByYear(lunarYear: number): {
  current: QuanHanhKhienInfo;
  previous: QuanHanhKhienInfo;
} {
  // Năm 2020 là Canh Tý -> (2020 - 4) % 12 = 0 (Tý); năm 2026 là Bính Ngọ -> (2026 - 4) % 12 = 6 (Ngọ)
  const curIdx = (((lunarYear - 4) % 12) + 12) % 12;
  const prevIdx = (curIdx + 11) % 12;
  return {
    current: QUAN_HANH_KHIEN_TABLE[curIdx],
    previous: QUAN_HANH_KHIEN_TABLE[prevIdx],
  };
}

export const REGION_SO_STYLES: Record<
  RegionKey,
  {
    label: string;
    shortLabel: string;
    templateName: string;
    bannerHan: string;
    bannerSub: string;
    couplet: string;
  }
> = {
  BAC: {
    label: "Miền Bắc",
    shortLabel: "Miền Bắc",
    templateName: "Hoa Văn Đình Đền Cổ Bắc Bộ • Sơn Son Thếp Vàng (Lưỡng Long Chầu Nhật)",
    bannerHan: "德 流 光",
    bannerSub: "ĐỨC LƯU QUANG • BẮC BỘ CỔ LỄ",
    couplet: "PHÚC ẤM NHI TÔN BÁCH THẾ VINH ❖ ĐỨC THỪA TIÊN TỔ THIÊN NIÊN THỊNH",
  },
  TRUNG: {
    label: "Miền Trung",
    shortLabel: "Miền Trung",
    templateName: "Hoa Văn Cung Đình Cố Đô Huế • Hồi Văn Hoàng Kim (Tứ Linh Tụ Phúc)",
    bannerHan: "福 祿 壽",
    bannerSub: "PHÚC LỘC THỌ • TRUNG BỘ CỔ LỄ",
    couplet: "TỔ CÔNG TÔNG ĐỨC THIÊN NIÊN THỊNH ❖ TỬ HIẾU TÔN HIỀN VẠN ĐẠI VINH",
  },
  NAM: {
    label: "Miền Nam",
    shortLabel: "Miền Nam",
    templateName: "Hoa Văn Gia Định Cổ • Liên Hoa Tịnh Thủy (Phúc Lộc An Khang)",
    bannerHan: "永 言 孝 思",
    bannerSub: "VĨNH NGÔN HIẾU TƯ • NAM BỘ GIA LỄ",
    couplet: "CÂY CÓ CỘI MỚI TRỔ CÀNH XANH LÁ ❖ NƯỚC CÓ NGUỒN MỚI BỂ CẢ SÔNG SÂU",
  },
};

export interface SoKhanTemplate {
  id: string;
  title: string;
  subtitle: string;
  offerings: Record<RegionKey, string[]>;
  bowingRule: string;
  content: string;
}

export const SO_KHAN_TEMPLATES: SoKhanTemplate[] = [
  {
    id: "dong-tho",
    title: "Văn Khấn Lễ Động Thổ (Khởi Công Làm Nhà)",
    subtitle: "Khởi công đào móng, xây dựng dương cơ trụ trạch",
    offerings: {
      BAC: [
        "1 con gà trống tơ luộc nguyên con ngậm bông hoa hồng đỏ + 1 đĩa xôi gấc lớn",
        "1 bát gạo, 1 bát muối trắng, 3 chén nước, 3 chén rượu, 5 lá trầu + 5 quả cau",
        "Mâm ngũ quả (Chuối xanh, bưởi/phật thủ, hồng, quýt), 9 bông hồng đỏ, tiền vàng ngũ phương",
      ],
      TRUNG: [
        "1 con gà trống luộc hoặc bộ tam sên (thịt luộc, tôm luộc, trứng vịt) + đĩa xôi đậu xanh",
        "1 đĩa gạo muối, 3 chén trà, 3 chén rượu trắng, trầu cau têm cánh phượng",
        "Mâm ngũ quả tươi, hoa cúc vàng, 1 bộ quần áo Quan Thần Linh, giấy tiền vàng mã",
      ],
      NAM: [
        "1 bộ Tam Sên (thịt ba rọi luộc, 3 con tôm/cua luộc, 3 trứng vịt luộc) + gà luộc hoặc heo quay",
        "Xôi vò / chè trôi nước, 1 đĩa gạo muối, 3 chung rượu, 3 chung trà, trầu cau",
        "Mâm ngũ quả (Mãng cầu, dừa, đu đủ, xoài, sung), hoa cúc vạn thọ, giấy cúng động thổ",
      ],
    },
    bowingRule:
      "Thắp 3 hoặc 5 nén hương trầm (số lẻ). Khấn trước bàn lễ ngoài trời: Thắp hương xong vái 3 vái, đọc bài khấn, sau đó lạy 4 lạy 3 vái. Đợi hương cháy quá nửa, gia chủ (hoặc người mượn tuổi) tự tay cuốc 5 hoặc 7 nhát đầu tiên tại góc hướng Cát.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy Quan Đương niên {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.
- Con kính lạy các Tôn thần bản xứ cai quản trong khu vực này.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm lễ, quả cau lá trầu, hương hoa trà quả, thắp nén tâm hương dâng lên trước án, có lời thưa rằng:

Hôm nay tín chủ con khởi tạo xây dựng ngôi dương cơ trụ trạch tại địa chỉ: {{address}}, để làm nơi cư ngụ cho gia đình con cháu. Nay chọn được ngày lành tháng tốt, kính cáo chư vị Linh Thần, cúi mong soi xét và cho phép chúng con được tiến hành lễ Động Thổ.

Nhân có lễ vật tịnh tài dâng cúng bày trên linh án, tín chủ con thành tâm kính mời:
- Ngài Kim Niên Đương Cai Thái Tuế Chí Đức Tôn Thần.
- Ngài Bản Cảnh Thành Hoàng Chư Vị Đại Vương.
- Ngài Bản Xứ Thần Linh Thổ Địa.
- Ngài Định Phúc Táo Quân, các Ngài Địa Chúa Long Mạch Tôn Thần và tất cả các vị Thần Linh cai quản trong khu vực này.

Cúi xin các Ngài giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật và độ cho chúng con động thổ khởi công suôn sẻ, thi công an toàn, công trình sớm ngày hoàn mãn, người người đều đặng bình an, vạn sự hanh thông, sở cầu tất ứng, sở nguyện tòng tâm.

Tín chủ con lại kính mời các vị Tiền chủ, Hậu chủ, chư vị Hương linh cư ngụ tại khu vực này, cúi xin cùng về đây thụ hưởng lễ vật, phù hộ độ trì cho công trình thuận lợi, muôn sự tốt lành.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "nhap-trach",
    title: "Văn Khấn Lễ Nhập Trạch (Về Nhà Mới)",
    subtitle: "Cáo yết Thổ Công & Gia Tiên khi dọn vào nơi ở mới",
    offerings: {
      BAC: [
        "Mâm ngũ quả tươi, lọ hoa tươi (hoa cúc vàng hoặc hoa hồng), trầu cau, bánh kẹo",
        "Mâm cơm mặn (gà luộc, xôi gấc, canh măng/canh mọc, giò chả) hoặc mâm cơm chay thanh tịnh",
        "3 hũ gạo – muối – nước tinh khiết, bếp lửa nhỏ (đun ấm nước sôi khai bếp), tiền vàng",
      ],
      TRUNG: [
        "Mâm ngũ quả, hoa cúc tươi, trầu cau têm sẵn, 3 chén trà, 3 chén rượu",
        "Gà luộc nguyên con, đĩa xôi đậu, bánh chưng hoặc bánh tét, canh khổ qua/canh nấm",
        "1 đĩa gạo muối, bếp than/ấm đun nước sôi pha trà dâng Thần Linh & Gia Tiên",
      ],
      NAM: [
        "Mâm ngũ quả (cầu – dừa – đủ – xài – sung), hoa cúc hoặc hoa đồng tiền",
        "Bộ Tam Sên, gà luộc hoặc vịt quay, xôi chè trôi nước (cầu vạn sự trôi chảy)",
        "3 chén nước, 3 chén rượu, 1 đĩa gạo muối, ấm trà nóng pha tại bếp mới",
      ],
    },
    bowingRule:
      "Thắp 3 nén hương tại bàn thờ Thần Linh trước, sau đó thắp hương bàn thờ Gia Tiên. Gia chủ bước vào nhà đầu tiên mang theo bát hương/bài vị, bật sáng đèn và đun ấm nước sôi để kích hoạt sinh khí.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy các ngài Thần linh bản xứ cai quản trong khu vực này.

Tín chủ (chúng) con là: {{ownerName}}
Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm lễ, hương hoa trà quả, thắp nén tâm hương dâng lên trước án.

Tín chủ con hôm nay chọn được ngày lành tháng tốt, kính cẩn làm lễ Nhập Trạch dọn về ngôi nhà mới tại địa chỉ: {{address}}.
Chúng con kính cáo chư vị Tôn thần Bản gia Thổ công, Táo phủ Thần quân, Ngũ phương Ngũ thổ Phúc đức Chính thần, cúi xin các Ngài chứng giám lòng thành, cho phép gia đình chúng con được an cư lạc nghiệp tại nơi đây, và xin rước chân linh Gia Tiên nội ngoại về ngự tại bàn thờ mới.

Cúi xin các Ngài phù hộ độ trì cho toàn gia chúng con từ nay về sau: Gia đạo hưng long, trên thuận dưới hòa, thân tâm an lạc, tài lộc vượng tiến, vạn sự cát tường như ý.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "mung-1-ram",
    title: "Văn Khấn Ngày Mùng 1 & Rằm Hàng Tháng (Thổ Công & Gia Tiên)",
    subtitle: "Lễ Sóc Vọng tưởng nhớ Tổ tiên và tạ ơn Thần Linh bản gia",
    offerings: {
      BAC: [
        "Hương thơm, hoa tươi (hoa cúc vàng, hoa huệ trắng hoặc hoa sen), 1 đĩa trầu cau",
        "Đĩa ngũ quả tươi theo mùa, 3 chén nước sạch (hoặc trà sen), bánh kẹo / phẩm oản",
        "Có thể kèm mâm cơm chay hoặc xôi giò tùy tâm gia chủ",
      ],
      TRUNG: [
        "Hoa cúc vàng hoặc hoa huệ, 1 đĩa trái cây tươi, trầu cau, bánh in / bánh ít",
        "3 chén nước lọc hoặc trà nóng, đèn nến sáng trang nghiêm",
        "Mâm cơm gia đình thanh đạm hoặc chè xôi vào ngày Rằm lớn",
      ],
      NAM: [
        "Hoa cúc vạn thọ / hoa huệ trắng, đĩa trái cây tươi 5 loại, trà sen hoặc nước lọc",
        "Xôi chè (chè trôi nước / chè đậu trắng) hoặc bánh trái thanh tịnh",
        "Hương trầm sạch, đèn dầu / nến bơ thắp sáng bàn thờ",
      ],
    },
    bowingRule:
      "Thắp 1 hoặc 3 nén hương (số lẻ). Trước khi khấn vái 3 vái, đọc bài khấn rõ ràng thành tâm, đọc xong lạy 4 lạy 3 vái. Nên cúng vào buổi sáng hoặc trước 19h tối.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
- Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Thúc Bá Đệ Huynh, Cô Di Tỷ Muội họ nội họ ngoại.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con nhờ ơn đức trời đất, chư vị Tôn thần, cù lao Tiên tổ, thành tâm sắm lễ, hương hoa trà quả, thắp nén tâm hương dâng lên trước án.

Chúng con kính mời ngài Bản gia Đông Trù Tư Mệnh Táo Phủ Thần Quân, ngài Bản gia Thổ Địa Long Mạch Tôn Thần, ngài Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần, cùng toàn thể chư vị Hương linh Gia Tiên nội ngoại, cúi xin thương xót con cháu, giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Phù hộ độ trì cho toàn gia chúng con luôn được mạnh khỏe bình an, công việc hanh thông, tài lộc dồi dào, con cháu hiếu thảo học hành tấn tới, gia đạo hưng long thịnh vượng, vạn sự cát tường.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "khai-truong",
    title: "Văn Khấn Lễ Khai Trương Cửa Hàng & Công Ty",
    subtitle: "Khai lộc đầu năm, mở hàng kinh doanh buôn may bán đắt",
    offerings: {
      BAC: [
        "1 con gà trống luộc hoặc đầu heo/heo sữa quay, đĩa xôi gấc, bánh chưng",
        "Lọ hoa đồng tiền hoặc hoa cúc vàng, mâm ngũ quả, 3 chén trà, 3 chén rượu, 3 chén nước",
        "1 đĩa gạo muối, 1 đĩa trầu cau, bộ vàng mã khai trương",
      ],
      TRUNG: [
        "Gà luộc nguyên con, đĩa xôi đậu, bánh kẹo, hoa đồng tiền / hoa ly",
        "Mâm ngũ quả, 3 chén trà, 3 chén rượu, trầu cau têm sẵn, gạo muối",
        "Giấy tiền vàng bạc cúng Thần Linh Thổ Địa khai trương",
      ],
      NAM: [
        "Heo quay hoặc gà luộc, bộ Tam Sên, 3 chén xôi, 3 chén chè trôi nước",
        "Mâm ngũ quả (cầu – dừa – đủ – xài – sung), hoa đồng tiền đỏ/vàng",
        "3 chung rượu, 3 chung trà, gạo muối, giấy cúng khai trương",
      ],
    },
    bowingRule:
      "Bày bàn lễ hướng ra cửa chính (đón hướng Tài Thần/Hỷ Thần). Thắp 3 nén hương, vái 3 vái rồi đọc văn khấn; sau đó lạy 4 lạy 3 vái. Hương tàn mới hóa vàng và mời người hợp tuổi mở hàng.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Quan Đương niên Hành khiển Thái Tuế đức Tôn thần.
- Con kính lạy các ngài Bản cảnh Thành Hoàng chư vị Đại Vương.
- Con kính lạy các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Tài Thần, Định Phúc Táo Quân, chư vị Tôn thần.
- Con kính lạy các Thần linh cai quản trong khu vực này.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại / Địa điểm kinh doanh: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm sửa lễ vật, quả cau lá trầu, hương hoa trà quả, thắp nén tâm hương dâng lên trước án, lòng thành tâu rằng:

Tín chủ con nay chọn được ngày lành tháng tốt, kính cẩn làm lễ Khai Trương cửa hàng / cơ sở kinh doanh tại địa chỉ trên. Kính mời chư vị Tôn thần, Thần Tài, Thổ Địa, Tiền chủ Hậu chủ giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Cúi xin các Ngài phù hộ độ trì cho chúng con khai trương hồng phát, buôn may bán đắt, khách hàng tấp nập, đối tác tin yêu, bốn mùa không hạn ách nào xâm, tám tiết có điềm lành tiếp ứng, tài lộc dồi dào, vạn sự hanh thông.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "ong-cong-ong-tao",
    title: "Văn Khấn Cúng Ông Công Ông Táo (23 Tháng Chạp)",
    subtitle: "Tiễn Táo Quân chầu Trời báo cáo việc gia đạo cuối năm",
    offerings: {
      BAC: [
        "3 bộ mũ áo hia Táo Quân (2 ông 1 bà), 3 con cá chép sống khỏe thả trong chậu nước sạch",
        "Mâm cơm mặn truyền thống (gà luộc, xôi gấc, giò lụa, nem rán, canh măng miến)",
        "Hoa cúc vàng, ngũ quả, trầu cau, rượu trắng, trà sen, tiền vàng",
      ],
      TRUNG: [
        "1 con ngựa giấy có yên cương đầy đủ, 3 bộ mũ áo Táo Quân, vàng mã",
        "Mâm cơm cúng truyền thống (thịt luộc, cá thu/cá ngừ kho, xôi, chè)",
        "Hoa cúc, trái cây tươi, trầu cau, trà rượu",
      ],
      NAM: [
        "Bộ tranh giấy 'Cò bay ngựa chạy', mũ áo Táo Quân, đĩa kẹo thèo lèo (mè xửng, kẹo đậu phộng)",
        "Mâm cơm mặn hoặc gà luộc, chè trôi nước, xôi gấc, mâm ngũ quả",
        "Hoa cúc vạn thọ, 3 chung trà, 3 chung rượu, trầu cau",
      ],
    },
    bowingRule:
      "Nên hoàn thành lễ cúng trước 12h trưa ngày 23 tháng Chạp (tốt nhất vào sáng 23). Thắp 3 nén hương, khấn xong đợi hết tuần hương thì hóa vàng và mang cá chép đi phóng sinh nhẹ nhàng tại ao hồ sạch.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ chúng con thành tâm sắp sửa hương hoa phẩm vật, xiêm hài áo mũ, kính dâng Tôn thần. Thắp nén tâm hương tín chủ con thành tâm kính bái.

Chúng con kính mời ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân hiển linh trước án hưởng thụ lễ vật.
Cúi xin Tôn thần gia ân xá tội cho mọi lỗi lầm trong năm qua gia chủ chúng con sai phạm. Xin Tôn thần ban phước lộc, phù hộ toàn gia chúng con, trai gái, già trẻ sức khỏe dồi dào, an khang thịnh vượng, vạn sự tốt lành.

Chúng con lễ bạc tâm thành, kính lễ cầu xin, mong Tôn thần phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "giao-thua-ngoai-troi",
    title: "Văn Khấn Giao Thừa Ngoài Trời (Lễ Trừ Tịch)",
    subtitle: "Tiễn Quan Hành Khiển năm cũ, đón Quan Hành Khiển năm mới",
    offerings: {
      BAC: [
        "1 con gà trống hoa luộc nguyên con ngậm hoa hồng đỏ, 1 đĩa xôi gấc, 1 chiếc bánh chưng xanh",
        "Mâm ngũ quả, hoa tươi, trầu cau, rượu trắng, trà, 1 bát gạo, 1 bát muối",
        "Bộ mũ áo Quan Đương Niên, 2 cây đèn/nến sáng đặt trên bàn trang trọng ngoài sân",
      ],
      TRUNG: [
        "Gà trống luộc, bánh tét, xôi đậu, trầu cau, hoa cúc vàng, ngũ quả",
        "3 chén trà, 3 chén rượu, đèn nến, bộ giấy áo Quan Hành Khiển",
        "Đặt bàn cúng hướng ra cửa chính hoặc sân thoáng sạch sẽ",
      ],
      NAM: [
        "Gà luộc hoặc thủ heo luộc, bánh tét, xôi chè, dưa hấu đỏ",
        "Mâm ngũ quả (cầu – dừa – đủ – xài – sung), hoa mai/hoa cúc, 3 chung rượu, 3 chung trà",
        "Bàn lễ đặt trước sân nhà đúng thời khắc 00h00 (giờ Tý)",
      ],
    },
    bowingRule:
      "Cúng đúng thời khắc Giao Thừa (00h00 giờ Tý). Thắp 3 nén hương, vái 3 vái, đọc văn khấn rồi lạy 4 lạy 3 vái. Sau khi cúng ngoài trời xong mới vào cúng Giao Thừa trong nhà.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con kính lạy Đức Đương Lai Hạ Sanh Di Lặc Tôn Phật.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Cựu niên Đương cai {{cuuQuanHanhKhien}}, {{cuuHanhBinh}}, {{cuuPhanQuan}}.
- Con kính lạy ngài Đương niên Thái Tuế chí đức Tôn thần, {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.
- Con kính lạy các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Táo Quân, chư vị Tôn thần.

Nay là phút Giao Thừa giữa năm cũ {{prevYearCanChi}} và năm mới {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Phút thiêng liêng Giao Thừa vừa tới, năm cũ qua đi, đón mừng năm mới, tam dương khai thái, vạn tượng canh tân. Nay ngài Thái Tuế Tôn thần vâng lệnh Thượng Đế giám sát vạn dân, bảo hộ sinh linh, tảo trừ yêu nghiệt. Quan cũ về triều để khuyết lưu phúc lưu ân; Quan mới xuống thay, thể đức hiếu sinh, ban tài tiếp lộc.

Nhân buổi tân xuân, tín chủ chúng con thành tâm sắm biện hương hoa phẩm vật, nghi lễ cung trần, dâng lên trước án, cúng dâng Phật Thánh, dâng hiến Tôn thần, đốt nén tâm hương dốc lòng bái thỉnh.

Chúng con kính mời các Ngài giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho toàn gia chúng con năm mới an khang thịnh vượng, vạn sự tốt lành, bốn mùa bình an, tám tiết cát tường.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "than-tai",
    title: "Văn Khấn Thần Tài – Thổ Địa (Mùng 10 & Hàng Tháng)",
    subtitle: "Cầu tài lộc hanh thông, chiêu tài tiến bảo cho gia trạch & cửa hàng",
    offerings: {
      BAC: [
        "Hoa cúc vàng hoặc hoa đồng tiền, mâm ngũ quả, 5 chén nước sạch, 3 chén rượu",
        "Ngày vía Thần Tài (Mùng 10 tháng Giêng): thêm gà luộc hoặc thịt quay, xôi gấc, bộ Tam Sên",
        "1 đĩa bánh kẹo, trầu cau, tiền vàng Thần Tài",
      ],
      TRUNG: [
        "Hoa tươi, trái cây 5 loại, 5 chén nước lọc, đĩa bánh kẹo, trầu cau",
        "Ngày vía Thần Tài: thêm thịt heo quay, bánh hỏi, bộ Tam Sên",
        "Nhang thơm, đèn nến sạch sẽ",
      ],
      NAM: [
        "Bộ Tam Sên (thịt luộc, tôm luộc, trứng vịt), cá lóc nướng trui nguyên con (ngày Mùng 10)",
        "Hoa cúc vạn thọ / hoa đồng tiền, mâm ngũ quả, 5 chung nước, 1 ly cà phê đen hoặc trà",
        "Bánh bao hoặc bánh tổ, giấy tiền Thần Tài",
      ],
    },
    bowingRule:
      "Lau dọn bàn thờ sạch sẽ bằng nước lá bưởi hoặc nước gừng ấm trước khi cúng. Thắp 3 hoặc 5 nén hương (số lẻ), đọc văn khấn thành tâm rồi lạy 4 lạy 3 vái.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Kính lạy ngài Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.
- Con kính lạy ngài Thần Tài vị tiền.
- Con kính lạy các ngài Thần linh, Thổ địa cai quản trong xứ này.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ thành tâm sửa biện hương hoa, lễ vật, kim ngân, trà quả và các thứ cúng dâng, bày ra trước án kính mời ngài Thần Tài vị tiền.

Cúi xin Thần Tài thương xót tín chủ, giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho tín chủ an ninh khang thái, vạn sự tốt lành, gia đạo hưng long thịnh vượng, lộc tài tăng tiến, tâm đạo mở mang, sở cầu tất ứng, sở nguyện tòng tâm.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "cung-gio",
    title: "Văn Khấn Ngày Giỗ (Lễ Chính Kỵ Gia Tiên)",
    subtitle: "Tưởng niệm ngày húy nhật ông bà cha mẹ, tỏ lòng hiếu kính",
    offerings: {
      BAC: [
        "Mâm cơm cúng truyền thống đầy đặn (gà luộc, xôi, giò, nem, canh măng/bóng, xào)",
        "Hoa cúc vàng hoặc hoa huệ trắng, mâm ngũ quả, trầu cau, rượu trắng, trà nóng",
        "Vàng mã, quần áo giấy dâng hương linh người quá cố",
      ],
      TRUNG: [
        "Mâm cơm gia đình chuẩn vị (thịt kho, ram cuốn, nem chả, canh chua/canh khổ qua, xôi chè)",
        "Hoa tươi, trái cây, trầu cau, 3 chén trà, 3 chén rượu",
        "Bánh ít, bánh in, giấy tiền vàng bạc",
      ],
      NAM: [
        "Mâm cơm giỗ Nam Bộ (thịt kho hột vịt, canh khổ qua nhồi thịt, gỏi ngó sen, chả giò)",
        "Bánh tét, chè đậu trắng hoặc xôi vò, mâm ngũ quả, hoa cúc / hoa huệ",
        "Trà nóng, rượu trắng, trầu cau",
      ],
    },
    bowingRule:
      "Thắp hương bàn thờ Thổ Công xin phép trước, sau đó thắp 3 nén hương tại bàn thờ Gia Tiên. Đọc văn khấn trang nghiêm, thành kính, xong lạy 4 lạy 3 vái.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
- Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Chính ngày húy nhật (ngày giỗ) của hương linh gia tiên. Năm qua tháng lại, vừa đến ngày giỗ, nhớ công ơn sinh thành dưỡng dục sâu dày như trời biển, tín chủ chúng con cùng toàn thể con cháu thành tâm sắm lễ vật, hương hoa trà quả, mâm cơm thanh đạm dâng lên trước linh án.

Kính mời hương linh người quá cố cùng chư vị Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội nội ngoại đồng lai phối hưởng, chứng giám lòng hiếu thảo của con cháu.

Cúi xin Tổ tiên phù hộ độ trì cho toàn gia chúng con luôn mạnh khỏe, bình an, trên thuận dưới hòa, con cháu thảo hiền, gia đạo hưng thịnh, vạn sự cát tường.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
];

// Bổ sung các bài văn khấn chuẩn (đặc biệt bộ 9 sao Cửu Diệu & các lễ tiết lớn) để kho 88 bài thật đầy đủ
export interface SupplementalPrayer {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  meaning: string;
  offerings: string;
  couplets: string;
  regionNote: string;
  content: string;
}

const CUU_DIEU_INTRO = `Người xưa cho rằng: mỗi người vào mỗi năm có một ngôi sao chiếu mệnh, tất cả có 9 ngôi sao, cứ 9 năm lại luân phiên trở lại. Cùng một tuổi, cùng một năm đàn ông và đàn bà lại có sao chiếu mệnh khác nhau. Trong 9 ngôi sao có sao tốt, có sao xấu, năm nào sao xấu chiếu mệnh con người sẽ gặp phải chuyện không may, ốm đau, bệnh tật... gọi là vận hạn. Để giảm nhẹ vận hạn người xưa thường làm lễ cúng dâng sao giải hạn vào đầu năm (là tốt nhất) hoặc hàng tháng tại chùa hay tại nhà ở ngoài trời với mục đích cầu xin Thần Sao phù hộ cho bản thân, con cháu, gia đình đều được khoẻ mạnh, bình an, vạn sự tốt lành, may mắn, thành đạt và thịnh vượng. Theo quan niệm dân gian thì 9 ngôi sao chiếu mệnh chỉ xuất hiện vào những ngày nhất định trong tháng, từ đó hình thành tục dâng sao giải hạn vào các ngày như sau:

• Sao Thái Dương: Ngày 27 hàng tháng (21h–23h, hướng Chính Đông, 12 ngọn nến, bài vị giấy vàng)
• Sao Thái Âm: Ngày 26 hàng tháng (19h–21h, hướng Chính Tây, 7 ngọn nến, bài vị giấy vàng)
• Sao Mộc Đức: Ngày 25 hàng tháng (19h–21h, hướng Chính Đông, 20 ngọn nến, bài vị giấy xanh)
• Sao Vân Hán: Ngày 29 hàng tháng (21h–23h, hướng Chính Nam, 15 ngọn nến, bài vị giấy đỏ)
• Sao Thổ Tú: Ngày 19 hàng tháng (19h–21h, hướng Chính Tây, 5 ngọn nến, bài vị giấy vàng)
• Sao Thái Bạch: Ngày 15 hàng tháng (19h–21h, hướng Chính Tây, 8 ngọn nến, bài vị giấy trắng)
• Sao Thủy Diệu: Ngày 21 hàng tháng (19h–21h, hướng Chính Bắc, 7 ngọn nến, bài vị giấy đen/xanh đen)
• Sao La Hầu: Ngày mùng 8 hàng tháng (21h–23h, hướng Chính Bắc, 9 ngọn nến, bài vị giấy vàng)
• Sao Kế Đô: Ngày 18 hàng tháng (21h–23h, hướng Chính Tây, 20 ngọn nến, bài vị giấy vàng)`;

export const SUPPLEMENTAL_PRAYERS: SupplementalPrayer[] = [
  {
    id: "sup-sao-thai-duong",
    slug: "van-khan-giai-han-sao-thai-duong",
    title: "Văn khấn giải hạn sao Thái Dương (Ngày 27 ÂL)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning: CUU_DIEU_INTRO,
    offerings: "12 ngọn nến (xếp theo sơ đồ chòm sao), bài vị giấy vàng ghi «Nhật Cung Thái Dương Thiên Tử Tinh Quân Vị Tiền», hương hoa, ngũ quả, 36 đồng tiền vàng, trầu cau, nước sạch. Hành lễ quay về hướng Chính Đông lúc 21h–23h ngày 27 Âm lịch.",
    couplets: "Nhật chiếu trung thiên quang vạn vật — Phúc lai gia trạch khánh thiên xuân",
    regionNote: "Sao Thái Dương là cát tinh hành Hỏa, cực tốt với nam giới; nữ giới nên cúng cầu an vào tháng 6 và tháng 10 Âm lịch.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.
- Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế.
- Con kính lạy ngài Tả Nam Tào Lục Ty Duyên Thọ Tinh quân.
- Con kính lạy Đức Hữu Bắc Đẩu cửu hàm Giải ách Tinh quân.
- Con kính lạy Đức Nhật cung Thái Dương Thiên tử Tinh quân.
- Con kính lạy Đức Thượng Thanh Bản mệnh Nguyên Thần Chân quân.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm lễ, hương hoa trà quả, đốt nén tâm hương, thiết lập linh án tại gia, quay về hướng Chính Đông làm lễ nghênh sao, giải hạn sao Thái Dương chiếu mệnh.

Cúi mong chư vị chấp kỳ lễ bạc, phù hộ độ trì giải trừ vận hạn, ban phúc tăng duyên, cho chúng con thân mệnh bình an, tai qua nạn khỏi, công danh thăng tiến, tài lộc hưng vượng, gia đạo thuận hòa, mọi điều tốt lành như ý.

Tín chủ lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-sao-la-hau",
    slug: "van-khan-giai-han-sao-la-hau",
    title: "Văn khấn giải hạn sao La Hầu (Mùng 8 ÂL)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning: "Sao La Hầu thuộc hành Kim, là hung tinh chủ về khẩu thiệt, thị phi, bệnh về mắt và tai, kỵ nhất tháng Giêng và tháng 7 Âm lịch. Cúng giải hạn vào 21h–23h ngày mùng 8 Âm lịch hàng tháng, quay về hướng Chính Bắc, thắp 9 ngọn nến, bài vị giấy vàng ghi «Thiên Cung Thần Thủ La Hầu Tinh Quân Vị Tiền».",
    offerings: "9 ngọn nến, bài vị giấy vàng, hương hoa, ngũ quả, trầu cau, 3 chén nước, phẩm oản, tiền vàng.",
    couplets: "Tâm thành cảm cách thiên tâm ứng — Đức hậu tiêu trừ ách vận tan",
    regionNote: "Giữ lời ăn tiếng nói hòa nhã, làm nhiều việc thiện phóng sinh để hóa giải khí hung tinh.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.
- Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế.
- Con kính lạy ngài Tả Nam Tào Lục Ty Duyên Thọ Tinh quân, Đức Hữu Bắc Đẩu cửu hàm Giải ách Tinh quân.
- Con kính lạy Đức Thiên Cung Thần Thủ La Hầu Tinh quân.
- Con kính lạy Đức Thượng Thanh Bản mệnh Nguyên Thần Chân quân.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, hương hoa trà quả, đốt nén tâm hương, thiết lập linh án quay về hướng Chính Bắc làm lễ dâng sao giải hạn sao La Hầu chiếu mệnh.

Cúi mong chư vị thương xót tín chủ, chứng giám lòng thành, giải trừ mọi tai ách thị phi, phù hộ cho bản mệnh bình an, thân tâm khang thái, gia đạo an lành, vạn sự cát tường.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-sao-ke-do",
    slug: "van-khan-giai-han-sao-ke-do",
    title: "Văn khấn giải hạn sao Kế Đô (Ngày 18 ÂL)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning: "Sao Kế Đô thuộc hành Thổ, thường gây bất an tinh thần, hao tài nhẹ nhất là với nữ giới vào tháng 3 và tháng 9 Âm lịch. Cúng giải hạn vào 21h–23h ngày 18 Âm lịch hàng tháng, quay về hướng Chính Tây, thắp 20 ngọn nến, bài vị giấy vàng ghi «Thiên Vĩ Cung Phân Kế Đô Tinh Quân Vị Tiền».",
    offerings: "20 ngọn nến, bài vị giấy vàng, hương hoa, ngũ quả, trầu cau, bánh kẹo, 3 chén nước sạch.",
    couplets: "Thành tâm lễ bái tiêu tai chướng — Tích đức hành nhân nạp phúc lành",
    regionNote: "Nữ giới gặp sao Kế Đô nếu đang mang thai lại là điềm cát (hỉ sự xung hỉ).",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.
- Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế.
- Con kính lạy Đức Địa Cung Thần Vĩ Kế Đô Tinh quân.
- Con kính lạy Đức Thượng Thanh Bản mệnh Nguyên Thần Chân quân.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm biện hương hoa lễ vật, hướng về Chính Tây kính lễ dâng sao giải hạn sao Kế Đô. Cúi xin chư vị Tôn thần xá giải mọi ách nạn, phù hộ độ trì cho gia đình bình an, sức khỏe dồi dào, tâm trí sáng suốt, vạn sự hanh thông.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-sao-thai-bach",
    slug: "van-khan-giai-han-sao-thai-bach",
    title: "Văn khấn giải hạn sao Thái Bạch (Ngày 15 ÂL)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning: "Sao Thái Bạch thuộc hành Kim («Thái Bạch quét sạch cửa nhà»), chủ về hao tán tài chính nếu đầu tư mạo hiểm, kỵ nhất tháng 2, 5, 8 Âm lịch. Cúng giải hạn vào 19h–21h ngày 15 Âm lịch hàng tháng, quay về hướng Chính Tây, thắp 8 ngọn nến, bài vị giấy trắng ghi «Tây Phương Canh Tân Kim Đức Thái Bạch Tinh Quân Vị Tiền».",
    offerings: "8 ngọn nến, bài vị giấy trắng, hương hoa màu trắng/vàng, ngũ quả, trầu cau, nước lọc.",
    couplets: "Kim quang hóa cát bảo bình an — Phúc đức lưu truyền hưng gia đạo",
    regionNote: "Năm gặp Thái Bạch nên giữ chặt quản trị tài chính, tránh cho vay mượn mạo hiểm và tích cực làm từ thiện.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.
- Con kính lạy Đức Tây Phương Canh Tân Kim Đức Thái Bạch Tinh quân.
- Con kính lạy Đức Thượng Thanh Bản mệnh Nguyên Thần Chân quân.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm biện lễ vật, hướng về Chính Tây kính lễ giải hạn sao Thái Bạch chiếu mệnh. Cúi xin chư vị Tôn thần chứng giám lòng thành, hóa giải hao tài tổn khí, phù hộ độ trì cho chúng con sức khỏe vững vàng, tài lộc bảo toàn, gia đạo an khang.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-sao-thai-am",
    slug: "van-khan-nghinh-sao-thai-am",
    title: "Văn khấn nghênh sao Thái Âm (Ngày 26 ÂL)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning: "Sao Thái Âm thuộc hành Thủy, là cát tinh cực đẹp cho nữ giới, chủ về danh lợi, điền sản và hỷ sự (đặc biệt tháng 9 Âm lịch). Cúng nghênh sao vào 19h–21h ngày 26 Âm lịch, quay về hướng Chính Tây, thắp 7 ngọn nến, bài vị giấy vàng ghi «Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân Vị Tiền».",
    offerings: "7 ngọn nến, bài vị giấy vàng, hoa tươi, ngũ quả, trầu cau, trà sen.",
    couplets: "Nguyệt hoa chiếu rạng đường tài lộc — Gia đạo an vui hưởng thái hòa",
    regionNote: "Tháng 11 Âm lịch nên chú ý giữ gìn sức khỏe và đi lại cẩn thận.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.
- Con kính lạy Đức Nguyệt Cung Thái Âm Hoàng Hậu Tinh quân.
- Con kính lạy Đức Thượng Thanh Bản mệnh Nguyên Thần Chân quân.

Tín chủ con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, quay về hướng Chính Tây nghênh đón sao Thái Âm chiếu mệnh. Cúi xin chư vị Tôn thần phù hộ cho công việc hanh thông, điền sản vượng phát, gia đạo an vui, vạn sự như ý.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-day-thang",
    slug: "van-khan-cung-mu-day-thang-thoi-noi",
    title: "Văn khấn cúng Mụ (Lễ Đầy Tháng & Thôi Nôi cho bé)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning: "Tạ ơn 12 Bà Mụ (Thập Nhị Mụ Nương) và 3 Đức Ông (Tam Vị Thánh Tổ) đã nặn ra và che chở cho em bé mẹ tròn con vuông. Theo tục cổ truyền «Gái lùi hai, trai lùi một» tính theo ngày sinh Âm lịch.",
    offerings: "12 chén chè nhỏ + 1 tô chè lớn (bé trai chè đậu trắng, bé gái chè trôi nước), 12 đĩa xôi nhỏ + 1 đĩa xôi lớn, 1 con gà luộc chéo cánh, trầu têm cánh phượng, hoa tươi, 12 đôi hài xanh + 1 đôi hài lớn.",
    couplets: "Thập nhị Mụ Nương thùy hộ niệm — Bách niên phúc thọ bảo anh nhi",
    regionNote: "Miền Nam chuẩn bị thêm bộ đồ bốc thôi nôi (bút, sách, gương, lược, xôi, tiền...) khi bé tròn 1 tuổi Âm lịch.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con kính lạy Đệ nhất Thiên tỷ đại tiên chúa, Đệ nhị Thiên đế đại tiên chúa, Đệ tam Tiên Mụ đại tiên chúa.
- Con kính lạy Tam thập lục cung chư vị Tiên Nương, Thập nhị bộ Tiên Nương (12 Bà Mụ) và 3 Đức Ông.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Gia đình tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.

Nhân ngày Đầy Tháng / Thôi Nôi của cháu bé trong gia đình, chúng con thành tâm sửa biện hương hoa lễ vật, xôi chè trầu cau kính dâng trước án, cảm tạ ơn đức chư vị Tiên Nương và Đức Ông đã che chở cho cháu được sinh ra bình an, khỏe mạnh.

Cúi xin các Ngài giáng lâm thụ hưởng lễ vật, tiếp tục phù hộ độ trì cho cháu hay ăn chóng lớn, ngủ yên giấc, thông minh lanh lợi, vô bệnh vô tai, tương lai rộng mở, hiếu thảo với ông bà cha mẹ.

Chúng con lễ bạc tâm thành, cúi xin chứng giám!

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-thanh-minh",
    slug: "van-khan-tao-mo-tiet-thanh-minh",
    title: "Văn khấn Tảo Mộ Tiết Thanh Minh (Thần Linh & Gia Tiên)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning: "Tiết Thanh Minh (đầu tháng 3 Âm lịch / 4–5 tháng 4 Dương lịch) là dịp con cháu đi thăm viếng, dọn cỏ, đắp đất tu sửa phần mộ tổ tiên, bày tỏ đạo lý «Uống nước nhớ nguồn».",
    offerings: "Hương đèn, hoa cúc trắng/vàng, trầu cau, trái cây tươi, rượu trắng, nước sạch, xôi gà hoặc lễ chay, tiền vàng.",
    couplets: "Thanh minh tảo mộ tư tiên tổ — Hiếu nghĩa lưu phương ấm hậu nhân",
    regionNote: "Nên cúng lễ Thần Linh Thổ Địa khu nghĩa trang trước rồi mới thắp hương khấn tại phần mộ gia tiên.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy ngài Kim Niên Đương Cai Thái Tuế chí đức Tôn thần, ngài Bản cảnh Thành Hoàng, ngài Thổ Địa Long Mạch Tôn thần, ngài Tiền Chu Tước, Hậu Huyền Vũ, Tả Thanh Long, Hữu Bạch Hổ cùng các vị Tôn thần cai quản khu vực này.
- Con kính lạy Hương linh Tiên tổ nội ngoại an nghỉ tại phần mộ này.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}), nhân tiết Thanh Minh, con cháu thành tâm sắm sửa hương hoa trà quả, đến trước phần mộ dọn cỏ đắp đất, thắp nén tâm hương kính dâng.

Cúi xin chư vị Tôn thần bản xứ cho phép chúng con được tu sửa phần mộ, che chở cho linh hồn Tiên tổ được an giấc ngàn thu. Kính mời Hương linh Tiên tổ chứng giám tấm lòng hiếu kính của con cháu, phù hộ độ trì cho toàn gia bình an mạnh khỏe, gia đạo hưng thịnh.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sup-tam-bao-chua",
    slug: "van-khan-ban-tam-bao-tai-chua",
    title: "Văn khấn Ban Tam Bảo tại Chùa (Cầu Bình An)",
    categorySlug: "tai-chua",
    categoryName: "Văn khấn tại Chùa",
    meaning: "Khi đi lễ chùa đầu năm, Mùng 1, Rằm hoặc lễ Phật Đản – Vu Lan, Phật tử chỉ dâng lễ chay (hoa tươi, trái cây, bánh oản, hương thơm) tại chính điện Tam Bảo, tuyệt đối không dâng đồ mặn hay tiền vàng mã.",
    offerings: "Hoa tươi (hoa sen, hoa cúc, hoa huệ), đĩa trái cây sạch, bánh kẹo chay, phẩm oản, nước tinh khiết, dầu đèn công đức.",
    couplets: "Phật nhật tăng huy chiếu thế gian — Pháp luân thường chuyển độ quần mê",
    regionNote: "Vào chùa đi cửa bên (không đi cửa chính giữa Tam Quan), lễ Phật chắp tay búp sen lạy 3 lạy.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con kính lạy mười phương Chư Phật, Chư vị Bồ Tát, Chư Hiền Thánh Tăng, Hộ Pháp Thiện Thần, Thiên Long Bát Bộ.

Đệ tử con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Đệ tử con thành tâm sắm sửa hương hoa lễ chay tinh khiết, kính dâng trước điện Tam Bảo.

Cúi xin mười phương Chư Phật, Đức Quán Thế Âm Bồ Tát từ bi gia hộ cho toàn thể gia đình chúng con thân tâm an lạc, tật bệnh tiêu trừ, tai qua nạn khỏi, trí tuệ sáng suốt, biết hướng thiện tu nhân tích đức, gia đạo hòa thuận, vạn sự cát tường. Nguyện đem công đức này hồi hướng cho cửu huyền thất tổ siêu sinh Tịnh độ và pháp giới chúng sinh đều trọn thành Phật đạo.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
];

// =========================================================================
// BÁCH KHOA PHONG TỤC VIỆT NAM 3 MIỀN BẮC – TRUNG – NAM
// =========================================================================
export const CUSTOM_TOPICS = [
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
];

export const CUSTOM_QUICK_TAGS = [
  "Dạm ngõ 3 miền",
  "Tráp ăn hỏi",
  "Ông Táo 3 miền",
  "Mâm ngũ quả",
  "Nhập trạch",
  "Đầy tháng",
  "Mua muối đầu năm",
  "Anh Hai miền Nam",
];

export interface RegionalCustomArticle {
  id: string;
  topic: string;
  title: string;
  tags: string[];
  summary: string;
  regions: {
    BAC: string;
    TRUNG: string;
    NAM: string;
  };
  originAndTaboos: string;
}

export const REGIONAL_CUSTOMS: RegionalCustomArticle[] = [
  {
    id: "dam-ngo-3-mien",
    topic: "Cưới Hỏi 3 Miền",
    title: "Lễ Dạm Ngõ 3 Miền Bắc – Trung – Nam Gồm Những Gì & Trình Tự Chuẩn",
    tags: ["Dạm ngõ 3 miền", "cưới hỏi", "chạm ngõ", "đám nói"],
    summary:
      "Lễ dạm ngõ (chạm ngõ, đám nói) là nghi thức mở đầu trong hôn lễ cổ truyền người Việt, nơi nhà trai chính thức sang thăm nhà gái để đặt vấn đề trăm năm cho đôi trẻ. Tuy giản dị và ấm cúng trong phạm vi nội tộc, buổi lễ mang ý nghĩa xác lập mối giao hảo thông gia và xin phép gia tiên cho đôi uyên ương chính thức tìm hiểu trước khi tiến tới ăn hỏi, rước dâu.",
    regions: {
      BAC: "Miền Bắc gọi là lễ Chạm ngõ hoặc Dạm ngõ. Lễ vật đặt trong một tráp hoặc giỏ mây phủ khăn đỏ, đặc biệt chú trọng con số chẵn (biểu trưng có đôi có cặp): cặp trà sen, cặp rượu nếp, bánh cốm/bánh phu thê, trầu cau têm cánh phượng (thường 9 hoặc 11 quả cau đẹp) và hoa quả tươi. Thành phần tham dự gọn nhẹ 5–7 người thân cận hai bên.",
      TRUNG: "Miền Trung chuộng sự trang trọng nhưng tiết kiệm, lễ vật thường gọn trong một khay trầu cau (cơi trầu), chai rượu ngon quấn giấy đỏ và đặc sản quê hương như bánh phu thê, bánh ít lá gai hoặc trà Cung Đình. Hai họ chú trọng lời thưa chuyện lễ nghĩa và ấn định ngày ăn hỏi – cưới ngay trong buổi dạm.",
      NAM: "Miền Nam gọi là Đám Nói hoặc lễ Xem Mặt. Lễ vật không thể thiếu cặp rượu trắng/rượu vang, cặp trà, đĩa trầu cau têm sẵn, bánh phu thê (bánh xu xê) và mâm trái cây tươi. Không khí cởi mở, thân tình, nhà gái thường đãi nhà trai bữa cơm gia đình đầm ấm sau khi thắp hương gia tiên.",
    },
    originAndTaboos:
      "Trình tự chuẩn: (1) Nhà trai trao lễ vật & phát biểu đặt vấn đề -> (2) Nhà gái nhận lễ, dâng lên bàn thờ Gia Tiên cho cô dâu chú rể thắp hương -> (3) Hai họ bàn bạc ngày ăn hỏi, sính lễ, lễ cưới -> (4) Dùng bữa cơm thân mật. Lưu ý: Không nên đi vào ngày Tam Nương, Nguyệt Kỵ hoặc giờ xung khắc với tuổi cô dâu chú rể.",
  },
  {
    id: "trap-an-hoi-3-mien",
    topic: "Cưới Hỏi 3 Miền",
    title: "Lễ Ăn Hỏi & Quy Tắc Số Tráp (Lẻ – Chẵn) Giữa 3 Miền",
    tags: ["Tráp ăn hỏi", "cưới hỏi", "sính lễ"],
    summary:
      "Lễ ăn hỏi (đính hôn) là nghi thức công bố chính thức hai bên gia đình đã định ước thông gia. Điểm thú vị nhất giữa ba miền nằm ở quy tắc chọn số lượng mâm quả: Miền Bắc chọn số lẻ, trong khi Miền Nam lại chọn số chẵn.",
    regions: {
      BAC: "Miền Bắc bắt buộc chọn số tráp LẺ (5, 7, 9 hoặc 11 tráp) theo quan niệm số lẻ tượng trưng cho sự sinh sôi, phát triển không ngừng; nhưng lễ vật BÊN TRONG mỗi tráp lại phải là số CHẴN (ví dụ 100 bánh cốm, 100 bánh phu thê, 2 chai rượu) mang ý nghĩa có đôi có cặp. Nổi bật là tráp bánh cốm Hàng Than, mứt sen trần và lợn sữa quay.",
      TRUNG: "Miền Trung thường chọn 5 hoặc 7 mâm quả, trình bày gọn gàng phủ khăn đỏ. Lễ vật đặc trưng có bánh phu thê Huế, bánh hồng Bình Định, trà, rượu, trầu cau và nến tơ hồng (đèn cầy long phụng).",
      NAM: "Miền Nam chuộng số mâm quả CHẴN (4, 6 hoặc 8 mâm – phổ biến nhất là 6 mâm 'Lục Lộc'), tượng trưng cho sự trọn vẹn, song hỷ. Đặc biệt luôn có cặp đèn cầy Long Phụng kích thước lớn để thắp trên bàn thờ Gia Tiên trong lễ lên đèn.",
    },
    originAndTaboos:
      "Khi lại quả (nhà gái chia lại một phần lễ cho nhà trai mang về), tuyệt đối KHÔNG dùng dao kéo cắt mà phải dùng tay xé nhẹ (đặc biệt với trầu cau, bánh) và đặt ngửa nắp tráp lên trên để giữ duyên lành.",
  },
  {
    id: "mam-ngu-qua-3-mien",
    topic: "Tết & Lễ Tiết 3 Miền",
    title: "Ý Nghĩa Mâm Ngũ Quả Ngày Tết Cổ Truyền 3 Miền Bắc – Trung – Nam",
    tags: ["Mâm ngũ quả", "tết nguyên đán", "ngũ hành"],
    summary:
      "Mâm ngũ quả gồm 5 loại trái cây dâng lên bàn thờ Tổ tiên dịp Tết Nguyên Đán tượng trưng cho Ngũ Hành (Kim – Mộc – Thủy – Hỏa – Thổ) và Ngũ Phúc Lâm Môn (Phú – Quý – Thọ – Khang – Ninh), gửi gắm ước nguyện năm mới no đủ, bình an.",
    regions: {
      BAC: "Miền Bắc bày theo triết lý Ngũ Hành phối màu hài hòa: Nải chuối xanh (Mộc – như bàn tay Phật nâng đỡ) ôm trọn quả bưởi vàng hoặc phật thủ (Thổ) ở chính giữa, xung quanh điểm hồng đỏ/ớt (Hỏa), quýt/cam (Kim) và lê trắng/nho đen (Thủy). Lưu ý nải chuối thường chọn số quả lẻ (15, 17, 19 quả).",
      TRUNG: "Miền Trung khí hậu khắc nghiệt nên không quá câu nệ tên gọi, cốt ở lòng thành kính: có gì cúng nấy, miễn quả tươi ngon tròn trịa như thanh long, chuối, mãng cầu, dưa hấu, cam, quýt, dứa (thơm).",
      NAM: "Miền Nam bày theo lối chơi chữ đọc chệch gửi gắm ước vọng: «Cầu – Dừa – Đủ – Xài – Sung» (Mãng cầu, dừa, đu đủ, xoài, sung). Kiêng bày chuối (đọc chệch là 'chúi nhủi'), cam/quýt ('quýt làm cam chịu'), lê ('lê lết').",
    },
    originAndTaboos:
      "Không nên rửa quả quá ướt trước khi bày (dễ bị thối mốc khi để nhiều ngày Tết), chỉ nên dùng khăn ẩm lau sạch nhẹ nhàng và giữ nguyên cuống lá tươi để tăng sinh khí.",
  },
  {
    id: "ong-tao-3-mien",
    topic: "Tết & Lễ Tiết 3 Miền",
    title: "Tục Cúng Ông Công Ông Táo 23 Tháng Chạp Ở Bắc – Trung – Nam",
    tags: ["Ông Táo 3 miền", "23 tháng chạp", "cá chép"],
    summary:
      "Ngày 23 tháng Chạp hằng năm là dịp các gia đình Việt làm lễ tiễn Táo Quân (2 ông 1 bà) cưỡi cá chép lên Thiên đình tâu báo việc bếp núc, gia đạo trong năm cũ và cầu mong một năm mới an lành.",
    regions: {
      BAC: "Miền Bắc cúng từ sáng sớm đến trước 12h trưa 23 tháng Chạp. Bắt buộc có 3 con cá chép sống (cá chép đỏ) thả trong chậu nước sạch cạnh mâm lễ để phóng sinh sau khi cúng, kèm 3 bộ mũ áo hia Táo Quân và mâm cơm mặn xôi gà.",
      TRUNG: "Miền Trung đặc biệt có tục dâng một con ngựa giấy có đầy đủ yên cương cùng giấy tiền vàng bạc, và thường thay mới tượng/bài vị Táo Quân cũ mang đặt dưới gốc cây cổ thụ hoặc miếu xóm.",
      NAM: "Miền Nam thường cúng vào tối 22 hoặc sáng 23 tháng Chạp. Lễ vật đặc trưng là đĩa kẹo thèo lèo (mè xửng, kẹo đậu phộng) để «ngọt miệng» Táo Quân khi tâu báo, kèm bộ tranh giấy «Cò bay ngựa chạy» và chè trôi nước.",
    },
    originAndTaboos:
      "Khi phóng sinh cá chép, nên nhẹ nhàng nghiêng bát sát mặt nước tại ao hồ, sông sạch để cá bơi tự nhiên; tuyệt đối không đứng từ trên cầu cao thả mạnh xuống và không vứt túi nilon xuống sông.",
  },
  {
    id: "nhap-trach-chuan",
    topic: "Làm Nhà & Khai Trương",
    title: "Nghi Lễ Nhập Trạch Về Nhà Mới & 5 Bước Khai Khí Đón Lộc",
    tags: ["Nhập trạch", "về nhà mới", "làm nhà"],
    summary:
      "Lễ Nhập Trạch là nghi thức trình báo với Thổ Địa, Thần Linh bản xứ khi gia đình chính thức dọn vào sinh sống tại ngôi nhà mới (kể cả nhà xây mới, nhà mua lại hoặc chung cư).",
    regions: {
      BAC: "Gia chủ tự tay bưng bát hương Gia Tiên & bài vị bước vào nhà đầu tiên, theo sau là các thành viên mang bếp lửa, gạo, muối, nước và tiền bạc. Đun ấm nước sôi pha trà cúng Thần Linh rồi mới dọn đồ đạc vào.",
      TRUNG: "Chú trọng chọn giờ Hoàng Đạo hợp tuổi gia chủ, xông nhà bằng trầm hương hoặc bồ kết trước khi vào lễ để tẩy uế khí xây dựng, sau lễ cúng Thổ Công và Gia Tiên sẽ mời họ hàng bữa cơm tân gia.",
      NAM: "Thường có nghi thức lăn quả dứa (trái thơm) từ cửa chính vào nhà kết hợp hô lời chúc «Tiền vô như nước, gia đạo bình an», kèm mâm cúng chè trôi nước cầu mọi sự hanh thông.",
    },
    originAndTaboos:
      "Khi bước vào nhà mới lần đầu, không ai được đi tay không; không cãi vã, to tiếng hay làm vỡ đồ đạc trong ngày nhập trạch; gia chủ nên ngủ lại ít nhất 1 đêm đầu tiên (hoặc nằm nghỉ tượng trưng) để xác lập nhân khí.",
  },
  {
    id: "day-thang-thoi-noi",
    topic: "Sinh Nở • Đầy Tháng • Mừng Thọ",
    title: "Tục Cúng Mụ Đầy Tháng – Thôi Nôi & Quy Tắc «Gái Lùi Hai, Trai Lùi Một»",
    tags: ["Đầy tháng", "thôi nôi", "cúng mụ"],
    summary:
      "Theo tín ngưỡng dân gian Việt Nam, mỗi đứa trẻ sinh ra đều nhờ 12 Bà Mụ (Thập Nhị Mụ Nương) nặn nên hình hài và 3 Đức Ông che chở. Lễ Đầy Tháng (1 tháng) và Thôi Nôi (1 tuổi) là dịp tạ ơn và đặt tên chính thức cho bé.",
    regions: {
      BAC: "Miền Bắc cúng 12 phần lễ nhỏ (xôi, chè, oản, trầu têm cánh phượng) và 1 phần lễ lớn, gà trống luộc chéo cánh. Sau lễ cúng có nghi thức «Khai hoa» (bắt miếng): bế bé ra trước mâm lễ dùng nhành hoa quơ nhẹ trước miệng bé chúc những lời tốt đẹp.",
      TRUNG: "Miền Trung chuẩn bị mâm cúng gọn gàng gồm xôi, chè đậu xanh/chè trôi nước, gà luộc và trầu cau. Chú trọng chọn người đức độ, khỏe mạnh trong họ đọc lời chúc phúc cho bé.",
      NAM: "Miền Nam phân biệt rõ: bé trai cúng chè đậu trắng, bé gái cúng chè trôi nước. Dịp Thôi Nôi tổ chức mâm đồ bốc dự đoán thiên hướng nghề nghiệp tương lai (sách, bút, gương, lược, xôi, tiền, máy tính...) rất rộn ràng.",
    },
    originAndTaboos:
      "Tính ngày cúng theo Âm lịch: «Gái lùi 2, Trai lùi 1» (Ví dụ: Bé trai sinh 15/5 ÂL thì đầy tháng cúng 14/6 ÂL; bé gái sinh 15/5 ÂL thì đầy tháng cúng 13/6 ÂL). Nếu trùng tháng nhuận vẫn tính đủ 1 chu kỳ trăng.",
  },
  {
    id: "mua-muoi-dau-nam",
    topic: "Kiêng Kỵ & Giải Mã",
    title: "«Đầu Năm Mua Muối, Cuối Năm Mua Vôi» – Ý Nghĩa Văn Hóa Sâu Xa",
    tags: ["Mua muối đầu năm", "kiêng kỵ", "đầu năm"],
    summary:
      "Sáng mùng 1 Tết, người Việt xưa thường mua một túi muối nhỏ đựng trong bao giấy đỏ mang về nhà. Đây là nét văn hóa gửi gắm ước mong tình cảm gia đình đậm đà, mặn nồng và xua tan tà khí.",
    regions: {
      BAC: "Sáng mùng 1 Tết tại các đình chùa, chợ quê Bắc Bộ thường có người bán túi muối nhỏ kèm bao diêm (tượng trưng cho lửa ấm – ánh sáng), mua không mặc cả để lấy lộc cả năm.",
      TRUNG: "Người miền Trung mua muối đầu năm đặt trong hũ sành nơi gian bếp với niềm tin giữ lửa gia đình êm ấm, con cháu thuận hòa, làm ăn dư dả.",
      NAM: "Tại các chùa Nam Bộ đêm Giao Thừa và sáng mùng 1, Phật tử thường thỉnh túi muối gạo lộc cầu «mặn mà tình nghĩa, no ấm quanh năm».",
    },
    originAndTaboos:
      "Muối trong văn hóa Á Đông mang tính dương, có khả năng trừ uế khí; khi mua muối đầu năm nên mua đủ đầy (đong có ngọn), không kỳ kèo trả giá.",
  },
  {
    id: "xung-ho-anh-hai-mien-nam",
    topic: "Xưng Hô & Gia Phong",
    title: "Vì Sao Miền Nam Gọi Con Cả Là «Anh Hai / Chị Hai» Chứ Không Phải «Anh Cả»?",
    tags: ["Anh Hai miền Nam", "xưng hô", "gia phong"],
    summary:
      "Một trong những nét văn hóa thú vị nhất trong cách xưng hô ba miền là thứ bậc anh chị em trong gia đình: Miền Bắc gọi con đầu là Cả (Anh Cả, Chị Cả) rồi đến thứ Hai, thứ Ba; trong khi Miền Nam lại gọi con đầu lòng là Anh Hai / Chị Hai.",
    regions: {
      BAC: "Gọi con đầu là Anh Cả / Chị Cả (hoặc Bác cả trong họ), con kế tiếp là Thứ Hai, Thứ Ba... Phân biệt rất rạch ròi vai vế nội – ngoại (Bác, Chú, Cô bên nội; Cậu, Dì bên ngoại).",
      TRUNG: "Vùng Bắc Trung Bộ gần giống Miền Bắc (Anh Cả, Chị Cả); từ Quảng Nam – Bình Định trở vào bắt đầu giao thoa gọi Anh Hai, Chị Hai.",
      NAM: "Tương truyền thời mở cõi phương Nam (thế kỷ XVII–XVIII), những lưu dân đi khai hoang thường là con thứ (anh Hai, chị Hai) trong gia đình, hoặc để tránh gọi «Cả» nhằm tỏ lòng tôn kính bậc tiền nhân đi trước và tránh sự chú ý của chốn quan trường; lâu dần thành nếp văn hóa đặc trưng đậm chất nghĩa tình Nam Bộ.",
    },
    originAndTaboos:
      "Dù cách gọi khác nhau giữa các vùng miền, cốt lõi gia phong người Việt vẫn là «Kính trên nhường dưới», giữ tôn ti trật tự trong họ hàng.",
  },
  {
    id: "cung-gio-tien-thuong",
    topic: "Thờ Cúng & Giỗ Chạp",
    title: "Lễ Tiên Thường (Cáo Giỗ) & Lễ Chính Kỵ Trong Gia Phong Việt",
    tags: ["giỗ chạp", "tiên thường", "thờ cúng"],
    summary:
      "Trong truyền thống hiếu đạo Việt Nam, mỗi kỳ giỗ lớn thường gồm hai buổi: Lễ Tiên Thường (cúng chiều hôm trước ngày giỗ) để mời Tổ tiên về dự và Lễ Chính Kỵ (đúng ngày mất Âm lịch).",
    regions: {
      BAC: "Chiều hôm trước làm mâm cơm Tiên Thường cúng Thổ Công xin phép cho vong linh gia tiên về nhà; sáng hôm sau làm lễ Chính Kỵ mời nội ngoại đông đủ quây quần.",
      TRUNG: "Cúng Tiên Thường (cúng kỵ trước) rất được coi trọng tại các nhà thờ họ xứ Huế và Quảng Nam, giữ đúng nghi thức đọc văn khấn và dâng trà rượu ba tuần.",
      NAM: "Gọi là «Nhóm Giỗ» (hôm trước con cháu tụ họp gói bánh, nấu nướng và cúng cáo giỗ) và «Chánh Giỗ» (hôm sau thiết đãi bà con lối xóm đầm ấm).",
    },
    originAndTaboos:
      "Nếu không nhớ chính xác ngày mất của Tổ tiên xa xưa, con cháu có thể làm lễ Giỗ Hội chung vào dịp Thanh Minh hoặc Rằm tháng Bảy (Vu Lan).",
  },
  {
    id: "le-hoi-den-hung-gio-to",
    topic: "Lễ Hội & Tín Ngưỡng Vùng Miền",
    title: "Tín Ngưỡng Thờ Cúng Hùng Vương & Lễ Hội Giỗ Tổ 10/3 Âm Lịch",
    tags: ["giỗ tổ", "đền hùng", "tín ngưỡng"],
    summary:
      "Tín ngưỡng thờ cúng Hùng Vương đã được UNESCO công nhận là Di sản Văn hóa Phi vật thể đại diện của nhân loại, biểu trưng cho tinh thần đại đoàn kết và đạo lý «Uống nước nhớ nguồn» của dân tộc Việt.",
    regions: {
      BAC: "Trung tâm lễ hội diễn ra tại Khu di tích lịch sử Đền Hùng (núi Nghĩa Lĩnh, Phú Thọ) với lễ rước kiệu của các xã vùng ven, dâng bánh chưng – bánh giầy và hội thi gói bánh truyền thống.",
      TRUNG: "Các đền thờ Quốc Tổ và nhà văn hóa tại Huế, Đà Nẵng, Nha Trang tổ chức lễ dâng hương trang nghiêm tưởng niệm 18 đời Vua Hùng.",
      NAM: "Đền tưởng niệm các Vua Hùng tại Công viên Lịch sử – Văn hóa Dân tộc (TP.HCM) và Đền thờ Vua Hùng Cần Thơ thu hút đông đảo bà con phương Nam dâng hương, dâng bánh tét – trái cây Nam Bộ.",
    },
    originAndTaboos:
      "Khi hành hương về Đền Hùng hay các đền thờ Quốc Tổ, ăn mặc trang nghiêm kín đáo, dâng lễ bằng tấm lòng thành kính, giữ gìn vệ sinh chung.",
  },
  {
    id: "co-le-tang-che-tho-mai",
    topic: "Cổ Lễ & Tang Chế Xưa",
    title: "Các Mốc Tuần Thất (49 Ngày), 100 Ngày, Tiểu Tường & Đại Tường Theo Cổ Lễ",
    tags: ["tang lễ", "49 ngày", "thọ mai gia lễ"],
    summary:
      "Theo sách «Thọ Mai Gia Lễ» và phong tục cổ truyền, sau khi người thân qua đời, gia đình tổ chức các mốc lễ tưởng niệm nhằm bày tỏ lòng hiếu thảo và cầu nguyện cho hương linh sớm siêu thoát.",
    regions: {
      BAC: "Cúng đủ 7 tuần thất (mỗi 7 ngày 1 lần, trọng tâm là Chung Thất 49 ngày), lễ Tốt Khốc (100 ngày), Tiểu Tường (Giỗ đầu – 1 năm), Đại Tường (Giỗ hết – 2 năm) và lễ Đàm Tế (27 tháng, chính thức xả tang).",
      TRUNG: "Rất coi trọng lễ cúng cơm hằng ngày trong 49 ngày và lễ cầu siêu tại chùa; đến lễ Tiểu Tường và Đại Tường con cháu nội ngoại tề tựu đầy đủ.",
      NAM: "Tổ chức cúng thất mỗi tuần trang nghiêm, lễ Chung Thất (49 ngày) và lễ 100 ngày thường mời chư Tăng tụng kinh cầu siêu, phóng sinh làm phước hồi hướng.",
    },
    originAndTaboos:
      "Trong thời gian chịu tang (trước khi mãn tang), gia đình hạn chế tổ chức tiệc tùng linh đình, giữ lòng thanh tịnh và tích cực làm việc thiện để hồi hướng công đức cho người đã khuất.",
  },
];

// =========================================================================
// CẨM NANG THỰC HÀNH THỜ CÚNG CHUẨN CỔ TRUYỀN (Tab "Cách Thờ")
// =========================================================================
export interface WorshipGuide {
  id: string;
  num: number;
  title: string;
  badge: string;
  bannerImage: string;
  intro: string;
  steps: { heading: string; detail: string }[];
  taboos: string[];
}

export const WORSHIP_GUIDES: WorshipGuide[] = [
  {
    id: "thay-cat-bat-nhang",
    num: 1,
    title: "Cách Thay Cát Bát Nhang / Tro Nếp & Nạp Bộ Thất Bảo Chuẩn Phong Thủy",
    badge: "NGHI LỄ BÁT HƯƠNG • ĐẠI CÁT TỤ KHÍ",
    bannerImage: "/images/chua-mot-cot.jpg",
    intro:
      "Bát hương là nơi tụ khí linh thiêng nhất trên bàn thờ, là cầu nối tâm linh giữa con cháu với Thần Linh và Gia Tiên. Theo cổ truyền, cốt bát hương chuẩn phải dùng tro rơm nếp sạch (tuyệt đối không dùng cát thường dễ bị nặng vía, ẩm mốc) kết hợp gói Thất Bảo tụ linh khí.",
    steps: [
      {
        heading: "Bước 1: Chuẩn bị nguyên liệu thanh tịnh",
        detail:
          "Chuẩn bị tro rơm nếp đốt sạch rây mịn (nhẹ, tơi, giữ chân hương tốt), 1 bộ cốt Thất Bảo chuẩn (vàng lá, bạc lá, ngọc bích, mã não, san hô đỏ, xà cừ, hổ phách) kèm tờ giấy trang kim và 1 tờ hiệu ghi danh vị thờ (Thần Linh / Gia Tiên / Bà Cô Ông Mãnh), nước ngũ vị hương (hồi, quế, đinh hương, bạch đàn, gỗ vang) hoặc rượu gừng ấm.",
      },
      {
        heading: "Bước 2: Tẩy uế bát hương mới",
        detail:
          "Rửa sạch bát hương bằng nước sạch rồi tráng lại bằng nước ngũ vị hương hoặc rượu gừng ấm, dùng khăn mới sạch lau khô hoàn toàn trước khi bốc.",
      },
      {
        heading: "Bước 3: Nạp cốt Thất Bảo & bốc tro theo nhịp «Sinh – Lão – Bệnh – Tử»",
        detail:
          "Đặt gói Thất Bảo và tờ hiệu dưới đáy bát hương. Người bốc rửa tay sạch bằng rượu gừng, giữ tâm thanh tịnh, bốc từng nắm tro rơm nếp bỏ vào bát và đếm nhẩm «Sinh – Lão – Bệnh – Tử», dừng lại ở chữ «Sinh» khi tro đầy cách miệng bát khoảng 1–1,5cm. Không ấn nén quá chặt để cắm hương dễ dàng.",
      },
      {
        heading: "Bước 4: An vị & Thắp hương cáo lễ",
        detail:
          "Đặt bát hương ngay ngắn chính giữa bàn thờ (bát Thần Linh ở giữa cao hơn một chút, bên phải nhìn từ ngoài vào là Gia Tiên, bên trái là Bà Cô Ông Mãnh). Thắp 3 nén hương, đọc văn khấn An Vị Bát Hương.",
      },
    ],
    taboos: [
      "Không dùng cát xây dựng hay cát bẩn cho vào bát hương.",
      "Không tự ý xê dịch bát hương sau khi đã an vị (khi bao sái một tay giữ cố định bát hương, một tay lau nhẹ).",
      "Nếu thay tro cuối năm (23 tháng Chạp), chỉ làm khi bát hương quá đầy hoặc đã cũ; tro cũ mang thả xuống sông sạch hoặc vùi dưới gốc cây xanh, không vứt vào thùng rác.",
    ],
  },
  {
    id: "tia-chan-nhang-bao-sai",
    num: 2,
    title: "Cách Tỉa Chân Nhang (Rút Chân Hương) & Bao Sái Bàn Thờ Đúng Phép Không Phạm Kỵ",
    badge: "BAO SÁI CUỐI NĂM • THANH TỊNH GIA TRẠCH",
    bannerImage: "/images/lang-huong.jpg",
    intro:
      "Bao sái bàn thờ và tỉa chân nhang thường được thực hiện vào dịp cuối năm (từ sau lễ cúng Ông Công Ông Táo 23 tháng Chạp đến 29–30 Tết) hoặc khi chân nhang quá rậm dễ gây cháy.",
    steps: [
      {
        heading: "Bước 1: Thắp hương xin phép Thần Linh & Gia Tiên",
        detail:
          "Tắm rửa sạch sẽ, mặc trang phục chỉnh tề. Thắp 1 hoặc 3 nén hương, khấn xin phép các Ngài và Gia Tiên cho con cháu được tỉa chân nhang, lau dọn bàn thờ cho sạch sẽ trang nghiêm. Đợi hương cháy hết mới tiến hành.",
      },
      {
        heading: "Bước 2: Chuẩn bị khăn riêng & nước thảo mộc ấm",
        detail:
          "Dùng chậu sạch và khăn mới chuyên dụng chỉ dùng cho bàn thờ. Pha nước ấm với rượu gừng đập dập hoặc đun nước ngũ vị (lá bưởi, sả, quế, hồi) để lau dọn.",
      },
      {
        heading: "Bước 3: Rút tỉa chân nhang đúng số lẻ",
        detail:
          "Một tay giữ chặt thành bát hương không để xoay chuyển, tay kia nhẹ nhàng rút từng chân nhang cũ đặt lên tờ giấy đỏ/giấy sạch. Giữ lại số lẻ chân nhang đẹp nhất trong bát: 3, 5 hoặc 7 chân (nhiều gia đình để 5 chân tượng trưng Ngũ Hành).",
      },
      {
        heading: "Bước 4: Lau dọn từ trên xuống dưới & hóa chân nhang cũ",
        detail:
          "Lau tượng/bài vị trước, sau đó lau khung ảnh, bát hương, đỉnh đồng, chân nến và mặt bàn thờ. Chân nhang cũ đem hóa thành tro rồi thả xuống sông sạch hoặc bón gốc cây xanh, thay nước mới và thắp hương mời các Ngài hồi vị.",
      },
    ],
    taboos: [
      "Tuyệt đối không dùng khăn lau bếp hay khăn đã lau đồ khác để lau bàn thờ.",
      "Không dùng nước lạnh trực tiếp lau tượng thờ bằng gỗ sơn son thếp vàng; nên dùng khăn ẩm vắt kiệt nước thảo mộc ấm.",
      "Không đổ toàn bộ tro bát hương ra ngoài một cách tùy tiện khi chỉ tỉa chân nhang.",
    ],
  },
  {
    id: "ban-tho-than-tai-ong-dia",
    num: 3,
    title: "Cách Lập & Bài Trí Bàn Thờ Thần Tài – Ông Địa Đón Lộc Lớn Cho Người Kinh Doanh",
    badge: "CHIÊU TÀI TIẾN BẢO • KINH DOANH VƯỢNG PHÁT",
    bannerImage: "/images/hoa-sen.jpg",
    intro:
      "Bàn thờ Thần Tài – Thổ Địa là tín ngưỡng phổ biến giúp gia chủ và người kinh doanh cầu tài lộc hanh thông, buôn may bán đắt và bảo vệ gia trạch bình an.",
    steps: [
      {
        heading: "Bước 1: Chọn vị trí đặt bàn thờ chuẩn phong thủy",
        detail:
          "Đặt bàn thờ tiếp địa (dưới mặt đất), tại vị trí thông thoáng nhìn ra cửa chính để đón khí tài đi vào, phía sau phải có vách tường vững chắc (tọa sơn) và tránh đối diện nhà vệ sinh, gương lớn hay góc nhọn.",
      },
      {
        heading: "Bước 2: Sắp xếp vị trí tượng & vật phẩm chuẩn «Tả Tài – Hữu Địa»",
        detail:
          "Đứng từ ngoài nhìn vào: Tượng Thần Tài đặt bên TRÁI, tượng Ông Địa đặt bên PHẢI. Ở giữa hai Ngài đặt 3 hũ nhỏ: Gạo – Muối – Nước (để đến cuối năm mới thay). Chính giữa bàn thờ là bát hương (dán cố định đáy để không xê dịch).",
      },
      {
        heading: "Bước 3: Bày trí «Đông Bình – Tây Quả» & Khay 5 chén nước",
        detail:
          "Bên phải (từ ngoài nhìn vào) đặt lọ hoa tươi (hoa cúc vàng, hoa đồng tiền); bên trái đặt đĩa ngũ quả tươi. Phía trước bát hương đặt kỷ 5 chén nước xếp hình chữ Nhất hoặc chữ Thập (tượng trưng Ngũ Phương – Ngũ Hành). Ngoài cùng có thể đặt bát nước tụ thủy rắc cánh hoa tươi (Minh Đường Tụ Thủy).",
      },
      {
        heading: "Bước 4: Chăm sóc & Thắp hương hằng ngày",
        detail:
          "Mới lập bàn thờ nên thắp hương liên tục 100 ngày đầu để tụ khí (mỗi sáng 1 nén, thay nước sạch). Ngày Mùng 1, Rằm và Mùng 10 Âm lịch sắm thêm hoa quả tươi và lễ cúng chu đáo.",
      },
    ],
    taboos: [
      "Không đặt bàn thờ dưới gầm cầu thang, gần thùng rác hoặc nơi ẩm thấp thiếu ánh sáng.",
      "Không để hoa héo, trái cây hỏng hoặc nước cạn khô trên bàn thờ Thần Tài.",
      "Không dùng hoa giả, trái cây nhựa để thờ cúng.",
    ],
  },
  {
    id: "chon-nhang-tram-xong-nha",
    num: 4,
    title: "Cách Chọn Nhang Trầm Hương Sạch Tự Nhiên & Xông Trầm Tẩy Uế Nhà Cửa Đón Vượng Khí",
    badge: "HƯƠNG ĐẠO CỔ TRUYỀN • THANH LỌC KHÔNG GIAN",
    bannerImage: "/images/chua-huong.jpg",
    intro:
      "Nén hương là sợi dây kết nối tâm linh thanh khiết. Việc chọn nhang thảo mộc tự nhiên không hóa chất không chỉ giữ sự trang nghiêm cho bàn thờ mà còn bảo vệ sức khỏe đường hô hấp cho cả gia đình.",
    steps: [
      {
        heading: "Bước 1: Cách nhận biết nhang trầm sạch 100% tự nhiên",
        detail:
          "Nhang sạch có màu nâu gỗ tự nhiên (không nhuộm vàng rực), mùi thơm dịu ngọt ấm áp từ tinh dầu trầm/quế/khuynh diệp, khói mỏng nhẹ bay lên nhanh tan không gây cay mắt, và đặc biệt tàn hương rụng tự nhiên (nhang cuốn tàn cong tròn trắng muốt thường có tẩm axit photphoric hoặc hóa chất giữ tàn).",
      },
      {
        heading: "Bước 2: Quy tắc số nén hương khi thắp (Số Lẻ Dương Khí)",
        detail:
          "Thông thường ngày lễ/Mùng 1/Rằm thắp 3 nén (tượng trưng Thiên – Địa – Nhân hoặc Tam Bảo), ngày thường thắp 1 nén (Tâm hương nhất tâm). Không thắp số chẵn (2, 4) khi cúng Thần Linh – Gia Tiên.",
      },
      {
        heading: "Bước 3: Xông trầm tẩy uế dịp cuối năm, Nhập Trạch hoặc Khai Trương",
        detail:
          "Đốt nụ trầm hương hoặc bột trầm trong lư đồng/đỉnh xông, mở rộng các cửa sổ để lưu thông khí. Đi từ trong cùng ra cửa chính, từ tầng cao xuống tầng thấp theo chiều kim đồng hồ để dẫn uế khí ra ngoài và đón sinh khí mới.",
      },
    ],
    taboos: [
      "Tránh đốt quá nhiều hương cùng lúc trong phòng kín gây ngộp khói và nguy cơ hỏa hoạn.",
      "Không dùng miệng thổi tắt lửa trên nén hương (nên phẩy nhẹ bằng tay cho tắt ngọn lửa, giữ tàn đỏ).",
    ],
  },
];

// =========================================================================
// CẨM NANG MẸO VẶT GIA ĐÌNH & DÂN GIAN (Bổ sung chuẩn thực tế)
// =========================================================================
export interface HouseholdTipEntry {
  id: string;
  category: string;
  title: string;
  content: string;
}

export const CURATED_TIPS: HouseholdTipEntry[] = [
  {
    id: "tip-xao-thit",
    category: "Nấu ăn",
    title: "Cách pha chế thịt khi xào",
    content:
      "Khi ta làm món thịt lợn xào, đặc biệt là xào sệt, sau khi pha chế theo cách thường ngày xong, ta chỉ cần theo tỉ lệ 50g thịt trộn thêm 5g tinh bột (pha với ít nước cho hơi sệt) để ướp thêm, món thịt sau khi xào nấu sẽ mềm hơn và hấp dẫn hơn.",
  },
  {
    id: "tip-luoc-ga-da-vang",
    category: "Nấu ăn",
    title: "Bí quyết luộc gà cúng da vàng óng, không bị nứt",
    content:
      "Cho gà vào nồi nước lạnh ngay từ đầu (ngập thân gà), thêm 1 củ gừng đập dập, 1 củ hành tím nướng và ít muối. Đun sôi lăn tăn rồi hạ nhỏ lửa 15 phút, sau đó tắt bếp đậy vung om thêm 15 phút. Vớt gà ngâm ngay vào chậu nước đá lạnh 5 phút rồi phết hỗn hợp mỡ gà thắng với chút bột nghệ lên da sẽ bóng đẹp hoàn hảo.",
  },
  {
    id: "tip-nau-chao-khong-khe",
    category: "Nấu ăn",
    title: "Cách nấu cháo nhanh nhừ và không bị trào, không khê đáy nồi",
    content:
      "Vo gạo sạch rồi ngâm nước 30 phút (hoặc để ngăn đá 2 tiếng trước khi nấu giúp hạt gạo bung nhanh gấp đôi). Khi nước sôi, nhỏ vào nồi vài giọt dầu ăn hoặc đặt ngang một chiếc đũa gỗ lên miệng nồi sẽ chống trào hiệu quả.",
  },
  {
    id: "tip-khu-mui-tanh-ca",
    category: "Nấu ăn",
    title: "Khử sạch mùi tanh của cá trước khi kho hoặc nấu canh",
    content:
      "Ngoài việc cạo sạch màng đen trong bụng cá và bỏ máu dọc xương sống, hãy rửa cá bằng nước vo gạo hoặc chà xát nhẹ với muối hạt trộn nước cốt chanh/gừng đập dập rồi rửa lại nước sạch. Thịt cá vừa hết hẳn mùi tanh vừa săn chắc thơm ngon.",
  },
  {
    id: "tip-hoa-tuoi-lau-ngay-tet",
    category: "Chăm sóc cây & hoa",
    title: "Mẹo cắm hoa cúc, hoa ly bàn thờ tươi lâu suốt cả tuần",
    content:
      "Cắt vát gốc cành hoa 45 độ dưới vòi nước chảy để không khí không lọt vào mạch dẫn, tuốt sạch toàn bộ lá ngập dưới mặt nước tránh thối nước. Pha vào bình nước cắm hoa 1 viên vitamin B1 nghiền nhỏ hoặc 1 thìa đường + vài giọt nước cốt chanh, thay nước mỗi 2 ngày.",
  },
  {
    id: "tip-lau-do-dong-ban-tho",
    category: "Vệ sinh nhà cửa",
    title: "Cách đánh bóng đỉnh đồng, lư hương bàn thờ sáng như mới",
    content:
      "Trộn đều nước cốt 1 quả chanh với 2 thìa muối mịn (hoặc baking soda) thành hỗn hợp sệt, dùng khăn mềm thoa đều lên bề mặt đồ đồng và chà nhẹ theo vòng tròn, sau đó rửa lại nước ấm và lau khô ngay bằng khăn sạch. Đồ đồng sẽ sáng bóng tự nhiên mà không cần hóa chất độc hại.",
  },
  {
    id: "tip-tay-vet-ban-ao-trang",
    category: "Quần áo & Vải vóc",
    title: "Tẩy sạch vết ố vàng ở cổ áo trắng bằng giấm và baking soda",
    content:
      "Trộn 2 thìa baking soda với ít nước ấm thành hỗn hợp sệt, bôi lên vùng cổ áo bị ố vàng, nhỏ thêm vài giọt giấm trắng để sủi bọt nhẹ trong 15 phút rồi chà nhẹ bằng bàn chải mềm và giặt như bình thường.",
  },
  {
    id: "tip-khu-mui-tu-lanh",
    category: "Khử mùi & Côn trùng",
    title: "Khử mùi hôi tủ lạnh tự nhiên bằng vỏ cam, bã cà phê hoặc trà khô",
    content:
      "Đặt một chén nhỏ chứa bã cà phê rang đã phơi khô, vỏ cam quýt tươi hoặc túi trà xanh khô vào góc ngăn mát tủ lạnh. Chỉ sau 1 đêm, mùi thức ăn lẫn lộn sẽ biến mất và thay bằng hương thơm dịu nhẹ.",
  },
  {
    id: "tip-duoi-muoi-bang-sa",
    category: "Khử mùi & Côn trùng",
    title: "Đuổi muỗi và côn trùng an toàn bằng sả và vỏ bưởi khô",
    content:
      "Đập dập vài nhánh sả tươi cắm vào lọ nước đặt góc phòng hoặc đun nồi nước sả + vỏ cam bưởi xông nhẹ trong nhà vào chiều tối. Tinh dầu tự nhiên giúp đuổi muỗi rất hiệu quả và an toàn cho trẻ nhỏ.",
  },
  {
    id: "tip-bao-quan-banh-chung",
    category: "Bảo quản thực phẩm",
    title: "Cách bảo quản bánh chưng, bánh tét lâu ngày không bị mốc hay lại gạo",
    content:
      "Sau khi vớt bánh chưng nên rửa sạch nhựa lá bằng nước sôi để nguội rồi ép ráo nước hoàn toàn. Treo nơi thoáng mát hoặc bọc kín màng bọc thực phẩm để ngăn mát tủ lạnh; khi ăn hấp cách thủy hoặc rán bằng nước lọc (rán không dầu) bánh sẽ mềm dẻo như mới luộc.",
  },
  {
    id: "tip-giai-cam-gung-mat-ong",
    category: "Sức khỏe dân gian",
    title: "Pha trà gừng mật ong đúng cách giúp giữ ấm bụng, ngừa cảm lạnh",
    content:
      "Thái 3–5 lát gừng tươi hãm với 200ml nước sôi trong 5 phút, đợi nước nguội xuống khoảng 50–60°C rồi mới thêm 1 thìa mật ong nguyên chất và vài giọt chanh. Không cho mật ong vào nước đang sôi 100°C để giữ trọn vẹn enzym quý.",
  },
  {
    id: "tip-bao-quan-rau-xanh",
    category: "Bảo quản thực phẩm",
    title: "Giữ rau xanh tươi giòn cả tuần trong tủ lạnh",
    content:
      "Nhặt sạch lá úa nhưng không rửa nước trước khi cất. Lót 1–2 tờ khăn giấy thấm ẩm vào hộp hoặc túi zip rồi cho rau vào đậy kín. Khăn giấy sẽ hút hơi ẩm thừa giúp rau không bị úng nát.",
  },
  {
    id: "tip-tay-mui-toi-tay",
    category: "Đời sống & Gia đình",
    title: "Khử sạch mùi tỏi, hành bám trên tay chỉ trong 10 giây",
    content:
      "Sau khi băm tỏi hoặc hành, đừng vội dùng xà phòng ngay mà hãy chà nhẹ hai bàn tay lên bề mặt thìa inox hoặc bồn rửa bằng thép không gỉ dưới dòng nước lạnh trong 10–15 giây. Ion kim loại sẽ trung hòa hợp chất lưu huỳnh gây mùi ngay lập tức.",
  },
  {
    id: "tip-chua-nac-cut",
    category: "Sức khỏe dân gian",
    title: "Mẹo dân gian hết nấc cụt nhanh chóng chỉ sau 30 giây",
    content:
      "Uống chậm rãi 7–9 ngụm nước ấm nhỏ liên tiếp (nam 7 ngụm, nữ 9 ngụm theo mẹo dân gian) kết hợp hít sâu nín thở nhẹ 5 giây rồi thở ra từ từ giúp cơ hoành ổn định lại ngay lập tức.",
  },
];
