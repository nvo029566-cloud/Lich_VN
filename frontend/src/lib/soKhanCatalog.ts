import type { RegionKey, SoKhanTemplate } from "./vankhanData";
import { SO_KHAN_TEMPLATES } from "./vankhanData";

export type SoQuickGroup =
  | "Tất cả"
  | "Nhà đất"
  | "Cúng xe"
  | "Mua đất"
  | "Xuất hành / Nhậm chức"
  | "Giỗ & Mộ phần"
  | "Thần Tài / Mở hàng"
  | "Lễ Tết & Rằm"
  | "Cưới hỏi & Gia đạo"
  | "Chùa & Cầu an";

export const SO_QUICK_GROUPS: SoQuickGroup[] = [
  "Tất cả",
  "Nhà đất",
  "Cúng xe",
  "Mua đất",
  "Xuất hành / Nhậm chức",
  "Giỗ & Mộ phần",
  "Thần Tài / Mở hàng",
  "Lễ Tết & Rằm",
  "Cưới hỏi & Gia đạo",
  "Chùa & Cầu an",
];

export interface ExtendedSoKhan extends SoKhanTemplate {
  groups: SoQuickGroup[];
}

interface CompactSoSpec {
  id: string;
  title: string;
  subtitle: string;
  groups: SoQuickGroup[];
  offerings?: Record<RegionKey, string[]>;
  bowingRule?: string;
  deities: string[];
  purpose: string;
  wishes: string;
  closingNote?: string;
  fullContent?: string;
}

const DEFAULT_OFFERINGS: Record<RegionKey, string[]> = {
  BAC: [
    "Hương trầm sạch, hoa tươi (hoa cúc vàng hoặc hoa hồng đỏ), 1 đĩa trầu cau têm cánh phượng",
    "Mâm ngũ quả tươi theo mùa, 3 chén nước sạch, 3 chén rượu trắng, 1 đĩa xôi gấc hoặc gà luộc tùy tâm",
    "Đèn nến trang nghiêm, 1 bát gạo, 1 bát muối, tiền vàng lễ theo phong tục địa phương",
  ],
  TRUNG: [
    "Hoa cúc vàng hoặc hoa huệ tươi, trầu cau, mâm trái cây 5 loại tươi ngon",
    "3 chén trà nóng, 3 chén rượu trắng, đĩa xôi đậu hoặc lễ mặn/chay thanh tịnh",
    "Hương thơm, đèn nến sáng, giấy tiền vàng bạc chuẩn lệ Trung Bộ",
  ],
  NAM: [
    "Mâm ngũ quả (cầu – dừa – đủ – xài – sung), hoa cúc vạn thọ hoặc hoa đồng tiền",
    "3 chung trà, 3 chung rượu, xôi chè (chè trôi nước/đậu trắng) hoặc bộ Tam Sên tùy nghi lễ",
    "Đĩa gạo muối, trầu cau, nhang trầm thơm và đèn cầy trang trọng",
  ],
};

const DEFAULT_BOWING =
  "Thắp 3 nén hương trầm (số lẻ). Trước khi đọc bài khấn vái 3 vái, đọc rõ ràng thành tâm, khấn xong lạy 4 lạy 3 vái (nếu lễ Phật thì lạy 3 lạy).";

function buildStandardPrayer(spec: CompactSoSpec): string {
  const deityLines = spec.deities.map((d) => `- ${d}`).join("\n");
  return `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
${deityLines}

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm sửa hương hoa lễ vật, quả cau lá trầu, trà quả tịnh tài, thắp nén tâm hương dâng lên trước án, có lời kính cáo:

${spec.purpose}

Cúi xin chư vị Tôn thần${spec.closingNote ? ` ${spec.closingNote}` : ""} giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho gia đình chúng con: ${spec.wishes}

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`;
}

const EXTRA_SPECS: CompactSoSpec[] = [
  // ===== NHÀ ĐẤT & XÂY DỰNG =====
  {
    id: "cat-noc-do-mai",
    title: "Văn Khấn Lễ Cất Nóc / Đổ Mái (Lễ Thượng Lương)",
    subtitle: "Cúng Thần Linh khi gác đòn dông, đổ mái bằng hoàn thiện khung nhà",
    groups: ["Nhà đất"],
    offerings: {
      BAC: [
        "1 con gà trống luộc nguyên con, 1 đĩa xôi gấc, 1 đĩa muối gạo, 1 đĩa bánh chưng",
        "Mâm ngũ quả, lọ hoa hồng đỏ (9 bông), 3 chén rượu, 3 chén trà, 5 lá trầu + 5 quả cau",
        "1 bộ quần áo Quan Thần Linh (mũ, hia, kiếm trắng), tiền vàng ngũ phương",
      ],
      TRUNG: [
        "Gà trống luộc, đĩa xôi đậu xanh, bộ Tam Sên, trầu cau, rượu trà",
        "Mâm ngũ quả tươi, hoa cúc vàng, giấy tiền vàng mã thượng lương",
        "Bàn lễ đặt nơi cao ráo hướng ra cửa chính hoặc ngay tại tầng mái",
      ],
      NAM: [
        "Gà luộc hoặc heo quay, bộ Tam Sên, 3 chén xôi, 3 chén chè trôi nước",
        "Mâm ngũ quả, hoa cúc vạn thọ, 3 chung rượu, 3 chung trà, gạo muối",
        "Giấy cúng cất nóc, 2 cây đèn cầy đỏ thắp sáng trang trọng",
      ],
    },
    bowingRule:
      "Làm lễ vào giờ Hoàng Đạo hợp tuổi gia chủ (hoặc người mượn tuổi). Thắp 3 nén hương, vái 3 vái, đọc văn khấn xong lạy 4 lạy 3 vái rồi tiến hành đổ mẻ bê tông / gác thanh xà đầu tiên.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Quan Đương niên Hành khiển Thái Tuế chí đức Tôn thần.",
      "Con kính lạy các ngài Bản cảnh Thành Hoàng, Thổ Địa Long Mạch, Định Phúc Táo Quân cùng chư vị Tôn thần cai quản trong khu vực này.",
    ],
    purpose:
      "Hôm nay tín chủ con chọn được ngày lành tháng tốt, kính cẩn làm lễ Cất Nóc / Đổ Mái (Thượng Lương) cho ngôi dương cơ trụ trạch đang xây dựng tại địa chỉ: {{address}}.",
    wishes:
      "việc đổ mái cất nóc diễn ra thuận buồm xuôi gió, thợ thầy bình an vô sự, công trình bền vững trăm năm, ngôi nhà hội tụ vượng khí, sau này con cháu an cư lạc nghiệp, gia đạo hưng thịnh, vạn sự cát tường.",
    fullContent: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Kim niên Đương cai Thái Tuế chí đức Tôn thần, {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.
- Con kính lạy ngài Bản cảnh Thành Hoàng chư vị Đại Vương.
- Con kính lạy ngài Bản xứ Thần Linh Thổ Địa, ngài Bản gia Táo Quân, Long Mạch, Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần.
- Con kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, nội ngoại Gia Tiên.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay tín chủ con chọn được ngày lành tháng tốt, kính cẩn tiến hành nghi lễ Cất Nóc (Thượng Lương / Đổ Mái) cho ngôi dương cơ trụ trạch đang xây dựng tại địa chỉ: {{address}}.
Phần khung thô công trình đến nay đã cơ bản hoàn thành. Tín chủ con thành tâm sắm sửa lễ vật, hương hoa đăng trà quả thực, quả cau lá trầu dâng lên trước án, kính cẩn tấu trình:

Cúi xin chư vị Tôn thần, Quan Đương Niên, Thổ Địa Long Mạch, cùng các ngài Thần Linh cai quản khu đất này giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.
Chúng con lại kính mời các cụ Gia Tiên nội ngoại cùng về chứng giám tâm thành, thụ hưởng lễ vật.

Nhờ ơn chư vị Thần Linh và Tổ Tiên phù hộ độ trì, công trình xây dựng của chúng con thời gian qua đã tiến hành suôn sẻ, thợ thuyền bình an vô sự. Nay tiến hành lễ Cất Nóc Thượng Lương, cúi xin các Ngài tiếp tục phù hộ độ trì cho phần hoàn thiện sắp tới được vẹn toàn tốt đẹp, công trình bền vững trăm năm, gia đình sau này dọn đến an cư lạc nghiệp, vạn sự hanh thông, tai qua nạn khỏi, làm ăn phát tài, gia đạo hưng thịnh.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "sua-chua-cai-tao-nha",
    title: "Văn Khấn Lễ Sửa Chữa, Cải Tạo & Phá Dỡ Nhà Cửa",
    subtitle: "Xin phép Thổ Công & Gia Tiên trước khi sửa nhà, cơi nới, sơn sửa",
    groups: ["Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    purpose:
      "Nay vì ngôi nhà tại địa chỉ {{address}} đã qua thời gian sử dụng, gia đình chúng con chọn ngày lành tháng tốt xin phép tiến hành sửa chữa, cải tạo lại cho khang trang vững chãi hơn.",
    wishes:
      "quá trình thi công sửa chữa được suôn sẻ an toàn, không gặp trở ngại, thợ thuyền mạnh khỏe, công việc sớm hoàn thành viên mãn, gia trạch bình an.",
    closingNote: "và Gia Tiên nội ngoại",
  },
  {
    id: "ta-dat-hoan-cong",
    title: "Văn Khấn Lễ Tạ Đất & Hoàn Công Cuối Năm",
    subtitle: "Tạ ơn Thổ Công, Long Mạch sau khi xây xong nhà hoặc dịp cuối năm",
    groups: ["Nhà đất", "Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản gia Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Tài Thần, Thổ Địa cai quản trong khu vực này.",
    ],
    purpose:
      "Tín chủ con thành tâm làm lễ Tạ Đất (Hoàn Công) tại địa chỉ {{address}}, cảm tạ công đức chư vị Tôn thần đã che chở cho ngôi nhà và toàn thể gia đình trong suốt thời gian qua được bình an yên ổn.",
    wishes:
      "long mạch hưng vượng, đất đai yên lành, âm siêu dương thái, gia đạo hòa thuận, sức khỏe dồi dào, tài lộc tăng tiến, bốn mùa không hạn ách nào xâm.",
  },
  {
    id: "an-vi-bat-huong",
    title: "Văn Khấn Lễ An Vị Bát Hương / Lập Bàn Thờ Mới",
    subtitle: "Thỉnh chư vị Thần Linh & Gia Tiên giáng ngự khi bốc bát hương mới",
    groups: ["Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy Tổ tiên nội ngoại, Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội cùng chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con thành tâm thiết lập bàn thờ, bốc mới và làm lễ An Vị bát hương thờ Thần Linh, Gia Tiên (và Bà Cô Ông Mãnh) tại địa chỉ {{address}}.",
    wishes:
      "các Ngài và chư vị Hương linh hoan hỷ giáng lâm an vị tại bát hương mới, chứng giám tấm lòng hiếu kính của con cháu, phù hộ cho gia đạo bình an, phúc lộc trường tồn.",
    closingNote: "cùng Tiên Tổ nội ngoại",
  },
  {
    id: "chuyen-ban-tho",
    title: "Văn Khấn Lễ Chuyển Bàn Thờ / Di Dời Bát Hương",
    subtitle: "Xin phép Thần Linh & Gia Tiên khi chuyển vị trí bàn thờ hoặc chuyển nhà",
    groups: ["Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản gia Thổ Công, Táo Quân, Long Mạch Tôn thần.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Nay nhân duyên gia đình sắp xếp lại nơi ăn chốn ở tại {{address}}, tín chủ con thành tâm làm lễ cáo yết xin phép được di chuyển bàn thờ và bát hương sang vị trí mới trang nghiêm, sạch đẹp hơn.",
    wishes:
      "việc di dời diễn ra trang trọng, nhẹ nhàng, không phạm điều sơ suất; cúi xin chư vị Tôn thần và Gia Tiên hoan hỷ chứng giám, tiếp tục che chở cho toàn gia bình an.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "tia-chan-nhang-bao-sai",
    title: "Văn Khấn Xin Tỉa Chân Nhang & Bao Sái Bàn Thờ Cuối Năm",
    subtitle: "Cáo lễ xin phép rút tỉa chân hương, lau dọn bàn thờ dịp cuối năm",
    groups: ["Nhà đất", "Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, Bản xứ Thổ Địa, Bản gia Táo Quân.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con thành tâm xin phép chư vị Tôn thần và Gia Tiên cho con cháu được tiến hành rút tỉa chân nhang (giữ lại số lẻ trang nghiêm) và bao sái lau dọn bàn thờ bằng nước thảo mộc thơm sạch để đón sinh khí mới.",
    wishes:
      "chư vị tạm lánh phút chốc để con cháu dọn dẹp chu toàn, sau khi hoàn tất kính thỉnh các Ngài hồi vị, ban phúc lộc bình an cho cả gia đình.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "dao-gieng-lap-bep",
    title: "Văn Khấn Lễ Khởi Công Đào Giếng / Lập Bếp Mới",
    subtitle: "Cáo yết Thủy Thần, Long Mạch và Táo Phủ Thần Quân khi mở bếp/đào giếng",
    groups: ["Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Long Mạch Tôn thần, Thủy Phủ Tôn thần.",
      "Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con thành tâm sắm lễ xin phép khởi công đào giếng / thiết lập gian bếp mới tại địa chỉ {{address}} để phục vụ sinh hoạt ăn uống hằng ngày của gia đình.",
    wishes:
      "nguồn nước trong lành ngọt mát, bếp lửa luôn đỏ ấm no, gia đạo hòa thuận, sức khỏe dồi dào, tránh mọi tai ương hỏa hoạn.",
  },
  {
    id: "tran-trach-xong-nha",
    title: "Văn Khấn Lễ Trấn Trạch, Xông Nhà Tẩy Uế Đón Sinh Khí",
    subtitle: "Tẩy uế khí cũ, kích hoạt dương khí cho nhà mới mua hoặc mới thuê",
    groups: ["Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy các ngài Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần, Địa Chúa Long Mạch Tôn thần.",
    ],
    purpose:
      "Hôm nay ngày lành giờ tốt, tín chủ con thành tâm đốt trầm hương thảo mộc làm lễ xông nhà tẩy uế, trấn trạch an gia tại địa chỉ {{address}}.",
    wishes:
      "mọi uế khí, tà khí tiêu tan, sinh khí cát tường hội tụ, trong nhà ngoài ngõ bình yên thanh tịnh, người sống nơi đây thân tâm an lạc, tài lộc hưng vượng.",
  },

  // ===== MUA ĐẤT & BẤT ĐỘNG SẢN =====
  {
    id: "mua-dat-nhan-so",
    title: "Văn Khấn Lễ Mua Đất / Nhận Sổ Đỏ & Sang Nhượng Nhà Đất",
    subtitle: "Cáo yết Thổ Địa khi hoàn tất mua đất, nhận giấy chứng nhận quyền sử dụng đất",
    groups: ["Mua đất", "Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa Long Mạch Tôn thần.",
      "Con kính lạy các vị Tiền chủ, Hậu chủ ngụ tại thửa đất này.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con đã hoàn tất thủ tục nhận chuyển nhượng / mua mảnh đất (ngôi nhà) tại địa chỉ {{address}}. Con thành tâm sắm lễ trình báo chư vị Thần Linh Thổ Địa và các vị Tiền chủ để chính thức nhận đất an cư / đầu tư.",
    wishes:
      "mảnh đất lành tụ phúc, giấy tờ pháp lý hanh thông trọn vẹn, không xảy ra tranh chấp, từ nay đất sinh tài lộc, gia chủ bình an vượng phát.",
  },
  {
    id: "nhan-ban-giao-can-ho",
    title: "Văn Khấn Lễ Nhận Bàn Giao Căn Hộ Chung Cư / Nhà Phố",
    subtitle: "Khấn Thần Linh bản xứ ngày nhận chìa khóa căn hộ mới",
    groups: ["Mua đất", "Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Táo Phủ Thần Quân cai quản khu vực tòa nhà này.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con chính thức nhận bàn giao chìa khóa căn hộ / ngôi nhà tại địa chỉ {{address}}. Con thành tâm dâng lễ trình báo chư vị Tôn thần.",
    wishes:
      "việc nghiệm thu, hoàn thiện nội thất suôn sẻ thuận lợi, căn nhà tràn đầy sinh khí, đón nhiều niềm vui và tài lộc cho cả gia đình.",
  },
  {
    id: "cung-ban-dat-nha",
    title: "Văn Khấn Xin Phép Thổ Công Bán Nhà / Bán Đất Thuận Lợi",
    subtitle: "Cầu duyên lành gặp khách thiện chí khi cần sang nhượng nhà đất",
    groups: ["Mua đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản xứ Thổ Địa Long Mạch Tôn thần, ngài Tiền chủ Hậu chủ.",
    ],
    purpose:
      "Vì nhu cầu cuộc sống và kế hoạch gia đình, nay tín chủ con có nguyện vọng sang nhượng lại ngôi nhà / thửa đất tại địa chỉ {{address}}. Con thành tâm thắp hương cáo lễ xin phép chư vị Tôn thần chứng giám.",
    wishes:
      "sớm gặp được người hữu duyên, khách mua thiện chí, giao dịch mua bán thuận buồm xuôi gió, đôi bên đều hoan hỷ, mọi thủ tục nhanh chóng tốt đẹp.",
  },
  {
    id: "muon-tuoi-chuoc-nha",
    title: "Văn Khấn Lễ Chuộc Nhà (Hoàn Trả Thủ Tục Mượn Tuổi Làm Nhà)",
    subtitle: "Làm lễ nhận lại nhà sau khi hoàn công với người được mượn tuổi",
    groups: ["Mua đất", "Nhà đất"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Quan Đương niên Thái Tuế, ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa Long Mạch Tôn thần.",
    ],
    purpose:
      "Trước đây khi khởi công xây dựng tại {{address}}, do tuổi gia chủ chưa thuận nên đã làm lễ mượn tuổi người thân đứng ra động thổ. Nay công trình đã hoàn mãn, gia chủ chọn ngày lành tháng tốt làm lễ chuộc nhà và nhập trạch chính thức.",
    wishes:
      "chư vị Tôn thần chứng giám cho lễ bàn giao viên mãn, phù hộ cho cả gia chủ lẫn người cho mượn tuổi đều được mạnh khỏe bình an, phúc lộc dồi dào.",
  },

  // ===== CÚNG XE =====
  {
    id: "cung-xe-moi",
    title: "Văn Khấn Cúng Xe Mới Mua (Ô Tô, Xe Máy – Thượng Lộ Bình An)",
    subtitle: "Trình báo Thần Linh khi nhận xe mới, cầu đi lại bình an mọi nẻo đường",
    groups: ["Cúng xe"],
    offerings: {
      BAC: [
        "1 đĩa trái cây ngũ quả tươi, 1 lọ hoa cúc vàng, 1 đĩa xôi gấc + gà luộc (hoặc đồ chay)",
        "1 đĩa gạo muối, 3 chén nước lọc, 3 chén rượu trắng, 1 đĩa trầu cau",
        "Hương thơm, 2 cây nến đỏ, tiền vàng đặt trên bàn nhỏ trước đầu xe hướng ra ngoài",
      ],
      TRUNG: [
        "Hoa cúc vàng, mâm ngũ quả, xôi đậu, gà luộc hoặc bánh kẹo",
        "3 chén trà, 3 chén rượu, gạo muối, giấy tiền vàng mã cúng xe",
        "Đặt mâm lễ phía trước đầu xe quay ra hướng Cát",
      ],
      NAM: [
        "1 bình hoa cúc, 1 đĩa trái cây tươi, 1 đĩa mặn (heo quay/gà luộc) hoặc chè xôi",
        "3 chung trà, 3 chung rượu, 1 đĩa gạo muối, 2 cây đèn cầy, giấy cúng xe",
        "Xong lễ rắc gạo muối xung quanh bánh xe cầu thượng lộ bình an",
      ],
    },
    bowingRule:
      "Đặt bàn lễ trước đầu xe ngoài trời, quay đầu xe về hướng tốt hợp tuổi chủ xe. Thắp 3 nén hương, đọc văn khấn thành tâm rồi lạy 4 lạy 3 vái; hóa vàng xong rắc nhẹ gạo muối quanh xe.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Quan Đương niên, ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, các vị Lộ Thần – Thần Linh cai quản mọi nẻo đường.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con mới sắm phương tiện giao thông (xe ô tô / xe máy) để phục vụ đi lại và làm ăn. Con thành tâm sửa biện hương hoa lễ vật dâng cúng trước đầu xe kính trình chư vị Tôn thần.",
    wishes:
      "mỗi khi xe lăn bánh đều được thượng lộ bình an, đi đến nơi về đến chốn, tránh mọi va chạm rủi ro, máy móc bền bỉ, tay lái vững vàng, làm ăn hanh thông gặp nhiều may mắn.",
  },
  {
    id: "cung-xe-hang-thang",
    title: "Văn Khấn Cúng Xe Hàng Tháng (Ngày Mùng 2 & 16 Âm Lịch)",
    subtitle: "Cúng cầu bình an định kỳ cho xe gia đình và xe kinh doanh vận tải",
    groups: ["Cúng xe"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy các vị Tôn thần bản xứ, Lộ Thần cai quản trên mọi cung đường và chư vị vong linh vãng lai.",
    ],
    purpose:
      "Hôm nay là ngày {{lunarDate}} (Mùng 2 / 16 Âm lịch), tín chủ con thành tâm sắm lễ hương hoa, trái cây, gạo muối cúng xe tại {{address}}.",
    wishes:
      "mọi chuyến xe trong tháng đều bình an vô sự, đường đi thông thoáng, người ngồi trên xe an toàn khỏe mạnh, công việc vận tải thuận lợi phát tài.",
  },
  {
    id: "cung-xe-dau-nam",
    title: "Văn Khấn Khai Xuân Xuất Xe Đầu Năm (Kinh Doanh Vận Tải)",
    subtitle: "Cúng khởi hành chuyến xe đầu năm mới cầu phát lộc bình an",
    groups: ["Cúng xe", "Xuất hành / Nhậm chức"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Quan Đương Niên Thái Tuế, chư vị Thần Linh cai quản đường xá bốn phương.",
    ],
    purpose:
      "Nhân dịp đầu xuân năm mới {{yearCanChi}}, tín chủ con chọn giờ Hoàng Đạo làm lễ khai xuân xuất xe đầu năm tại {{address}}.",
    wishes:
      "cả năm mới bánh xe quay đều phát tài phát lộc, thượng lộ bình an, khách hàng tin yêu, vạn dặm hanh thông.",
  },

  // ===== XUẤT HÀNH, NHẬM CHỨC & CÔNG DANH =====
  {
    id: "xuat-hanh-dau-nam",
    title: "Văn Khấn Xuất Hành Đầu Năm Mới (Đón Hỷ Thần – Tài Thần)",
    subtitle: "Khấn Gia Tiên & Thần Linh trước khi bước chân ra khỏi nhà đầu năm",
    groups: ["Xuất hành / Nhậm chức", "Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Quan Đương Niên Thái Tuế chí đức Tôn thần.",
      "Con kính lạy Bản gia Thổ Công, Táo Quân và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Nhân dịp đầu xuân năm mới {{yearCanChi}}, tín chủ con chọn ngày lành giờ Hoàng Đạo làm lễ cáo yết xin xuất hành đón hướng Cát Thần (Hỷ Thần / Tài Thần).",
    wishes:
      "bước chân ra đi gặp quý nhân phù trợ, bốn mùa bình an, công danh sự nghiệp tấn tới, tài lộc dồi dào, vạn sự như ý.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "xuat-hanh-di-xa",
    title: "Văn Khấn Xuất Hành Đi Công Tác, Du Học & Định Cư Xa",
    subtitle: "Cáo yết Tổ tiên trước chuyến đi xa cầu bình an, thành công",
    groups: ["Xuất hành / Nhậm chức"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay tín chủ con (hoặc con cháu trong gia đình) chuẩn bị lên đường đi công tác / du học / làm việc phương xa. Trước giờ khởi hành, con thành tâm thắp nén tâm hương kính cáo Tổ tiên và Thần Linh.",
    wishes:
      "thượng lộ bình an, nơi đất khách quê người gặp nhiều quý nhân giúp đỡ, sức khỏe dồi dào, học hành công việc thành đạt rạng rỡ.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "nham-chuc-cong-viec-moi",
    title: "Văn Khấn Nhậm Chức / Nhận Công Việc Mới & Thăng Tiến",
    subtitle: "Cáo yết Gia Tiên & Thần Linh ngày nhận trọng trách, vị trí mới",
    groups: ["Xuất hành / Nhậm chức"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Quan Đương Niên, chư vị Thần Linh bản xứ.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, tín chủ con chính thức nhận chức vụ / công việc mới. Con thành tâm sắm lễ hương hoa kính báo Tổ tiên và chư vị Tôn thần.",
    wishes:
      "trí tuệ sáng suốt, làm việc công minh hiệu quả, được cấp trên tin tưởng, đồng nghiệp yêu mến, sự nghiệp vững vàng thăng tiến bền lâu.",
    closingNote: "và Tổ tiên",
  },
  {
    id: "cau-thi-cu-khai-but",
    title: "Văn Khấn Cầu Thi Cử Đỗ Đạt / Khai Bút Đầu Xuân",
    subtitle: "Kính lễ Đức Khổng Tử, Văn Xương Đế Quân & Gia Tiên trước kỳ thi",
    groups: ["Xuất hành / Nhậm chức", "Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy Đức Văn Xương Đế Quân, Đức Khổng Tử Tiên Sư cùng chư vị Thánh Hiền.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay tín chủ con thành tâm thắp hương làm lễ khai bút / kính cáo trước kỳ thi quan trọng sắp tới, nguyện chăm chỉ dùi mài kinh sử, giữ tâm bình tĩnh sáng suốt.",
    wishes:
      "đầu óc minh mẫn, nhớ bài thông suốt, làm bài trôi chảy đạt điểm cao, thi cử đỗ đạt bảng vàng như ý nguyện.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "ky-ket-hop-dong",
    title: "Văn Khấn Ngày Ký Kết Hợp Đồng & Hợp Tác Kinh Doanh",
    subtitle: "Cầu ký kết suôn sẻ, đối tác uy tín, sinh lời bền vững",
    groups: ["Xuất hành / Nhậm chức", "Thần Tài / Mở hàng"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Thần Tài vị tiền, ngài Thổ Địa Long Mạch Tôn thần.",
    ],
    purpose:
      "Hôm nay ngày lành giờ tốt, tín chủ con tiến hành ký kết hợp đồng kinh doanh / hợp tác dự án mới. Con thành tâm dâng hương kính báo chư vị Tôn thần.",
    wishes:
      "buổi ký kết diễn ra thuận lợi tốt đẹp, đôi bên hợp tác chân thành bền chặt, dự án triển khai trôi chảy, mang lại tài lộc hưng vượng.",
  },

  // ===== THẦN TÀI & MỞ HÀNG =====
  {
    id: "via-than-tai-mung-10",
    title: "Văn Khấn Ngày Vía Thần Tài (Mùng 10 Tháng Giêng)",
    subtitle: "Lễ lớn nhất năm dâng Thần Tài cầu phát tài phát lộc suốt 12 tháng",
    groups: ["Thần Tài / Mở hàng", "Lễ Tết & Rằm"],
    offerings: {
      BAC: [
        "1 bộ Tam Sên (thịt ba chỉ luộc, 3 trứng luộc, 3 con tôm/cua luộc), gà luộc hoặc thịt quay, xôi gấc",
        "Hoa cúc vàng / hoa đồng tiền, mâm ngũ quả, 5 chén nước, 3 chén rượu, 1 đĩa gạo muối",
        "Giấy tiền vàng mã Thần Tài, 2 cây nến sáng (có thể đặt chỉ vàng cầu lộc trên bàn thờ rồi cất giữ)",
      ],
      TRUNG: [
        "Bộ Tam Sên, thịt heo quay, bánh hỏi, hoa đồng tiền, ngũ quả tươi",
        "5 chén nước lọc, 3 chén trà, trầu cau, bánh kẹo, giấy tiền Thần Tài",
      ],
      NAM: [
        "Cá lóc nướng trui nguyên con (để nguyên vảy, đầu, đuôi), bộ Tam Sên, thịt heo quay",
        "Hoa cúc vạn thọ, mâm ngũ quả, 5 chung nước, 1 ly cà phê đen, bánh bao, tiền vàng",
      ],
    },
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy ngài Thần Tài tiền vị và các ngài Thần Linh Thổ Địa cai quản trong xứ này.",
    ],
    purpose:
      "Hôm nay là ngày Mùng 10 tháng Giêng — Ngày Vía Thần Tài năm {{yearCanChi}}. Tín chủ con thành tâm sắm sửa lễ vật, bộ Tam Sên, hương hoa trà quả kính dâng trước án Thần Tài.",
    wishes:
      "cả năm mới kinh doanh phát đạt, buôn may bán đắt, khách hàng đông đúc, tài lộc ùn ùn kéo đến, tiền vào như nước, gia đạo an khang thịnh vượng.",
  },
  {
    id: "cung-co-hon-mung-2-16",
    title: "Văn Khấn Cúng Cô Hồn / Chúng Sinh (Mùng 2, 16 ÂL & Rằm Tháng 7)",
    subtitle: "Bố thí cháo loãng, gạo muối ngoài trời cho thập loại chúng sinh",
    groups: ["Thần Tài / Mở hàng", "Lễ Tết & Rằm"],
    offerings: {
      BAC: [
        "1 nồi cháo trắng nấu loãng múc ra 12 chén nhỏ, 1 đĩa gạo, 1 đĩa muối",
        "Bỏng ngô, bánh đa, khoai lang luộc, mía chặt khúc nhỏ, kẹo bánh chia nhiều phần",
        "Quần áo chúng sinh giấy nhiều màu, tiền vàng, 3 ly nước nhỏ, đặt bàn ngoài sân/vỉa hè vào chiều tối",
      ],
      TRUNG: [
        "Cháo trắng loãng, xôi chè nhỏ, bánh tráng nướng, khoai sắn luộc, mía cắt khúc",
        "Gạo muối, nước lọc, giấy tiền quần áo chúng sinh cúng ngoài trời",
      ],
      NAM: [
        "Cháo trắng, đĩa gạo muối, cốm nổ, bánh kẹo, trái cây nhỏ, mía cắt khúc",
        "Nước lọc, nhang thơm, giấy tiền quần áo cúng cô hồn đặt trước cửa vào chiều tối",
      ],
    },
    bowingRule:
      "Bắt buộc cúng ngoài trời (trước sân hoặc vỉa hè), không cúng trong nhà. Thời điểm tốt nhất từ 17h đến 19h chiều tối. Xong lễ rải gạo muối ra 4 phương, không mang đồ cúng cô hồn vào nhà.",
    deities: [
      "Con kính lạy Đức Địa Tạng Vương Bồ Tát, Đức Mục Kiền Liên Tôn Giả.",
      "Con kính lạy các ngài Bản cảnh Thành Hoàng, Thổ Địa cai quản khu vực này.",
    ],
    purpose:
      "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sửa biện cháo trắng, gạo muối, bánh trái cúng thí thực cho thập loại cô hồn, chiến sĩ trận vong, đồng bào tử nạn, các hương linh không nơi nương tựa qua lại nơi đây.",
    wishes:
      "chư vị hương linh thụ hưởng lễ vật no đủ, buông bỏ chấp niệm, sớm siêu sinh tịnh độ, không quấy nhiễu gia trạch, phù hộ cho xóm giềng và gia đình bình an thuận lợi.",
    fullContent: `Nam mô A Di Đà Phật! (3 lần)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con lạy Đức Phật A Di Đà.
- Con lạy Đức Đại Bi Quán Thế Âm Bồ Tát.
- Con lạy Táo Phủ Thần Quân Chính Thần cùng chư vị Thần Linh bản xứ.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con là: {{ownerName}} — Ngụ tại: {{address}}.

Kính thỉnh chư vị cô hồn, thập loại chúng sinh:
Đại Thánh Khảo Giáo – A Nan Đà Tôn Giả,
Tiếp chúng sinh không mả, không mồ bốn phương.
Gốc cây, xó chợ, đầu đường,
Không nơi nương tựa đêm ngày lang thang.
Quanh năm đói rét cơ hàn,
Không manh áo mỏng che làn heo may.
Cô hồn Nam Bắc Đông Tây,
Trẻ già trai gái về đây hợp đoàn.
Dù rằng chết uổng, chết oan,
Chết vì tai nạn, ốm đau, bệnh tật,
Chết vì đao binh, sông nước, sinh sản,
Oan hồn uổng tử không người khói hương...

Nay nghe tín chủ thỉnh mời,
Lai lâm nhận hưởng mọi lời trước sau.
Cơm canh, cháo nẻ, trầu cau,
Tiền vàng, quần áo đủ màu đỏ xanh.
Gạo muối, quả thực, hoa đăng,
Mang theo một chút để dành ngày mai.
Phù hộ tín chủ lộc tài,
An khang thịnh vượng, hòa hài gia trung.

Bây giờ nhận hưởng xong rồi,
Dắt nhau già trẻ về nơi âm phần.
Tín chủ thiêu hóa kim ngân,
Cùng với quần áo đã được phân chia.

Kính cáo Tôn thần chứng minh công đức cho tín chủ con là {{ownerName}}, ngụ tại {{address}}.

Nam mô A Di Đà Phật! (3 lần)
Nam mô Phật, Nam mô Pháp, Nam mô Tăng — Độ cho nhất thiết siêu thăng thượng đài!`,
  },
  {
    id: "ta-than-tai-cuoi-nam",
    title: "Văn Khấn Tạ Thần Tài – Thổ Địa Cuối Năm (Tất Niên Cửa Hàng)",
    subtitle: "Cảm tạ Thần Tài đã phù hộ suốt một năm kinh doanh trước khi nghỉ Tết",
    groups: ["Thần Tài / Mở hàng", "Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Thần Tài tiền vị, ngài Thổ Địa Long Mạch Tôn thần.",
    ],
    purpose:
      "Năm cũ sắp qua, đón xuân mới tới, tín chủ con thành tâm sắm sửa lễ vật dâng lên bàn thờ Thần Tài tại {{address}} để làm lễ Tạ Cuối Năm, tri ân công đức các Ngài đã phù hộ cho công việc kinh doanh suốt năm qua.",
    wishes:
      "khép lại năm cũ bình an trọn vẹn, mở ra năm mới đại cát đại lợi, doanh thu tăng trưởng vượt bậc, nhân sự đồng lòng, vạn sự hanh thông.",
  },

  // ===== CƯỚI HỎI & VÒNG ĐỜI GIA ĐẠO =====
  {
    id: "cuoi-hoi-gia-tien",
    title: "Văn Khấn Lễ Gia Tiên & Tơ Hồng Ngày Cưới Hỏi (Ăn Hỏi & Rước Dâu)",
    subtitle: "Trình báo Tổ tiên chứng giám nhân duyên trăm năm của cô dâu chú rể",
    groups: ["Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Nguyệt Lão Tơ Hồng chư vị Tôn thần.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội họ nội họ ngoại.",
    ],
    purpose:
      "Hôm nay là ngày đại hỷ {{lunarDate}} năm {{yearCanChi}}, gia đình chúng con tổ chức Lễ Ăn Hỏi / Lễ Thành Hôn (Lễ Vu Quy) cho đôi trẻ, thành tâm dâng trầu cau, rượu trà, lễ vật lên bàn thờ Gia Tiên kính cáo Tổ tiên chứng giám.",
    wishes:
      "đôi vợ chồng trẻ trăm năm hạnh phúc, răng long đầu bạc, thuận vợ thuận chồng, sớm sinh quý tử, hai bên thông gia gắn kết bền chặt, gia đạo hưng thịnh.",
    closingNote: "và Tiên Tổ nội ngoại",
    fullContent: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
- Con kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, liệt vị Gia Tiên nội ngoại.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}), nhân dịp gia đình chúng con có việc đại hỷ sự (Lễ Ăn Hỏi / Lễ Thành Hôn / Lễ Vu Quy) cho con cháu trong gia đình.
Nay thủ tục hôn lễ đã thành, chúng con thành tâm sắm sửa hương hoa lễ vật, quả cau lá trầu, trà rượu kính dâng trước linh tọa Ngũ tự Gia thần chư vị Tôn linh, trước linh bài liệt vị Gia Tiên chư chân linh, kính cẩn khấn cầu:

Phúc tổ ơi lai,
Sinh trai có vợ / Sinh gái có chồng,
Lễ mọn kính dâng,
Duyên lành gặp gỡ,
Giai lão trăm năm,
Vững bền hai họ,
Nghi thất nghi gia,
Có con có của,
Cầm sắt giao hòa,
Trông nhờ phúc Tổ.

Cúi xin chư vị Tôn thần, Gia Tiên nội ngoại chứng giám lòng thành, phù hộ độ trì cho đôi trẻ duyên gắn kết trăm năm, đầu bạc răng long, xây dựng gia đình hạnh phúc êm ấm, vẹn tròn đạo nghĩa, hai bên thông gia mãi mãi thuận hòa.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "dam-ngo-gia-tien",
    title: "Văn Khấn Lễ Dạm Ngõ (Chạm Ngõ / Đám Nói) Báo Cáo Gia Tiên",
    subtitle: "Xin phép Tổ tiên cho đôi uyên ương chính thức định ước tìm hiểu",
    groups: ["Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, hai gia đình chúng con gặp gỡ làm lễ Dạm Ngõ (Chạm Ngõ) đặt vấn đề trăm năm cho đôi trẻ. Con cháu thành tâm dâng cơi trầu, chén rượu, bánh trái lên trước án kính báo Gia Tiên.",
    wishes:
      "Tổ tiên chứng giám tác hợp cho đôi trẻ duyên lành gắn kết, hai họ thuận hòa, mọi khâu chuẩn bị cưới hỏi sắp tới đều suôn sẻ viên mãn.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "cung-mu-day-thang",
    title: "Văn Khấn Cúng Mụ Đầy Tháng Cho Bé (12 Bà Mụ & 3 Đức Ông)",
    subtitle: "Tạ ơn Thập Nhị Mụ Nương đã nặn và che chở cho bé tròn 1 tháng tuổi",
    groups: ["Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy Đệ nhất Thiên tỷ đại tiên chúa, Đệ nhị Thiên đế đại tiên chúa, Đệ tam Tiên Mụ đại tiên chúa.",
      "Con kính lạy Tam thập lục cung chư vị Tiên Nương, 12 Bà Mụ (Thập Nhị Mụ Nương) và 3 Đức Ông.",
    ],
    purpose:
      "Hôm nay nhân ngày Đầy Tháng của cháu bé trong gia đình tại {{address}}, chúng con thành tâm bày biện 12 phần xôi chè nhỏ, 1 phần lớn, gà luộc chéo cánh, trầu cau hoa quả kính dâng cảm tạ công đức chư vị Tiên Nương và Đức Ông.",
    wishes:
      "cháu bé hay ăn chóng lớn, ngủ ngoan khỏe mạnh, vô bệnh vô tai, thông minh tuấn tú, lớn lên hiếu thảo thành tài.",
    fullContent: `Nam mô A Di Đà Phật! (3 lần)
Nam mô Đại Bi Quán Thế Âm Bồ Tát!

- Con lạy Đệ nhất Thiên tỷ đại tiên chúa.
- Con kính lạy Đệ nhị Thiên đế đại tiên chúa.
- Con kính lạy Đệ tam Thiên Mụ đại tiên chúa.
- Con kính lạy Tam thập lục cung chư vị Tiên Nương (12 Bà Mụ).
- Con kính lạy Tam vị Đức Ông (Thánh sư, Tổ sư, Tiên sư).
- Con kính lạy các đấng Thần Linh, Thổ Công địa mạch, Thổ Địa chính thần, Tiên Tổ nội ngoại.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Gia đình tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.

Nay nhân ngày Đầy Tháng của cháu bé trong gia đình, chúng con thành tâm sắm sửa hương hoa lễ vật, 12 phần xôi chè nhỏ, 1 phần lớn, gà luộc, trầu cau bày lên trước án, trước bàn tọa chư vị Tôn thần, kính cẩn tâu trình:

Nhờ ơn thập phương Chư Phật, chư vị Thánh Hiền, chư vị Tiên Bà, các đấng Thần Linh, Thổ Công, Thổ Địa và Tiên Tổ nội ngoại đã che chở cho gia đình chúng con sinh được cháu bé mẹ tròn con vuông.

Chúng con thành tâm cúi xin chư vị Tiên Bà, Đức Ông và chư vị Tôn thần giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, vuốt ve che chở cho cháu được ăn ngon, ngủ yên, hay ăn chóng lớn, vô bệnh, vô tật, vô ương, vô hạn, vô ách.

Phù hộ cho cháu bé được tươi đẹp, thông minh, sáng láng, thân mệnh bình yên, cường tráng, kiếp kiếp hưởng vinh hoa phú quý. Gia đình chúng con được phúc thọ an khang, nhân lành nảy nở, nghiệp dữ tiêu tan, bốn mùa bình an.

Xin thành tâm kính lễ, cúi xin được chứng giám lòng thành.

Nam mô A Di Đà Phật! (3 lần) — Cẩn cáo!`,
  },
  {
    id: "cung-thoi-noi",
    title: "Văn Khấn Lễ Thôi Nôi Tròn 1 Tuổi Cho Bé",
    subtitle: "Tạ ơn Bà Mụ, Đức Ông & Gia Tiên nhân sinh nhật đầu đời của bé",
    groups: ["Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy 12 Bà Mụ (Thập Nhị Mụ Nương), 3 Đức Ông và chư vị Tiên Nương.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay cháu bé trong gia đình vừa tròn một năm tuổi (Lễ Thôi Nôi). Gia đình chúng con thành tâm sắm sửa lễ vật xôi chè, gà luộc, trầu cau, hoa tươi kính dâng cảm tạ 12 Bà Mụ, 3 Đức Ông và Tổ tiên đã che chở cháu suốt năm đầu đời.",
    wishes:
      "cháu bước sang tuổi mới mạnh khỏe bình an, bước đi vững vàng, thông minh lanh lợi, gặp nhiều phúc duyên trong cuộc đời.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "mung-tho-ong-ba",
    title: "Văn Khấn Lễ Mừng Thọ Ông Bà Cha Mẹ (Thất Tuần, Bát Tuần)",
    subtitle: "Cáo yết Tổ tiên nhân lễ thượng thọ, tỏ lòng hiếu kính con cháu",
    groups: ["Cưới hỏi & Gia đạo"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, con cháu nội ngoại tề tựu đông đủ tại {{address}} tổ chức Lễ Mừng Thọ cho ông bà / cha mẹ. Chúng con thành tâm dâng hương hoa lễ vật kính cáo Tiên Tổ.",
    wishes:
      "ông bà cha mẹ phúc như Đông Hải, thọ tỷ Nam Sơn, thân tâm an lạc, sống vui khỏe lâu bền bên con cháu, gia phong hiếu nghĩa lưu truyền muôn đời.",
    closingNote: "và Tiên Tổ",
  },
  {
    id: "cau-tu-me-tron-con-vuong",
    title: "Văn Khấn Cầu Tự / Cầu Mẹ Tròn Con Vuông Bình An",
    subtitle: "Cầu xin Quan Thế Âm Bồ Tát & Gia Tiên ban phúc lành cho mẹ và bé",
    groups: ["Cưới hỏi & Gia đạo", "Chùa & Cầu an"],
    deities: [
      "Con kính lạy Đức Đại Từ Đại Bi Quán Thế Âm Bồ Tát.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Tín chủ con thành tâm dâng lễ chay tinh khiết, hương hoa trà quả, cúi xin Đức Quán Thế Âm Bồ Tát và Tổ tiên chứng giám tấm lòng hướng thiện của vợ chồng chúng con.",
    wishes:
      "sớm đón tin vui con cái đủ đầy / thai kỳ khỏe mạnh bình an, sinh nở thuận lợi mẹ tròn con vuông, cháu bé sinh ra hiền lương thông tuệ.",
    closingNote: "và Gia Tiên",
  },

  // ===== GIỖ & MỘ PHẦN =====
  {
    id: "le-tien-thuong",
    title: "Văn Khấn Lễ Tiên Thường (Cáo Giỗ Trước 1 Ngày)",
    subtitle: "Cúng Thổ Công & mời hương linh người quá cố về dự lễ Chính Kỵ hôm sau",
    groups: ["Giỗ & Mộ phần"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Bản gia Táo Quân.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Ngày mai là chính ngày húy nhật (ngày giỗ) của hương linh gia tiên. Hôm nay là ngày Tiên Thường (Cáo Giỗ), tín chủ con thành tâm sắm sửa lễ vật kính trình ngài Thổ Công xin phép cho vong linh gia tiên được về nhà thụ hưởng lễ cúng cùng con cháu.",
    wishes:
      "lễ giỗ ngày mai diễn ra trang nghiêm ấm cúng, họ hàng nội ngoại bình an sum họp, hương linh tiên tổ chứng giám phù hộ độ trì.",
    closingNote: "và Tiên Tổ",
    fullContent: `【PHẦN 1: KHẤN THẦN LINH, THỔ ĐỊA XIN PHÉP】
Nam mô A Di Đà Phật! (3 lần)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.
- Con kính lạy các ngài Thần Linh, Thổ Địa cai quản trong xứ này.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}} — Ngụ tại: {{address}}.

Nhân ngày mai là ngày Chính Kỵ (ngày giỗ chính) của hương linh Gia Tiên trong gia đình, chúng con cùng toàn thể gia quyến tuân theo nghi lễ, sắm sửa hương hoa lễ vật, cơm canh dâng lên trước án tọa Tôn thần, kính cẩn tâu trình:
Kính cáo Bản gia Thổ Công, Táo Quân, Long Mạch và chư vị Thần Linh, cúi xin chứng minh, phù hộ cho toàn gia an ninh khang thái, đồng thời cho phép vong linh Gia Tiên và hương hồn người được giỗ ngày mai về gia đình thụ hưởng lễ vật.
Phục duy cẩn cáo!

----------------------------------------

【PHẦN 2: KHẤN GIA TIÊN NGÀY TIÊN THƯỜNG (CÁO GIỖ)】
Nam mô A Di Đà Phật! (3 lần)

- Con kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, các bậc Tiên Linh nội ngoại.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, nhân ngày Tiên Thường (cáo giỗ trước ngày Chính Kỵ), tín chủ con là {{ownerName}} cùng toàn thể gia quyến thành tâm sửa biện hương hoa, phẩm vật, cơm canh dâng lên trước án.

Chúng con kính cẩn thưa mời các cụ Tổ Tiên nội ngoại, Bà Cô Ông Mãnh cùng hương linh người được giỗ ngày mai, cúi xin giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật và chuẩn bị về chung vui, chứng giám ngày giỗ cùng con cháu vào ngày mai.

Cúi xin Gia Tiên phù hộ độ trì cho toàn gia chúng con sức khỏe dồi dào, vạn sự an lành, tai qua nạn khỏi, con cháu bình an thảo hiền.

Nam mô A Di Đà Phật! (3 lần) — Phục duy cẩn cáo!`,
  },
  {
    id: "tao-mo-thanh-minh-chap-mo",
    title: "Văn Khấn Tảo Mộ Tiết Thanh Minh & Chạp Mộ Cuối Năm",
    subtitle: "Khấn Thần Linh nghĩa trang & Gia Tiên khi dọn cỏ, đắp mộ, mời cụ về ăn Tết",
    groups: ["Giỗ & Mộ phần", "Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy ngài Kim Niên Thái Tuế, ngài Bản cảnh Thành Hoàng, ngài Thổ Địa Long Mạch, Tiền Chu Tước, Hậu Huyền Vũ, Tả Thanh Long, Hữu Bạch Hổ cai quản khu vực nghĩa trang này.",
      "Con kính lạy Hương linh Tiên Tổ nội ngoại an nghỉ tại phần mộ này.",
    ],
    purpose:
      "Hôm nay nhân tiết Thanh Minh / lễ Chạp Mộ cuối năm, con cháu thành tâm mang hương hoa trà quả đến trước phần mộ dọn cỏ tu sửa, thắp nén tâm hương kính mời hương linh Tiên Tổ chứng giám (và về sum vầy đón Tết cùng con cháu).",
    wishes:
      "phần mộ bền vững yên ấm, âm siêu dương thái, Tiên Tổ phù hộ độ trì cho con cháu bốn mùa mạnh khỏe, gia đạo hưng thịnh.",
    closingNote: "và Hương linh Tiên Tổ",
  },
  {
    id: "tu-sua-xay-mo",
    title: "Văn Khấn Lễ Tu Sửa Phần Mộ / Xây Mộ Mới",
    subtitle: "Xin phép Thổ Địa nghĩa trang & Hương linh trước khi ốp đá, sửa mộ",
    groups: ["Giỗ & Mộ phần"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Thổ Địa Long Mạch Tôn thần cai quản khu đất phần mộ này.",
      "Con kính lạy Hương linh Tiên Tổ an nghỉ nơi đây.",
    ],
    purpose:
      "Nay thấy phần mộ Tổ tiên đã qua năm tháng mưa nắng, con cháu chọn ngày lành tháng tốt thành tâm sắm lễ xin phép chư vị Thổ Thần và Hương linh cho phép khởi công tu sửa, xây đắp lại phần mộ cho khang trang sạch đẹp.",
    wishes:
      "công việc xây sửa diễn ra thuận lợi an toàn, không kinh động long mạch, phần mộ bền đẹp muôn năm, con cháu được hưởng phúc ấm.",
    closingNote: "và Hương linh",
  },
  {
    id: "cai-tang-sang-cat",
    title: "Văn Khấn Lễ Cải Táng / Sang Cát (Di Chuyển Phần Mộ)",
    subtitle: "Nghi lễ trang trọng xin phép Thổ Thần & Hương linh khi bốc mộ sang cát",
    groups: ["Giỗ & Mộ phần"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Bản cảnh Thành Hoàng, ngài Thổ Địa Long Mạch tại nơi cũ và nơi mới.",
      "Con kính lạy Hương linh người quá cố.",
    ],
    purpose:
      "Nay đã mãn tang / hội đủ nhân duyên lành, gia đình con cháu chọn được ngày lành giờ Hoàng Đạo thành tâm làm lễ Cải Táng (Sang Cát), rước hài cốt người thân về an vị tại phần mộ mới khang trang cao ráo.",
    wishes:
      "mọi khâu tiến hành trang nghiêm chu toàn, thời tiết thuận hòa, hương linh hoan hỷ yên giấc ngàn thu nơi đất mới, phù hộ độ trì cho con cháu bình an thịnh vượng.",
    closingNote: "và Hương linh",
  },
  {
    id: "tuan-that-49-100-ngay",
    title: "Văn Khấn Tuần Thất 49 Ngày (Chung Thất), 100 Ngày & Tiểu Tường",
    subtitle: "Lễ cúng thất, thôi khóc, giỗ đầu theo chuẩn Thọ Mai Gia Lễ",
    groups: ["Giỗ & Mộ phần"],
    deities: [
      "Con kính lạy Đức A Di Đà Phật, Đức Địa Tạng Vương Bồ Tát tiếp dẫn đạo sư.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại.",
      "Con kính lạy Hương linh người quá cố.",
    ],
    purpose:
      "Hôm nay đúng ngày lễ Chung Thất (49 ngày) / lễ Tốt Khốc (100 ngày) / lễ Tiểu Tường (Giỗ đầu) của người thân quá cố. Gia đình con cháu thành tâm sắm lễ chay mặn thanh đạm, tụng kinh cầu siêu hồi hướng công đức.",
    wishes:
      "hương linh người quá cố nhẹ nhàng buông bỏ trần duyên, nương nhờ Phật lực sớm vãng sinh miền Cực Lạc, gia đình nén đau thương giữ trọn hiếu đạo bình an.",
    closingNote: "và chư vị Hương linh",
  },

  // ===== LỄ TẾT & RẰM LỚN =====
  {
    id: "le-tat-nien",
    title: "Văn Khấn Lễ Tất Niên (Chiều 29 / 30 Tết)",
    subtitle: "Cúng mâm cơm đoàn viên chiều cuối năm mời Tổ tiên về ăn Tết",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Kim Niên Đương Cai Thái Tuế, ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    purpose:
      "Hôm nay là chiều Tất Niên khép lại năm cũ, đón xuân mới đang về. Toàn thể con cháu quây quần tại {{address}}, thành tâm bày biện mâm cơm Tất Niên, bánh chưng bánh tét, hương hoa ngũ quả kính mời chư vị Tôn thần và Tổ tiên nội ngoại về sum vầy đón Tết cùng gia đình.",
    wishes:
      "tống cựu nghênh tân, khép lại mọi lo toan năm cũ, đón năm mới an khang thịnh vượng, sức khỏe dồi dào, con cháu hiếu thuận, vạn sự cát tường.",
    closingNote: "và Gia Tiên nội ngoại",
    fullContent: `Nam mô A Di Đà Phật! (3 lần)

- Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Kim niên Đương cai Thái Tuế chí đức Tôn thần, {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.
- Con kính lạy các ngài Bản cảnh Thành Hoàng chư vị Đại Vương.
- Con kính lạy ngài Bản xứ Thần Linh Thổ Địa Tôn thần.
- Con kính lạy các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Tài Thần, Bản gia Táo Quân cùng tất cả các vị Thần Linh cai quản trong xứ này.
- Con kính lạy chư gia Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, tiên linh nội ngoại.

Hôm nay là chiều Tất Niên ({{lunarDate}} năm {{yearCanChi}}, Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Trước án kính cẩn thưa trình: Đông tàn sắp hết, năm kiệt tháng cùng, xuân tiết gần kề, minh niên sắp tới.
Chúng con cùng toàn thể gia quyến sắm sanh phẩm vật hương hoa, cơm canh thịnh soạn, sửa lễ Tất Niên, dâng cúng Thiên Địa Tôn thần, phụng hiến Tổ Tiên, truy niệm chư linh.

Theo như thường lệ tuế trừ cáo tế, cúi xin chư vị Tôn thần, liệt vị Gia Tiên, bản xứ tiền hậu chư vị hương linh giáng lâm án tọa, phủ thùy chứng giám, thụ hưởng lễ vật, phù hộ toàn gia lớn bé trẻ già bình an thịnh vượng, bách sự như ý, vạn sự tốt lành, luôn luôn mạnh khỏe, gia đình hòa thuận.

Thành tâm bái thỉnh, cúi xin chư vị Tôn thần và Gia Tiên nội ngoại chứng giám phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "giao-thua-trong-nha-mung-1",
    title: "Văn Khấn Giao Thừa Trong Nhà & Sáng Mùng 1 Tết Nguyên Đán",
    subtitle: "Kính cáo Thổ Công & Gia Tiên thời khắc đón năm mới",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Đức Đương Lai Hạ Sanh Di Lặc Tôn Phật.",
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Bản gia Thổ Công, Táo Phủ Thần Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    purpose:
      "Nhân giờ phút linh thiêng đầu xuân năm mới {{yearCanChi}}, toàn gia chúng con thành tâm sắm sửa hương hoa trà quả, mâm cỗ đầu xuân kính dâng trước bàn thờ Gia Tiên và Thần Linh.",
    wishes:
      "năm mới vạn sự khởi đầu hanh thông, người già trường thọ an vui, người trẻ công danh thành đạt, trẻ nhỏ học hành giỏi giang, gia đạo bình an phúc lộc viên mãn.",
    closingNote: "và Tiên Tổ",
    fullContent: `Nam mô A Di Đà Phật! (3 lần)

- Nam mô Đương Lai Hạ Sanh Di Lặc Tôn Phật.
- Nam mô Đông Phương Giáo Chủ Dược Sư Lưu Ly Quang Vương Phật.
- Nam mô Đức Bồ Tát Quán Thế Âm cứu khổ cứu nạn chúng sinh.
- Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên, Hậu Thổ, Long Mạch, Táo Quân, chư vị Tôn thần.
- Con kính lạy các cụ Tổ Tiên nội ngoại chư vị Tiên Linh.

Nay phút Giao Thừa giữa năm {{prevYearCanChi}} và năm mới {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Phút Giao Thừa vừa điểm, nay theo vận luật, tống cựu nghinh tân, giờ Tý đầu xuân, đón mừng Nguyên Đán, tín chủ chúng con thành tâm tu biện hương hoa phẩm vật, nghi lễ cung trần, dâng lên trước án, cúng dâng Phật – Thánh, dâng hiến Tôn thần, tiến cúng Tổ Tiên, đốt nén tâm hương, dốc lòng bái thỉnh.

Chúng con kính mời:
- Ngài Bản cảnh Thành Hoàng chư vị Đại Vương,
- Ngài Bản xứ Thần Linh Thổ Địa,
- Ngài Hỷ Thần, Phúc Đức Chính Thần,
- Các ngài Ngũ Phương, Ngũ Thổ, Long Mạch, Tài Thần,
- Các ngài Bản gia Táo Phủ Thần Quân và chư vị Thần Linh cai quản trong xứ này,
Cúi xin giáng lâm trước án, thụ hưởng lễ vật.

Con lại kính mời các cụ Tiên Linh, Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Đệ Huynh, Cô Di Tỷ Muội nội ngoại gia tộc, chư vị Hương linh, cúi xin giáng phó linh sàng thụ hưởng lễ vật.
Tín chủ lại kính mời các vị vong linh Tiền chủ, Hậu chủ y thảo phụ mộc ở trong đất này, nhân tiết Giao Thừa giáng lâm trước án, chiêm ngưỡng tân xuân, thụ hưởng lễ vật.

Nguyện cho tín chủ minh niên khang thái, vạn sự cát tường, bốn mùa bình an, gia đạo hưng long thịnh vượng, tai qua nạn khỏi, sở cầu như ý, sở nguyện tòng tâm.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "le-hoa-vang-tien-cu",
    title: "Văn Khấn Lễ Hóa Vàng Tiễn Tổ Tiên (Mùng 3 – Mùng 5 Tết)",
    subtitle: "Lễ tạ tiễn chân linh Gia Tiên sau những ngày xuân sum vầy",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Bản cảnh Thành Hoàng, Bản xứ Thổ Địa, Táo Quân.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Nay tiệc xuân đã mãn, ngày lễ Tết sắp qua, tín chủ con thành tâm sắm sửa mâm cơm hóa vàng, hương hoa kim ngân kính dâng trước án làm lễ tạ tiễn chư vị Hương linh Gia Tiên trở về âm cảnh.",
    wishes:
      "Tổ tiên hoan hỷ thụ hưởng lễ bạc, lưu phúc lưu ân che chở cho con cháu bước vào năm mới làm ăn phát đạt, sức khỏe bình an, gia đạo hưng long.",
    closingNote: "và Gia Tiên",
    fullContent: `Nam mô A Di Đà Phật! (3 lần)

- Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên, Hậu Thổ, Long Mạch, Táo Quân, chư vị Tôn thần.
- Con kính lạy ngài Đương niên {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}, ngài Bản cảnh Thành Hoàng, các ngài Thổ Địa, Táo Quân, Long Mạch Tôn thần.
- Con kính lạy các cụ Tổ Khảo, Tổ Tỷ, nội ngoại Tiên Linh.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ chúng con là: {{ownerName}}
Ngụ tại: {{address}}

Thành tâm sửa biện hương hoa phẩm vật, phù tửu lễ nghi, cung bày trước án.
Kính cẩn thưa trình: Tiệc xuân đã mãn, Nguyên Đán đã qua, nay xin thiêu hóa kim ngân, lễ tạ Tôn thần, rước tiễn âm linh trở về âm cảnh.

Kính xin lưu phúc, lưu ân, phù hộ độ trì dương cơ âm trạch mọi chỗ tốt lành, con cháu được bách sự như ý, vạn sự bình an, tài lộc song toàn, gia đạo hưng vượng.

Lòng thành kính cẩn, lễ bạc tiến dâng, lượng cả xét soi, cúi xin chứng giám.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "ram-thang-gieng-nguyen-tieu",
    title: "Văn Khấn Rằm Tháng Giêng (Tết Nguyên Tiêu / Thượng Nguyên)",
    subtitle: "Cúng Phật, Thần Linh & Gia Tiên ngày Rằm lớn nhất đầu năm",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy mười phương Chư Phật, Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Bản gia Thổ Công, Táo Quân và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay là ngày Rằm tháng Giêng — Tết Nguyên Tiêu năm {{yearCanChi}}. Tín chủ con thành tâm sửa biện hương hoa lễ vật, bánh trôi chè ngọt, mâm cơm thanh tịnh dâng lên trước án.",
    wishes:
      "cả năm mới bình an cát tường, tiêu trừ tật bệnh tai ách, tâm đạo mở mang, gia đạo an khang, công việc suôn sẻ thịnh vượng.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "tet-han-thuc-3-3",
    title: "Văn Khấn Tết Hàn Thực (Mùng 3 Tháng 3 Âm Lịch)",
    subtitle: "Dâng bánh trôi bánh chay tưởng nhớ công đức Tổ tiên",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay là ngày Mùng 3 tháng 3 Âm lịch — Tết Hàn Thực. Gia đình chúng con thành tâm làm đĩa bánh trôi, bánh chay tinh khiết cùng hương hoa trà quả dâng lên bàn thờ Tổ tiên.",
    wishes:
      "gia đình luôn sum vầy tròn đầy như đĩa bánh trôi, trên thuận dưới hòa, mạnh khỏe bình an, vạn sự hanh thông.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "tet-doan-ngo-5-5",
    title: "Văn Khấn Tết Đoan Ngọ (Mùng 5 Tháng 5 Âm Lịch)",
    subtitle: "Dâng cơm rượu nếp, trái cây đầu hạ cầu mùa màng tươi tốt & sức khỏe",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay là ngày Mùng 5 tháng 5 Âm lịch — Tết Đoan Ngọ giữa mùa hạ. Tín chủ con thành tâm sắm sửa cơm rượu nếp, bánh ú tro, vải thiều, mận chín, hoa quả đầu mùa kính dâng Thần Linh và Gia Tiên.",
    wishes:
      "diệt trừ sâu bệnh chướng khí mùa hè, toàn gia khỏe mạnh bình an, mùa màng công việc bội thu, gia đạo thịnh vượng.",
    closingNote: "và Gia Tiên",
  },
  {
    id: "vu-lan-bao-hieu-15-7",
    title: "Văn Khấn Lễ Vu Lan Báo Hiếu (Rằm Tháng Bảy Âm Lịch)",
    subtitle: "Mùa báo hiếu cha mẹ, cầu siêu Cửu Huyền Thất Tổ",
    groups: ["Lễ Tết & Rằm", "Chùa & Cầu an"],
    deities: [
      "Con kính lạy Đức Đại Hiếu Mục Kiền Liên Tôn Giả, mười phương Chư Phật.",
      "Con kính lạy Bản gia Thổ Công và Cửu Huyền Thất Tổ, Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay là ngày Rằm tháng Bảy — Đại Lễ Vu Lan Báo Hiếu năm {{yearCanChi}}. Nhớ công ơn sinh thành dưỡng dục cao dày như núi Thái Sơn, tín chủ con thành tâm dâng hương hoa trà quả và mâm cơm hiếu lễ trước án.",
    wishes:
      "cha mẹ hiện tiền tăng long phúc thọ, khỏe mạnh an vui; cha mẹ quá vãng cùng Cửu Huyền Thất Tổ sớm siêu sinh miền Tịnh Độ, phù hộ độ trì cho con cháu thảo hiền bình an.",
    closingNote: "và Cửu Huyền Thất Tổ",
  },
  {
    id: "ram-trung-thu-15-8",
    title: "Văn Khấn Rằm Trung Thu (15 Tháng 8 Âm Lịch)",
    subtitle: "Dâng bánh nướng bánh dẻo, mâm cỗ trông trăng báo cáo Tổ tiên",
    groups: ["Lễ Tết & Rằm"],
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    purpose:
      "Hôm nay là ngày Rằm tháng Tám — Tết Trung Thu đoàn viên. Gia đình chúng con thành tâm bày biện bánh nướng, bánh dẻo, cốm mới, bưởi ngọt, trà sen dâng lên trước án Tổ tiên.",
    wishes:
      "gia đình mãi sum vầy tròn vẹn như ánh trăng rằm, trẻ nhỏ ngoan ngoãn học giỏi, người lớn công việc hanh thông, sức khỏe an lành.",
    closingNote: "và Gia Tiên",
  },

  // ===== CHÙA, ĐÌNH ĐỀN & CẦU AN =====
  {
    id: "le-chua-tam-bao",
    title: "Văn Khấn Ban Tam Bảo Tại Chùa (Cầu Bình An Gia Đạo)",
    subtitle: "Lễ chay tinh khiết cầu bình an, trí tuệ sáng suốt tại chính điện",
    groups: ["Chùa & Cầu an"],
    offerings: {
      BAC: [
        "Lễ chay hoàn toàn: Hoa sen / hoa cúc / hoa huệ tươi, đĩa ngũ quả sạch, bánh oản chay, nước lọc",
        "Tuyệt đối không đặt lễ mặn hay tiền vàng mã tại Ban Tam Bảo",
      ],
      TRUNG: [
        "Hoa tươi, trái cây sạch, bánh in chay, nhang thơm, dầu đèn công đức",
        "Hành lễ trang nghiêm, giữ im lặng thanh tịnh nơi cửa Phật",
      ],
      NAM: [
        "Hoa tươi, mâm trái cây tươi, bánh kẹo chay, nước suối tinh khiết",
        "Chắp tay búp sen lạy 3 lạy trước chính điện Tam Bảo",
      ],
    },
    bowingRule:
      "Đi vào chùa bằng cửa bên (không đi cửa chính giữa Tam Quan). Lễ Phật chắp tay hình búp sen lạy 3 lạy, giữ tâm thanh tịnh hướng thiện.",
    deities: [
      "Con kính lạy mười phương Chư Phật, Chư vị Bồ Tát, Chư Hiền Thánh Tăng, Hộ Pháp Thiện Thần.",
    ],
    purpose:
      "Đệ tử con thành tâm sửa biện hương hoa lễ chay tinh khiết kính dâng trước điện Tam Bảo, nguyện tu tâm dưỡng tính, làm lành lánh dữ.",
    wishes:
      "toàn gia thân tâm an lạc, tật bệnh tiêu trừ, tai qua nạn khỏi, trí tuệ sáng suốt, gia đạo hòa thuận, hồi hướng công đức cho Cửu Huyền Thất Tổ siêu sinh Tịnh Độ.",
  },
  {
    id: "dang-sao-giai-han-chung",
    title: "Văn Khấn Dâng Sao Giải Hạn Cửu Diệu (Đầu Năm & Hàng Tháng)",
    subtitle: "Cúng nghênh cát tinh, hóa giải vận hạn năm mới cho gia chủ",
    groups: ["Chùa & Cầu an", "Lễ Tết & Rằm"],
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế, Tả Nam Tào, Hữu Bắc Đẩu.",
      "Con kính lạy Bản Mệnh Nguyên Thần Chân Quân cùng Chư Vị Tinh Quân chiếu mệnh năm {{yearCanChi}}.",
    ],
    purpose:
      "Hôm nay ngày lành giờ tốt, tín chủ con thành tâm thiết lập hương án ngoài trời, thắp nến dâng hương hoa trà quả làm lễ nghênh sao cầu an, giải trừ vận hạn năm {{yearCanChi}}.",
    wishes:
      "hóa hung thành cát, tai qua nạn khỏi, bệnh tật tiêu tan, sức khỏe vững vàng, công danh tài lộc hanh thông, gia đạo bình an thịnh vượng.",
  },
  {
    id: "le-dinh-den-mieu-phu",
    title: "Văn Khấn Tại Đình, Đền, Miếu, Phủ (Thành Hoàng & Tứ Phủ)",
    subtitle: "Cầu quốc thái dân an, tài lộc công danh khi đi lễ Đền Phủ",
    groups: ["Chùa & Cầu an"],
    deities: [
      "Con kính lạy Tam Tòa Thánh Mẫu, Hội Đồng Các Quan, Ngũ Vị Tôn Ông, Chầu Bà, Ông Hoàng, Cô Cậu Tứ Phủ.",
      "Con kính lạy Bản Cảnh Thành Hoàng Chư Vị Đại Vương cùng Chư Vị Thần Linh cai quản bản đền.",
    ],
    purpose:
      "Hôm nay ngày lành tháng tốt, đệ tử con nhất tâm tìm về cửa Đền / Đình / Phủ linh thiêng, dâng chút lễ bạc tâm thành kính bái Chư Vị Thánh Thần.",
    wishes:
      "Thánh Thần chứng giám lòng thành, ban tài tiếp lộc, mở đường chỉ lối cho công việc hanh thông, gia đình mạnh khỏe bình an, vạn sự tốt lành.",
  },
  {
    id: "le-phong-sinh",
    title: "Văn Khấn Lễ Phóng Sinh Tích Đức Hồi Hướng Công Đức",
    subtitle: "Nghi thức ngắn gọn trang nghiêm khi phóng sinh cá, chim, rùa",
    groups: ["Chùa & Cầu an"],
    bowingRule:
      "Chọn nơi sông hồ sạch sẽ, thả sinh vật nhẹ nhàng sát mặt nước; không thả loài ngoại lai xâm hại môi trường và không để lại rác túi nilon.",
    deities: [
      "Con kính lạy Đức Phật Thích Ca Mâu Ni, Đức Quán Thế Âm Bồ Tát cứu khổ cứu nạn.",
    ],
    purpose:
      "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con phát tâm từ bi mua thả phóng sinh các loài thủy tộc / cầm điểu trở về với thiên nhiên tự do, nguyện gieo duyên lành bất sát.",
    wishes:
      "các chúng sinh được quy y Tam Bảo, thoát khỏi ách nạn lưới chài; nguyện đem công đức lành này hồi hướng cho cha mẹ ông bà tăng long phúc thọ, gia đạo bình an.",
  },
];

// Map 8 base templates from SO_KHAN_TEMPLATES with their quick-filter groups
const BASE_GROUP_MAP: Record<string, SoQuickGroup[]> = {
  "dong-tho": ["Nhà đất"],
  "nhap-trach": ["Nhà đất", "Mua đất"],
  "mung-1-ram": ["Lễ Tết & Rằm"],
  "khai-truong": ["Thần Tài / Mở hàng"],
  "ong-cong-ong-tao": ["Lễ Tết & Rằm"],
  "giao-thua-ngoai-troi": ["Lễ Tết & Rằm"],
  "than-tai": ["Thần Tài / Mở hàng"],
  "cung-gio": ["Giỗ & Mộ phần"],
};

export const ALL_SO_KHAN_CATALOG: ExtendedSoKhan[] = [
  ...SO_KHAN_TEMPLATES.map((t) => ({
    ...t,
    groups: BASE_GROUP_MAP[t.id] || ["Lễ Tết & Rằm"],
  })),
  ...EXTRA_SPECS.map((spec) => ({
    id: spec.id,
    title: spec.title,
    subtitle: spec.subtitle,
    groups: spec.groups,
    offerings: spec.offerings || DEFAULT_OFFERINGS,
    bowingRule: spec.bowingRule || DEFAULT_BOWING,
    content: spec.fullContent || buildStandardPrayer(spec),
  })),
];
