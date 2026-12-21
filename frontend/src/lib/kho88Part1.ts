export interface Kho88Prayer {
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

interface PrayerSpec {
  id: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  meaning: string;
  offerings: string;
  couplets: string;
  regionNote: string;
  content?: string;
  deities?: string[];
  body?: string;
  wishes?: string;
  closing?: string;
}

export function buildKho88Item(s: PrayerSpec): Kho88Prayer {
  const fullText =
    s.content ||
    `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
${(s.deities || []).map((d) => `- ${d}`).join("\n")}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

${s.body || ""}

${s.wishes || ""}

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.
${s.closing || "Nam mô A Di Đà Phật! (3 lần, 3 lạy)"}`;

  return {
    id: s.id,
    slug: s.id,
    title: s.title,
    categorySlug: s.categorySlug,
    categoryName: s.categoryName,
    meaning: s.meaning,
    offerings: s.offerings,
    couplets: s.couplets,
    regionNote: s.regionNote,
    content: fullText,
  };
}

const SPECS_PART_1: PrayerSpec[] = [
  // =========================================================================
  // CHỦ ĐỀ 1: NGUYÊN TẮC CÚNG, KHẤN, VÁI, LẠY (6 bài)
  // =========================================================================
  {
    id: "k88-01",
    title: "Nguyên tắc chung khi thắp hương, vái, lạy tại gia và cửa Phật",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Theo sách «Thọ Mai Gia Lễ» và lễ nghi cổ truyền Việt Nam, cốt lõi của việc cúng khấn là «Lễ bạc tâm thành». Trước khi hành lễ, gia chủ cần tắm rửa sạch sẽ, mặc trang phục kín đáo chỉnh tề, giữ tâm thanh tịnh, không to tiếng cãi vã.",
    offerings:
      "Hương trầm sạch (thắp số lẻ 1, 3 hoặc 5 nén), nước lọc tinh khiết thay mới mỗi lần cúng, hoa tươi (hoa cúc, hoa huệ, hoa sen) và trái cây sạch.",
    couplets: "Thành tâm nhất niệm thông thiên địa — Kính lễ tam bái nạp phúc lành",
    regionNote:
      "Nam chắp tay trái đặt ngoài tay phải; Nữ chắp tay phải đặt ngoài tay trái. Khi lạy Phật lạy 3 lạy; cúng Thần Linh & Gia Tiên đã khuất lạy 4 lạy 3 vái; lễ người sống hoặc người mới mất chưa hạ huyệt lạy 2 lạy.",
    content: `【QUY TẮC HÀNH LỄ CHUẨN CỔ TRUYỀN】

1. Số nén hương (Dương số – Số lẻ):
- Ngày thường: Thắp 1 nén (Tâm hương nhất tâm hướng thiện).
- Ngày Mùng 1, Rằm, Giỗ Chạp, Lễ Tết: Thắp 3 nén (tượng trưng Thiên – Địa – Nhân hoặc Tam Bảo Phật – Pháp – Tăng).
- Đại lễ cầu an, động thổ, thượng lương: Có thể thắp 3 hoặc 5 nén (Ngũ Phương – Ngũ Hành). Tuyệt đối không thắp số chẵn (2, 4).

2. Phép Vái & Lạy chuẩn «Thọ Mai Gia Lễ»:
- Lễ Phật (Tam Bảo): Chắp tay hình búp sen ngang ngực, lạy 3 lạy (không lạy 4 lạy).
- Lễ Thần Linh, Thổ Công & Gia Tiên đã khuất: Vái 3 vái trước khi khấn → đọc bài văn khấn rõ ràng, vừa đủ nghe → khấn xong lạy 4 lạy rồi vái 3 vái.
- Lễ Mừng Thọ ông bà cha mẹ / Lễ cưới hỏi người sống / Người mới mất còn quàn tại nhà: Lạy 2 lạy (Lưỡng nghi Âm Dương).

3. Thái độ khi đọc văn khấn:
- Đứng ngay ngắn trước hương án, hai tay chắp trang nghiêm (hoặc cầm tờ sớ ngang ngực).
- Đọc chậm rãi, rõ chữ, không đọc quá to nhưng không lầm bầm qua loa; tâm hướng trọn vào lời nguyện cầu bình an, hiếu nghĩa.`,
  },
  {
    id: "k88-02",
    title: "Quy tắc bày biện bàn thờ «Đông Bình – Tây Quả» & Lễ Chay – Lễ Mặn",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Nguyên tắc «Đông Bình – Tây Quả» xuất phát từ quy luật tự nhiên: Mặt trời mọc ở phương Đông (bình hoa tươi tượng trưng cho sự sinh sôi, hương sắc tỏa ra từ phương Đông), lặn ở phương Tây (trái cây kết trái chín ngọt ở phương Tây).",
    offerings:
      "Bình hoa tươi đặt bên trái (nhìn từ bàn thờ ra ngoài cửa), mâm ngũ quả đặt bên phải; chính giữa là bát hương, kỷ 3 hoặc 5 chén nước sạch và đôi đèn/nến.",
    couplets: "Đông bình hoa nở nghênh xuân khí — Tây quả hương thơm tụ phúc đường",
    regionNote:
      "Tại Ban Phật tuyệt đối chỉ dâng lễ chay (hoa tươi, trái cây, nước lọc, oản chay), không dâng đồ mặn và tiền vàng mã. Lễ mặn chỉ dâng tại bàn thờ Thần Linh, Thổ Công và Gia Tiên.",
    content: `【QUY CHUẨN SẮP XẾP HƯƠNG ÁN GIA TIÊN】

1. Vị trí 3 bát hương chuẩn (nhìn từ ngoài vào bàn thờ):
- Bát hương chính giữa (lớn nhất, đặt cao hơn 1 chút): Thờ Hội Đồng Thần Linh, Thổ Công, Táo Quân, Long Mạch.
- Bát hương bên phải (nhìn từ ngoài vào): Thờ Cao Tằng Tổ Khảo, Gia Tiên nội ngoại.
- Bát hương bên trái (nhìn từ ngoài vào): Thờ Bà Cô Ông Mãnh, Huyền Cô Huyền Cậu.

2. Nguyên tắc «Đông Bình – Tây Quả»:
- Đứng từ bàn thờ nhìn ra cửa chính: Bên trái (hướng Đông) đặt bình hoa tươi; bên phải (hướng Tây) đặt đĩa ngũ quả. Nếu bàn thờ rộng có thể bày đối xứng 2 lọ hoa – 2 mâm quả.

3. Phân biệt Lễ Chay và Lễ Mặn:
- Ban Phật / Bồ Tát: Chỉ dùng hương, hoa tươi, trái cây, chè xôi chay, nước tinh khiết.
- Ban Thần Linh & Gia Tiên: Có thể dâng mâm cơm chay hoặc mâm cơm mặn (xôi gà, giò chả, canh, rượu trà) tùy hoàn cảnh và gia phong.`,
  },
  {
    id: "k88-03",
    title: "Cách xưng hô chuẩn trong văn khấn (Hiển Khảo, Hiển Tỷ, Tổ Khảo, Tổ Tỷ)",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Trong văn khấn cổ truyền Việt Nam, danh xưng dâng lên người quá cố phải đúng vai vế huyết thống để tỏ lòng tôn kính và tránh phạm húy hoặc nhầm lẫn khi bố mẹ vẫn còn tại thế.",
    offerings:
      "Ghi rõ họ tên, năm sinh, ngày húy nhật của bậc tiền nhân trên sớ khấn để đọc chính xác, trang nghiêm.",
    couplets: "Tiên tổ lưu phương truyền hậu thế — Tử tôn kính lễ giữ gia phong",
    regionNote:
      "Nếu cha mẹ còn sống, tuyệt đối KHÔNG đọc câu «Hiển khảo, Hiển tỷ» mà chỉ đọc «Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Tổ Khảo, Tổ Tỷ».",
    content: `【BẢNG TRA DANH XƯNG CHUẨN TRONG VĂN KHẤN】

- Kỵ ông / Kỵ bà (đời thứ 4 trở lên): Cao Tổ Khảo / Cao Tổ Tỷ.
- Cụ ông / Cụ bà (đời thứ 3): Tằng Tổ Khảo / Tằng Tổ Tỷ.
- Ông nội / Bà nội (đời thứ 2): Tổ Khảo / Tổ Tỷ (hoặc Hiển Tổ Khảo / Hiển Tổ Tỷ).
- Cha đã khuất / Mẹ đã khuất (đời thứ 1): Hiển Khảo (Cha) / Hiển Tỷ (Mẹ).
- Ông ngoại / Bà ngoại: Ngoại Tổ Khảo / Ngoại Tổ Tỷ.
- Bác trai, Chú, Anh em trai đã khuất: Bá Thúc Huynh Đệ.
- Cô, Dì, Chị em gái đã khuất: Cô Di Tỷ Muội.
- Người mất trẻ chưa lập gia đình trong họ: Bà Cô Ông Mãnh (Huyền Cô, Huyền Cậu).

Lưu ý quan trọng:
- Đọc tên húy người quá cố phải đọc chậm rãi, kính cẩn (ví dụ: «Hiển Khảo Nguyễn Công, húy là..., thụy là...»).`,
  },
  {
    id: "k88-04",
    title: "Phép hóa vàng mã, hạ lễ & thụ lộc đúng nghi thức cổ truyền",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Hóa vàng mã và hạ lễ là bước khép lại buổi cúng. Thực hiện đúng trình tự giúp giữ sự trang nghiêm, an toàn phòng cháy và thể hiện sự chu toàn từ đầu đến cuối.",
    offerings:
      "Lư hóa vàng sạch sẽ đặt nơi thoáng gió, 1 chén rượu trắng nhỏ để vẩy nhẹ sau khi tàn lửa (theo tục cổ gọi là «tưới rượu» để tiền vàng thành thật).",
    couplets: "Lễ tất tâm an gia đạo thịnh — Lộc ban con cháu phúc trường tồn",
    regionNote:
      "Chỉ hóa vàng sau khi hương đã cháy hết ít nhất 2/3 tuần hương (hoặc cháy tàn hẳn). Hóa phần tiền vàng Thần Linh trước, sau đó mới hóa phần của Gia Tiên.",
    content: `【TRÌNH TỰ HẠ LỄ & HÓA VÀNG CHUẨN MỰC】

1. Đợi tuần hương:
- Sau khi đọc xong văn khấn, gia chủ đợi hương cháy quá 2/3 nén (khoảng 25–30 phút) mới tiến hành lễ tạ và hóa vàng.

2. Lễ tạ trước khi hạ lễ:
- Chắp tay vái 3 vái, khấn nhỏ: «Hương tàn lễ tất, tín chủ con xin phép chư vị Tôn thần và Gia Tiên cho con cháu được hạ lễ thụ lộc và hóa kim ngân giấy sớ. Cúi xin các Ngài chứng giám!».

3. Hóa vàng an toàn & đúng phép:
- Hóa vàng tại lư hóa vàng sạch ở sân hoặc nơi quy định (không đốt gần vật dễ cháy).
- Hóa sớ và phần lễ Thần Linh trước, rồi mới hóa phần lễ Gia Tiên. Không dùng que chọc nát làm rách sớ khi đang cháy.
- Hạ mâm cỗ chia đều cho con cháu cùng thụ lộc trong không khí đầm ấm.`,
  },
  {
    id: "k88-05",
    title: "Những điều đại kỵ cần tránh khi cúng khấn & chăm sóc bàn thờ",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Hiểu rõ các kiêng kỵ cơ bản giúp gia chủ giữ không gian thờ tự luôn thanh tịnh, tránh sơ suất vô ý trong các dịp lễ quan trọng.",
    offerings:
      "Luôn giữ bàn thờ sạch sẽ, khăn lau bàn thờ để riêng biệt, nước thờ thay mới bằng nước tinh khiết, tuyệt đối không bày hoa giả hay trái cây héo úa.",
    couplets: "Hương án thanh u sinh vượng khí — Tâm thành kính cẩn đắc bình an",
    regionNote:
      "Không dùng hoa ly, hoa dâm bụt, hoa phù dung hay trái cây có gai nhọn quá sắc đặt trực tiếp che khuất bát hương; ưu tiên hoa cúc vàng, hoa huệ trắng, hoa sen, hoa hồng đỏ.",
    content: `【8 ĐIỀU CẦN TRÁNH KHI HÀNH LỄ TẠI GIA】

1. Không dùng hoa giả, trái cây nhựa để dâng cúng trên bàn thờ Gia Tiên và Thần Tài.
2. Không tự ý xê dịch bát hương khi lau dọn (khi bao sái luôn dùng một tay giữ cố định bát hương).
3. Không dùng miệng thổi tắt lửa nén hương hoặc ngọn nến thờ (hãy dùng tay phẩy nhẹ).
4. Không đặt đồ cúng mặn, rượu thịt lên Ban Phật.
5. Không mặc quần đùi, áo sát nách hoặc vừa cãi vã nóng giận đã đứng lên thắp hương.
6. Không để bát hương quá đầy chân nhang gây cháy bùng (nên tỉa gọn vào dịp cuối năm hoặc ngày lành, giữ lại số lẻ 3, 5 hoặc 7 chân).
7. Không đặt tiền thật lên bàn thờ quá bừa bãi hoặc đốt tiền thật.
8. Không nếm thử thức ăn trong mâm cúng trước khi dâng lên bàn thờ.`,
  },
  {
    id: "k88-06",
    title: "Văn khấn ngắn hằng ngày (Thắp 1 nén tâm hương sáng – tối)",
    categorySlug: "nguyen-tac-cung-khan",
    categoryName: "Nguyên tắc cúng, khấn, vái, lạy",
    meaning:
      "Dành cho gia chủ có thói quen thắp 1 nén hương mỗi sáng sớm (hoặc tối) để thay nước sạch, tưởng nhớ Tổ tiên và khởi niệm bình an cho một ngày mới.",
    offerings: "1 nén hương trầm sạch, 3 chén nước lọc mới rót, đèn thờ bật sáng.",
    couplets: "Nhất tâm hướng thiện sinh phúc đức — Bách sự bình an thuận gia đình",
    regionNote: "Ngắn gọn, trang nghiêm, đọc xong vái 3 vái là đủ lễ hằng ngày.",
    content: `Nam mô A Di Đà Phật! (3 lần)

Con kính lạy mười phương Chư Phật, Hoàng Thiên Hậu Thổ chư vị Tôn thần, Bản gia Thổ Công, Táo Phủ Thần Quân cùng Tổ tiên nội ngoại chư vị Hương linh.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}.
Tín chủ con là: {{ownerName}}, ngụ tại: {{address}}.

Sáng nay (hoặc tối nay) con thành tâm thay nước thanh tịnh, thắp một nén tâm hương kính dâng trước án. Cúi xin chư vị Tôn thần và Tổ tiên chứng giám lòng thành, phù hộ độ trì cho toàn gia chúng con một ngày mới thân tâm an lạc, công việc hanh thông, đi lại bình an, gia đạo hòa thuận.

Nam mô A Di Đà Phật! (3 lần)`,
  },

  // =========================================================================
  // CHỦ ĐỀ 2: VĂN KHẤN TẾT NGUYÊN ĐÁN (10 bài)
  // =========================================================================
  {
    id: "k88-07",
    title: "Văn khấn Lễ Chạp Mộ cuối năm (Mời Tổ Tiên về ăn Tết)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Từ ngày 20 đến 25 tháng Chạp hằng năm, con cháu ra nghĩa trang dọn cỏ, tu sửa phần mộ tổ tiên (Lễ Chạp Mộ) và thắp hương kính mời hương linh các cụ về nhà sum vầy đón Tết Nguyên Đán.",
    offerings:
      "Hương trầm, hoa cúc vàng, trầu cau, trái cây tươi, 3 chén rượu, 3 chén nước, bánh chưng hoặc xôi gà, tiền vàng dâng Thần Linh nghĩa trang và phần mộ gia tiên.",
    couplets: "Tết đến mời tiên về tụ hội — Xuân sang chúc cháu hưởng an khang",
    regionNote: "Thắp hương trình báo tại miếu Thần Linh nghĩa trang trước, sau đó mới ra phần mộ gia tiên.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Kim Niên {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, Thổ Địa Long Mạch, Tiền Chu Tước, Hậu Huyền Vũ, Tả Thanh Long, Hữu Bạch Hổ cai quản khu nghĩa trang này.",
      "Con kính lạy Hương linh Tổ tiên nội ngoại an nghỉ tại phần mộ này.",
    ],
    body: "Hôm nay tiết đông sắp mãn, xuân mới cận kề, con cháu thành tâm sắm sửa hương hoa trà quả, đến trước phần mộ dọn dẹp cỏ cây, đắp đất tu sửa cho phần mộ được sạch đẹp ấm cúng.",
    wishes:
      "Kính mời Hương linh Tiên Tổ nội ngoại chứng giám tấm lòng hiếu thảo của con cháu, hoan hỷ theo con cháu về nhà sum vầy đón Tết Nguyên Đán năm mới {{yearCanChi}}, phù hộ độ trì cho toàn gia mạnh khỏe bình an, gia đạo hưng thịnh.",
  },
  {
    id: "k88-08",
    title: "Văn khấn cúng Ông Công Ông Táo (23 tháng Chạp)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Ngày 23 tháng Chạp là lễ tiễn Đông Trù Tư Mệnh Táo Phủ Thần Quân cưỡi cá chép lên Thiên đình báo cáo mọi việc gia đạo trong năm cũ và cầu xin năm mới ấm no, thuận hòa.",
    offerings:
      "3 bộ mũ áo hia Táo Quân (2 ông 1 bà), 3 con cá chép sống (Miền Bắc) / ngựa giấy (Miền Trung) / kẹo thèo lèo & tranh cò bay ngựa chạy (Miền Nam), mâm cơm mặn xôi gà, hoa cúc, ngũ quả, trầu cau.",
    couplets: "Thượng thiên ngôn hảo sự — Hạ giới bảo bình an",
    regionNote: "Nên cúng xong trước 12h trưa ngày 23 tháng Chạp; phóng sinh cá chép nhẹ nhàng tại sông hồ sạch.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày 23 tháng Chạp năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ chúng con thành tâm sắp sửa hương hoa phẩm vật, xiêm hài áo mũ, cá chép phóng sinh kính dâng Tôn thần. Thắp nén tâm hương tín chủ con thành tâm kính bái.

Chúng con kính mời ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân hiển linh trước án hưởng thụ lễ vật.
Cúi xin Tôn thần gia ân xá tội cho mọi lỗi lầm trong năm qua gia chủ chúng con sai phạm. Xin Tôn thần lên chầu Ngọc Hoàng tâu báo điều hay lẽ phải, ban phước tiếp lộc, phù hộ toàn gia chúng con trai gái già trẻ sức khỏe dồi dào, an khang thịnh vượng, vạn sự tốt lành.

Chúng con lễ bạc tâm thành, kính lễ cầu xin, mong Tôn thần phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "k88-09",
    title: "Văn khấn xin Tỉa Chân Nhang & Bao Sái Bàn Thờ cuối năm",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Thực hiện từ sau 23 tháng Chạp đến 29–30 Tết để dọn dẹp bàn thờ sạch sẽ, rút tỉa bớt chân nhang cũ (giữ lại số lẻ 3, 5 hoặc 7 chân đẹp nhất) chuẩn bị đón năm mới.",
    offerings: "1 đĩa trái cây tươi, 1 chén nước sạch, 3 nén hương, nước ngũ vị hương hoặc rượu gừng ấm và khăn sạch chuyên dụng.",
    couplets: "Hương án thanh quang nghênh tân tuế — Gia đường cát khánh nạp xuân phong",
    regionNote: "Một tay giữ chặt bát hương không để xê dịch, tay kia rút nhẹ từng chân hương cũ rồi mang hóa thành tro thả sông sạch hoặc vùi gốc cây.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Bản cảnh Thành Hoàng, Bản xứ Thổ Địa, Bản gia Táo Quân.",
      "Con kính lạy Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Hôm nay ngày lành tháng tốt cuối năm, tín chủ con thành tâm thắp nén tâm hương kính cáo chư vị Tôn thần và Gia Tiên xin phép cho con cháu được tiến hành bao sái lau dọn bàn thờ và rút tỉa chân nhang cho trang nghiêm sạch đẹp đón Tết Nguyên Đán.",
    wishes:
      "Cúi xin chư vị Tôn thần và Gia Tiên tạm lánh phút chốc để con cháu dọn dẹp chu toàn, không phạm điều sơ suất. Khi hoàn tất kính thỉnh các Ngài hồi vị, phù hộ toàn gia năm mới bình an cát tường.",
  },
  {
    id: "k88-10",
    title: "Văn khấn Lễ Tất Niên (Chiều 29 / 30 Tết – Nguyên văn cổ truyền)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Lễ Tất Niên chiều 30 Tết (hoặc 29 nếu tháng Chạp thiếu) đánh dấu thời khắc khép lại năm cũ, con cháu quây quần dâng mâm cỗ đoàn viên mời Thần Linh và Tổ tiên về ăn Tết.",
    offerings:
      "Mâm ngũ quả, hương hoa, bánh chưng (Miền Bắc) / bánh tét (Miền Trung & Nam), mâm cỗ mặn đầy đặn (gà luộc, giò chả, nem rán, canh măng / thịt kho tàu), rượu trà, trầu cau, vàng mã.",
    couplets: "Tống cựu nghênh tân gia đạo thịnh — Đoàn viên sum họp phúc miên trường",
    regionNote: "Cúng vào buổi chiều ngày cuối năm trước khi cả nhà dùng bữa cơm Tất Niên.",
    content: `Nam mô A Di Đà Phật! (3 lần)

- Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên, Hậu Thổ, chư vị Tôn thần.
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
    id: "k88-11",
    title: "Văn khấn Giao Thừa Ngoài Trời (Lễ Trừ Tịch – Tự động Quan Hành Khiển)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Cúng đúng thời khắc 00h00 (giờ Tý) đêm Giao Thừa ngoài trời để tiễn vị Quan Hành Khiển năm cũ bàn giao công việc và nghênh đón vị Quan Hành Khiển năm mới xuống cai quản nhân gian.",
    offerings:
      "Gà trống hoa luộc nguyên con ngậm hoa hồng đỏ, xôi gấc, bánh chưng/bánh tét, ngũ quả, trầu cau, rượu trà, bộ mũ áo Quan Hành Khiển, 2 đèn nến đặt trên bàn sạch ngoài sân.",
    couplets: "Tống cựu Hành Khiển lưu phúc ấm — Nghênh tân Thái Tuế giáng cát tường",
    regionNote: "Bắt buộc cúng ngoài trời (sân hoặc ban công thoáng) trước rồi mới vào cúng Giao Thừa trong nhà.",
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
    id: "k88-12",
    title: "Văn khấn Giao Thừa Trong Nhà (Nguyên văn cổ truyền)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Tiến hành ngay sau lễ cúng Giao Thừa ngoài trời để dâng hương lễ Phật, Thổ Công và Tổ tiên nội ngoại trong thời khắc đầu xuân năm mới.",
    offerings: "Mâm ngũ quả, bánh chưng/bánh tét, mứt Tết, rượu trà, hoa tươi, mâm cỗ chay hoặc mặn đặt trang trọng trên bàn thờ Gia Tiên.",
    couplets: "Tân xuân khai thái phúc mãn đường — Tổ đức lưu quang thọ vô cương",
    regionNote: "Gia chủ ăn mặc chỉnh tề, mở sáng đèn trong nhà để đón sinh khí năm mới.",
    content: `Nam mô A Di Đà Phật! (3 lần)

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

Chúng con kính mời ngài Bản cảnh Thành Hoàng, Thổ Địa, Hỷ Thần, Phúc Đức Chính Thần, Ngũ Phương Ngũ Thổ Long Mạch Tài Thần, Táo Phủ Thần Quân cùng toàn thể chư vị Tiên Linh, Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, nội ngoại gia tộc giáng lâm trước án thụ hưởng lễ vật.

Nguyện cho tín chủ minh niên khang thái, vạn sự cát tường, bốn mùa bình an, gia đạo hưng long thịnh vượng, tai qua nạn khỏi, sở cầu như ý, sở nguyện tòng tâm.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "k88-13",
    title: "Văn khấn Thần Linh & Gia Tiên Sáng Mùng 1 Tết Nguyên Đán",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Sáng mùng 1 Tết, cả gia đình dậy sớm ăn mặc tươm tất làm lễ dâng hương đầu tiên của năm mới để cầu bình an, trường thọ cho ông bà cha mẹ và vạn sự hanh thông cho con cháu.",
    offerings: "Mâm cỗ Tết sáng mùng 1 (bánh chưng/bánh tét, gà luộc, xôi gấc, giò, canh măng/khổ qua), trà thơm, rượu xuân, mứt kẹo, hoa đào/hoa mai.",
    couplets: "Nguyên đán khai xuân vạn sự hưng — Gia môn tụ phúc bách niên thịnh",
    regionNote: "Thường tiến hành vào buổi sáng trước khi đi chúc Tết họ hàng.",
    deities: [
      "Con kính lạy Đức Đương Lai Hạ Sanh Di Lặc Tôn Phật.",
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Đương niên {{quanHanhKhien}}, Bản cảnh Thành Hoàng, Thổ Công, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Tiên Linh nội ngoại.",
    ],
    body: "Hôm nay là sáng Mùng 1 tháng Giêng năm mới {{yearCanChi}} — Ngày Tết Nguyên Đán cổ truyền. Toàn thể gia quyến chúng con thành tâm sắm sửa hương hoa trà quả, mâm cơm đầu xuân kính dâng trước án.",
    wishes:
      "Cúi xin chư vị Tôn thần và Tổ tiên chứng giám lòng thành, ban phúc lành đầu năm cho ông bà cha mẹ trường thọ an vui, con cháu công danh học hành tấn tới, tài lộc dồi dào, bốn mùa bình an, vạn sự cát tường như ý.",
  },
  {
    id: "k88-14",
    title: "Văn khấn cúng cơm Ngày Mùng 2 Tết (Tưởng niệm Tổ Tiên)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Theo phong tục «Mùng 1 Tết cha, Mùng 2 Tết mẹ, Mùng 3 Tết thầy», ngày Mùng 2 gia đình dâng mâm cơm tươi mới cúng Tổ Tiên (và sang chúc Tết, thắp hương bên nhà ngoại).",
    offerings: "Mâm cơm ngày Tết ấm cúng, trà rượu mới, hoa quả tươi, 3 nén hương thơm.",
    couplets: "Xuân nhật tư ân niệm tổ tiên — Gia hòa vạn sự tất an nhiên",
    regionNote: "Giữ bàn thờ luôn ấm cúng, đèn sáng, nước trà đầy trong suốt 3 ngày Tết.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân chư vị Tôn thần.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay là ngày Mùng 2 tháng Giêng năm {{yearCanChi}}. Tín chủ con thành tâm sửa biện mâm cơm xuân thanh đạm, trà thơm rượu ngọt dâng lên trước án kính mời chư vị Tôn thần và Tổ tiên nội ngoại thụ hưởng.",
    wishes:
      "Cúi xin Tiên Tổ chứng giám lòng hiếu kính, phù hộ cho hai họ nội ngoại luôn gắn kết thuận hòa, sức khỏe dồi dào, cả năm mới an khang thịnh vượng.",
  },
  {
    id: "k88-15",
    title: "Văn khấn Lễ Hóa Vàng Tiễn Tổ Tiên (Mùng 3 – Mùng 5 Tết)",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Lễ Tạ Năm Mới (Hóa Vàng) tiến hành vào ngày Mùng 3, Mùng 4 hoặc Mùng 5 tháng Giêng để làm lễ tiễn chân linh Gia Tiên trở về âm cảnh sau những ngày Tết sum vầy cùng con cháu.",
    offerings: "Mâm cơm mặn (gà trống luộc, bánh chưng/bánh tét, xôi, giò chả), 2 cây mía (để các cụ chống gậy gánh lộc), trầu cau, rượu trà, tiền vàng quần áo giấy.",
    couplets: "Tiệc xuân viên mãn lưu phúc trạch — Kim ngân hóa tiến ấm âm dương",
    regionNote: "Hóa phần tiền vàng của Thần Linh trước, sau đó mới hóa phần của Gia Tiên; rưới nhẹ chén rượu trắng sau khi hóa xong.",
    content: `Nam mô A Di Đà Phật! (3 lần)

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
    id: "k88-16",
    title: "Văn khấn Xuất Hành & Khai Bút Đầu Xuân Năm Mới",
    categorySlug: "tet-nguyen-dan",
    categoryName: "Văn khấn Tết Nguyên Đán",
    meaning:
      "Khấn cáo Tổ tiên và Thần Linh trước khi bước chân ra khỏi nhà đón hướng Hỷ Thần – Tài Thần hoặc trước khi đặt bút viết những dòng chữ đầu tiên của năm mới.",
    offerings: "3 nén hương thơm, chén trà xuân, 1 đĩa bánh mứt nhẹ; giấy bút sạch sẽ ngay ngắn nếu khai bút.",
    couplets: "Khai bút tân xuân sinh diệu trí — Xuất hành cát nhật ngộ quý nhân",
    regionNote: "Chọn giờ Hoàng Đạo và hướng Hỷ Thần / Tài Thần của ngày xuất hành (xem trực tiếp tại mục Tờ Lịch).",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Đương niên {{quanHanhKhien}}, Hỷ Thần, Tài Thần, Văn Xương Đế Quân.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Nhân dịp đầu xuân năm mới {{yearCanChi}}, tín chủ con chọn giờ Hoàng Đạo làm lễ cáo yết xin xuất hành đón hướng Cát Thần và khai bút đầu xuân.",
    wishes:
      "Cúi xin chư vị Tôn thần và Gia Tiên phù hộ độ trì cho bước chân ra đi gặp quý nhân phù trợ, học hành công việc sáng suốt hanh thông, cả năm mới đắc tài đắc lộc, bình an cát tường.",
  },

  // =========================================================================
  // CHỦ ĐỀ 3: VĂN KHẤN CÁC TIẾT TRONG NĂM (10 bài)
  // =========================================================================
  {
    id: "k88-17",
    title: "Văn khấn Rằm Tháng Giêng (Tết Nguyên Tiêu / Thượng Nguyên)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "«Lễ Phật quanh năm không bằng Rằm tháng Giêng». Tết Nguyên Tiêu là ngày Rằm lớn đầu tiên của năm mới, gia đình cúng lễ cầu an, sức khỏe và may mắn cho cả 12 tháng.",
    offerings: "1 mâm lễ chay dâng Phật (hoa tươi, ngũ quả, chè trôi nước/bánh trôi, xôi chè) và 1 mâm cơm cúng Gia Tiên – Thần Linh, đèn nến sáng trang nghiêm.",
    couplets: "Thượng nguyên nguyệt mãn khai phúc vận — Gia đạo an khang hưởng thái hòa",
    regionNote: "Có thể cúng vào tối 14 hoặc sáng/trưa ngày 15 tháng Giêng Âm lịch.",
    deities: [
      "Con kính lạy mười phương Chư Phật, Đức Dược Sư Lưu Ly Quang Vương Phật, Đức Quán Thế Âm Bồ Tát.",
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Thổ Công, Táo Quân cùng Tổ tiên nội ngoại.",
    ],
    body: "Hôm nay là ngày Rằm tháng Giêng — Tết Nguyên Tiêu (Thượng Nguyên) năm {{yearCanChi}}. Tín chủ con thành tâm sắm sửa hương hoa trà quả, bánh trôi chè ngọt, lễ chay tịnh dâng lên trước án.",
    wishes:
      "Cúi xin Chư Phật, Tôn thần và Gia Tiên chứng giám lòng thành, tiêu trừ bệnh tật tai ách, phù hộ toàn gia cả năm mới bình an cát tường, tâm đạo mở mang, tài lộc hưng vượng.",
  },
  {
    id: "k88-18",
    title: "Văn khấn Tết Hàn Thực (Mùng 3 Tháng 3 Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Tết Hàn Thực (Tết bánh trôi bánh chay) mang đậm bản sắc Việt, dâng đĩa bánh trôi trắng tròn và bánh chay ngọt mát lên bàn thờ Tổ tiên tỏ lòng hiếu kính và cầu gia đình viên mãn.",
    offerings: "3 hoặc 5 bát bánh trôi nước, 3 hoặc 5 bát bánh chay, hoa tươi, trầu cau, trà sen, 3 nén hương.",
    couplets: "Hàn thực dâng bánh tư tiên tổ — Viên mãn đoàn viên ấm gia đình",
    regionNote: "Nên cúng vào buổi sáng hoặc trưa ngày mùng 3 tháng 3 Âm lịch.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Phủ Thần Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay là ngày Mùng 3 tháng 3 Âm lịch — Tết Hàn Thực. Gia đình chúng con thành tâm tự tay sửa biện bánh trôi, bánh chay tinh khiết cùng hương hoa trà quả dâng lên trước án.",
    wishes:
      "Cúi xin chư vị Tôn thần và Tổ tiên chứng giám lòng thành, thụ hưởng lễ vật, phù hộ cho toàn gia luôn tròn đầy hòa thuận như đĩa bánh trôi, sức khỏe dồi dào, vạn sự tốt lành.",
  },
  {
    id: "k88-19",
    title: "Văn khấn Tảo Mộ Tiết Thanh Minh (Thần Linh & Gia Tiên)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Tiết Thanh Minh (đầu tháng 3 Âm lịch / 4–5 tháng 4 Dương lịch) là dịp con cháu đi thăm viếng, phát cỏ, đắp đất tu sửa phần mộ ông bà tổ tiên theo đạo lý «Uống nước nhớ nguồn».",
    offerings: "Hương đèn, hoa cúc trắng/vàng, trầu cau, trái cây tươi, rượu trắng, nước sạch, xôi gà hoặc lễ chay, tiền vàng.",
    couplets: "Thanh minh tảo mộ tư tiên tổ — Hiếu nghĩa lưu phương ấm hậu nhân",
    regionNote: "Khấn trình báo Thần Linh Thổ Địa khu nghĩa trang trước khi thắp hương tại mộ phần gia tiên.",
    deities: [
      "Con kính lạy ngài Kim Niên {{quanHanhKhien}}, Bản cảnh Thành Hoàng, Thổ Địa Long Mạch, Tiền Chu Tước, Hậu Huyền Vũ, Tả Thanh Long, Hữu Bạch Hổ cai quản khu đất này.",
      "Con kính lạy Hương linh Tiên Tổ nội ngoại an nghỉ tại phần mộ này.",
    ],
    body: "Hôm nay nhân tiết Thanh Minh trời quang mây tạnh, con cháu chúng con thành tâm sắm sửa hương hoa trà quả, đến trước phần mộ dọn cỏ đắp đất, thắp nén tâm hương kính dâng.",
    wishes:
      "Cúi xin chư vị Tôn thần bản xứ cho phép con cháu tu sửa phần mộ, che chở cho linh hồn Tiên Tổ được an giấc ngàn thu. Kính mời Tiên Tổ chứng giám lòng hiếu kính, phù hộ độ trì cho toàn gia bình an mạnh khỏe, gia đạo hưng thịnh.",
  },
  {
    id: "k88-20",
    title: "Văn khấn Giỗ Tổ Hùng Vương (Mùng 10 Tháng 3 Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "«Dù ai đi ngược về xuôi / Nhớ ngày Giỗ Tổ mùng mười tháng ba». Ngày Quốc Giỗ tưởng nhớ 18 đời Vua Hùng đã có công dựng nước Văn Lang.",
    offerings: "Bánh chưng, bánh giầy, hương hoa, trầu cau, ngũ quả, nước trà thanh khiết.",
    couplets: "Hùng Vương dựng nước truyền muôn thuở — Lạc Việt đồng tâm thịnh vạn niên",
    regionNote: "Có thể hành lễ tại Đền Hùng, đền thờ Quốc Tổ địa phương hoặc thắp hương tưởng niệm tại bàn thờ Gia Tiên.",
    deities: [
      "Con kính lạy Đức Quốc Tổ Lạc Long Quân, Quốc Mẫu Âu Cơ cùng 18 đời Đức Vua Hùng Anh Linh.",
      "Con kính lạy Hoàng Thiên Hậu Thổ và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Hôm nay là ngày Mùng 10 tháng 3 Âm lịch — Ngày Giỗ Tổ Hùng Vương. Con cháu Lạc Hồng thành tâm dâng bánh chưng bánh giầy, hương hoa trà quả tưởng niệm công đức dựng nước mở cõi của các Vua Hùng.",
    wishes:
      "Nguyện cầu quốc thái dân an, non sông gấm vóc mãi thanh bình thịnh vượng, gia đình con cháu giữ trọn đạo hiếu nghĩa, sức khỏe dồi dào, vạn sự cát tường.",
  },
  {
    id: "k88-21",
    title: "Văn khấn Đại Lễ Phật Đản Tại Gia (Rằm Tháng Tư Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Kỷ niệm ngày Đức Phật Thích Ca Mâu Ni đản sanh (Rằm tháng 4 Âm lịch), dịp Phật tử dâng lễ chay thanh tịnh, ăn chay niệm Phật, phóng sinh và làm việc thiện.",
    offerings: "Lễ chay 100%: Hoa sen hồng/trắng, đĩa ngũ quả sạch, nước tinh khiết, hương trầm, đèn hoa đăng.",
    couplets: "Phật đản quang minh soi pháp giới — Từ bi hỷ xả độ quần sinh",
    regionNote: "Tuyệt đối không sát sinh, không dâng lễ mặn hay vàng mã trong lễ Phật Đản.",
    deities: [
      "Nam mô Bổn Sư Thích Ca Mâu Ni Phật (3 lần).",
      "Con kính lạy mười phương Chư Phật, Chư vị Bồ Tát, Chư Hiền Thánh Tăng.",
    ],
    body: "Hôm nay là ngày Rằm tháng Tư — Đại Lễ Phật Đản năm {{yearCanChi}}. Đệ tử con thành tâm sửa biện hương hoa lễ chay tinh khiết kính dâng cúng dường Đức Bổn Sư Thích Ca Mâu Ni Phật.",
    wishes:
      "Nguyện học theo hạnh từ bi trí tuệ của Đức Phật, cầu cho thế giới hòa bình, chúng sinh an lạc, gia đình chúng con thân tâm thanh tịnh, tật bệnh tiêu trừ, gia đạo hưng thịnh.",
  },
  {
    id: "k88-22",
    title: "Văn khấn Tết Đoan Ngọ (Mùng 5 Tháng 5 Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Tết Đoan Ngọ (Tết giữa năm / giết sâu bọ) rơi vào chính Ngọ ngày 5/5 Âm lịch, dịp dâng sản vật đầu mùa tạ ơn trời đất, Tổ tiên và cầu sức khỏe vượt qua nắng nóng mùa hạ.",
    offerings: "Cơm rượu nếp cái / rượu nếp cẩm, bánh ú tro (bánh gio), trái cây mùa hè (vải thiều, mận, đào, dưa hấu), hoa tươi, trà thơm (Miền Trung & Nam thêm thịt vịt, chè kê / chè trôi nước).",
    couplets: "Đoan Ngọ chính dương trừ chướng khí — Hạ thiên ngũ cốc đắc phong đăng",
    regionNote: "Nên cúng vào buổi sáng hoặc đúng giờ Ngọ (11h–13h) ngày 5/5 Âm lịch.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Thổ Công, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay là ngày Mùng 5 tháng 5 Âm lịch — Tết Đoan Ngọ. Tín chủ con thành tâm sắm sửa cơm rượu nếp, bánh ú tro, trái cây đầu mùa cùng hương hoa trà quả dâng lên trước án.",
    wishes:
      "Cúi xin chư vị Tôn thần và Tổ tiên chứng giám lòng thành, thụ hưởng lễ vật, phù hộ cho toàn gia diệt trừ dịch bệnh chướng khí mùa hè, mạnh khỏe bình an, công việc mùa màng bội thu.",
  },
  {
    id: "k88-23",
    title: "Văn khấn Lễ Thất Tịch (Mùng 7 Tháng 7 Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Ngày Mùng 7 tháng 7 Âm lịch (Lễ Thất Tịch / Khất Xảo) theo dân gian là dịp cầu duyên lành, gia đình êm ấm và cầu sự khéo léo, thông minh trong công việc, học hành.",
    offerings: "Chè đậu đỏ (tượng trưng may mắn, duyên lành), hoa tươi, đĩa quả ngọt, nước sạch, 3 nén hương.",
    couplets: "Thất tịch lương duyên thiên tác hợp — Gia hòa nhân thuận phúc lâu dài",
    regionNote: "Cúng giản dị, thanh tịnh vào sáng hoặc chiều tối mùng 7/7 Âm lịch.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Nguyệt Lão Tơ Hồng chư vị Tôn thần.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Hôm nay là ngày Mùng 7 tháng 7 Âm lịch — Tiết Thất Tịch. Tín chủ con thành tâm dâng hương hoa, trái ngọt, chè đậu đỏ kính cáo chư vị Tôn thần và Gia Tiên.",
    wishes:
      "Cúi xin các Ngài chứng giám lòng thành, phù hộ cho gia đạo thuận hòa yêu thương, người trẻ gặp lương duyên tốt đẹp bền lâu, công việc học hành khéo léo sáng suốt.",
  },
  {
    id: "k88-24",
    title: "Văn khấn Đại Lễ Vu Lan Báo Hiếu (Rằm Tháng Bảy Âm Lịch)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Rằm tháng Bảy là mùa Vu Lan Báo Hiếu theo gương Đức Đại Hiếu Mục Kiền Liên, dịp con cháu bày tỏ lòng biết ơn sâu sắc với cha mẹ hiện tiền và cầu siêu độ cho Cửu Huyền Thất Tổ.",
    offerings: "Mâm lễ chay dâng Phật, mâm cơm cúng Gia Tiên (chay hoặc mặn), hoa sen/hoa cúc, ngũ quả, trà thơm, quần áo giấy dâng Tiên Tổ.",
    couplets: "Vu Lan báo hiếu ân sinh dưỡng — Cửu Huyền siêu thoát hưởng an vui",
    regionNote: "Cúng Phật & Gia Tiên trong nhà vào ban ngày; nếu cúng Cô Hồn phải bày riêng bàn lễ ngoài trời vào chiều tối.",
    deities: [
      "Con kính lạy Đức Bổn Sư Thích Ca Mâu Ni Phật, Đức Đại Hiếu Mục Kiền Liên Tôn Giả.",
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Phủ Thần Quân.",
      "Con kính lạy Cửu Huyền Thất Tổ, Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, nội ngoại Gia Tiên.",
    ],
    body: "Hôm nay là ngày Rằm tháng Bảy — Đại Lễ Vu Lan Báo Hiếu năm {{yearCanChi}}. Nhớ công ơn sinh thành dưỡng dục sâu dày như trời biển, tín chủ con thành tâm sắm sửa hương hoa trà quả, mâm cơm hiếu lễ dâng lên trước án.",
    wishes:
      "Nguyện cầu cha mẹ hiện tiền tăng long phúc thọ, thân tâm an lạc; cha mẹ quá vãng cùng Cửu Huyền Thất Tổ nương nhờ Phật lực sớm siêu sinh miền Tịnh Độ, phù hộ cho con cháu đời đời hiếu thảo bình an.",
  },
  {
    id: "k88-25",
    title: "Văn khấn Cúng Cô Hồn / Chúng Sinh Tháng 7 (Nguyên văn cổ lục bát)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Lễ thí thực ngoài trời cho thập loại cô hồn không nơi nương tựa trong tháng 7 xá tội vong nhân, thể hiện lòng từ bi bác ái của người Việt.",
    offerings: "Cháo trắng nấu loãng (12 chén), gạo, muối, bỏng ngô, khoai luộc, mía chặt khúc, bánh kẹo, quần áo chúng sinh giấy, nước lọc đặt ngoài sân/vỉa hè lúc 17h–19h.",
    couplets: "Từ bi thí thực tiêu oan nghiệp — Bố thí hồi hướng đắc bình an",
    regionNote: "Bắt buộc cúng ngoài trời, cúng xong rải gạo muối ra 4 phương, không mang đồ cúng cô hồn vào trong nhà.",
    content: `Nam mô A Di Đà Phật! (3 lần)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con lạy Đức Phật A Di Đà, Đức Bồ Tát Quán Thế Âm, Táo Phủ Thần Quân Chính Thần.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con là: {{ownerName}} — Ngụ tại: {{address}}.

Tiết tháng Bảy sắp thu phân,
Ngày rằm xá tội vong nhân hải hà.
Âm cung mở cửa ngục ra,
Vong linh không cửa không nhà.
Đại Thánh Khảo Giáo – A Nan Đà Tôn Giả,
Tiếp chúng sinh không mả, không mồ bốn phương.
Gốc cây, xó chợ, đầu đường,
Không nơi nương tựa đêm ngày lang thang.
Quanh năm đói rét cơ hàn,
Không manh áo mỏng che làn heo may.
Cô hồn Nam Bắc Đông Tây,
Trẻ già trai gái về đây hợp đoàn.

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
    id: "k88-26",
    title: "Văn khấn Rằm Trung Thu (15/8 ÂL) & Tết Cơm Mới (10/10 ÂL)",
    categorySlug: "cac-tiet-trong-nam",
    categoryName: "Văn khấn các tiết trong năm",
    meaning:
      "Rằm tháng Tám (Tết Trung Thu đoàn viên) và Mùng 10 tháng Mười (Tết Cơm Mới / Tết Trùng Thập) là dịp dâng sản vật mùa thu (cốm mới, bánh nướng bánh dẻo, gạo mới) cảm tạ Trời Đất & Tổ Tiên.",
    offerings: "Bánh nướng, bánh dẻo, cốm làng Vòng, bưởi ngọt, hồng đỏ, trà sen (Trung Thu) hoặc bát cơm gạo nếp mới thơm dẻo, gà luộc (Tết Cơm Mới).",
    couplets: "Trung thu nguyệt sáng đoàn viên phúc — Tân mễ hương thơm tạ tổ ân",
    regionNote: "Cúng Gia Tiên vào ban ngày trước khi trẻ nhỏ phá cỗ trông trăng vào buổi tối.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân chư vị Tôn thần.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Tết Trung Thu / Tết Cơm Mới). Tín chủ con thành tâm bày biện hương hoa, trà sen, bánh trái mùa thu / sản vật gạo mới dâng lên trước án kính mời chư vị Tôn thần và Tổ tiên.",
    wishes:
      "Cúi xin các Ngài chứng giám lòng thành, thụ hưởng lễ vật, phù hộ cho toàn gia luôn sum vầy tròn đầy như ánh trăng rằm, mùa màng công việc sung túc, trẻ nhỏ ngoan ngoãn học giỏi, gia đạo bình an.",
  },

  // =========================================================================
  // CHỦ ĐỀ 4: VĂN KHẤN MỒNG MỘT VÀ MƯỜI RẰM (6 bài)
  // =========================================================================
  {
    id: "k88-27",
    title: "Văn khấn Thổ Công & Chư Vị Thần Linh Ngày Mùng 1 và Rằm",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Khấn riêng Ban Thần Linh, Thổ Công, Táo Quân, Long Mạch vào ngày Sóc (Mùng 1) và Vọng (Rằm) hàng tháng để tạ ơn các Ngài đã cai quản, che chở cho gia trạch.",
    offerings: "Hương trầm, hoa cúc vàng/hoa hồng, đĩa ngũ quả, 3 chén nước sạch, trầu cau, bánh kẹo (hoặc xôi gà tùy tâm).",
    couplets: "Thổ địa long mạch an gia trạch — Táo phủ thần quân bảo thái bình",
    regionNote: "Theo cổ lễ, luôn khấn Thần Linh Thổ Công trước rồi mới khấn Gia Tiên.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy ngài Bản gia Thổ Địa Long Mạch Tôn thần, Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần cùng các ngài Thần Linh cai quản trong xứ này.",
    ],
    body: "Hôm nay là ngày Sóc Vọng ({{lunarDate}} năm {{yearCanChi}}). Tín chủ con thành tâm sắm sửa hương hoa lễ vật, trà quả thanh tịnh, thắp nén tâm hương dâng lên trước án.",
    wishes:
      "Cúi xin chư vị Tôn thần giáng lâm chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho gia trạch chúng con luôn an ninh khang thái, cửa nhà yên ấm, công việc hanh thông, tài lộc vượng tiến.",
  },
  {
    id: "k88-28",
    title: "Văn khấn Gia Tiên Ngày Mùng 1 và Rằm Hàng Tháng",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Tỏ lòng thành kính, tưởng nhớ công đức Tổ tiên vào ngày Mùng 1 và ngày Rằm mỗi tháng, cầu mong ông bà phù hộ cho con cháu mạnh khỏe, hiếu thuận.",
    offerings: "Hương thơm, hoa tươi, trầu cau, ngũ quả, nước sạch hoặc trà sen (có thể kèm mâm cơm chay/mặn tùy tâm).",
    couplets: "Tổ công tông đức thiên niên thịnh — Tử hiếu tôn hiền vạn đại vinh",
    regionNote: "Nên cúng vào buổi sáng hoặc trước 19h tối; thay nước sạch mới trước khi thắp hương.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản cảnh Thành Hoàng, Thổ Địa, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội nội ngoại Gia Tiên.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}. Tín chủ con nhờ ơn đức Trời Đất, cù lao Tiên Tổ, thành tâm sắm lễ hương hoa trà quả, thắp nén tâm hương dâng lên trước án.",
    wishes:
      "Chúng con kính mời chư vị Hương linh Gia Tiên nội ngoại thương xót con cháu, linh thiêng hiện về chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho toàn gia luôn mạnh khỏe bình an, gia đạo hưng long, vạn sự cát tường.",
  },
  {
    id: "k88-29",
    title: "Văn khấn Thần Tài – Ông Địa Ngày Mùng 1, Rằm & Mùng 10",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Cầu tài lộc, buôn may bán đắt, kinh doanh hanh thông và bảo vệ bình an cho cửa hàng, gia trạch.",
    offerings: "Hoa cúc hoặc hoa đồng tiền, 5 loại trái cây, 5 chén nước sạch, đĩa bánh kẹo, 3 nén hương (ngày Mùng 10 thêm bộ Tam Sên hoặc cá lóc nướng ở Miền Nam).",
    couplets: "Thổ năng sinh bạch ngọc — Địa khả xuất hoàng kim",
    regionNote: "Lau sạch bàn thờ bằng nước lá bưởi hoặc rượu gừng ấm trước khi dâng lễ.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.",
      "Con kính lạy ngài Thần Tài tiền vị và các ngài Thần Linh, Thổ Địa cai quản trong xứ này.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}. Tín chủ thành tâm sửa biện hương hoa, lễ vật, kim ngân, trà quả kính dâng trước án Thần Tài – Thổ Địa.",
    wishes:
      "Cúi xin Thần Tài thương xót tín chủ, giáng lâm chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho công việc kinh doanh thuận lợi, khách hàng tấp nập, tài lộc tăng tiến, sở cầu tất ứng, sở nguyện tòng tâm.",
  },
  {
    id: "k88-30",
    title: "Văn khấn Ban Phật Tại Gia Ngày Mùng 1 và Rằm (Lễ Chay)",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Dành cho các gia đình có thiết lập bàn thờ Phật tại gia, dâng hương hoa quả chay thanh tịnh vào ngày Sóc Vọng để tu tâm dưỡng tính và cầu bình an.",
    offerings: "Lễ chay hoàn toàn: Hoa sen / hoa huệ / hoa cúc, đĩa trái cây tươi, 1–3 ly nước tinh khiết, hương trầm sạch.",
    couplets: "Phật quang phổ chiếu an gia trạch — Từ bi hỷ xả trưởng thiện căn",
    regionNote: "Chắp tay hình búp sen lạy 3 lạy; không dâng đồ mặn hay vàng mã lên Ban Phật.",
    deities: [
      "Nam mô Bổn Sư Thích Ca Mâu Ni Phật.",
      "Nam mô Tiếp Dẫn Đạo Sư A Di Đà Phật.",
      "Nam mô Đại Từ Đại Bi Quán Thế Âm Bồ Tát cùng mười phương Chư Phật, Chư Bồ Tát, Hộ Pháp Thiện Thần.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, đệ tử con thành tâm dâng hương hoa, trái cây tinh khiết cúng dường trước án Tam Bảo tại gia.",
    wishes:
      "Cúi xin Chư Phật, Bồ Tát từ bi gia hộ cho gia đình chúng con thân tâm thanh tịnh, tật bệnh tiêu trừ, biết làm lành lánh dữ, gia đạo hòa thuận, hồi hướng công đức cho Cửu Huyền Thất Tổ siêu sinh Tịnh Độ.",
  },
  {
    id: "k88-31",
    title: "Văn khấn Bà Cô Ông Mãnh Ngày Mùng 1, Rằm & Lễ Tết",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Theo tín ngưỡng dòng tộc Việt Nam, Bà Cô Ông Mãnh là những bậc tiền nhân mất trẻ chưa lập gia đình rất linh thiêng, luôn theo sát che chở cho con cháu trong nhà.",
    offerings: "Hương hoa tươi, trà ngọt, đĩa bánh kẹo / trái cây, nước sạch dâng tại bát hương Bà Cô Ông Mãnh (bên trái nhìn từ ngoài vào).",
    couplets: "Huyền Cô hiển ứng bảo bình an — Mãnh Tổ linh thiêng phù hậu duệ",
    regionNote: "Đặt lễ gọn gàng trang nghiêm bên cạnh bàn thờ Gia Tiên.",
    deities: [
      "Con kính lạy Bản gia Bà Cô Ông Mãnh, Huyền Cô Huyền Cậu, Cô Bé Cậu Bé nội ngoại họ tộc.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}. Tín chủ con thành tâm sắm sửa hương hoa trà quả, bánh trái tinh khiết dâng lên trước án kính mời chư vị Bà Cô Ông Mãnh nội ngoại.",
    wishes:
      "Cúi xin chư vị thương xót con cháu, chứng giám lòng thành, thụ hưởng lễ vật, che chở cho trẻ nhỏ trong nhà ngoan ngoãn khỏe mạnh, người lớn làm ăn thuận lợi, gia đạo bình an.",
  },
  {
    id: "k88-32",
    title: "Văn khấn Cúng Chúng Sinh / Cô Hồn Ngày Mùng 2 & 16 Hàng Tháng",
    categorySlug: "mong-mot-va-ram",
    categoryName: "Văn khấn Mồng Một và Mười Rằm",
    meaning:
      "Tục cúng thí thực vào ngày Mùng 2 và 16 Âm lịch hằng tháng (phổ biến tại các gia đình kinh doanh và khu vực Miền Trung, Miền Nam) để bố thí cho vong linh vãng lai cầu buôn bán thuận lợi.",
    offerings: "Cháo trắng, gạo muối, bánh kẹo, trái cây nhỏ, nước lọc, nhang thơm đặt trên bàn nhỏ ngoài cửa vào chiều tối.",
    couplets: "Bố thí thiện tâm sinh phúc báo — Hòa mục bốn phương đắc tài lộc",
    regionNote: "Cúng ngoài trời, xong lễ rải gạo muối ra ngoài đường.",
    deities: [
      "Con kính lạy Đức Quán Thế Âm Bồ Tát, Đức Địa Tạng Vương Bồ Tát.",
      "Con kính lạy các ngài Thần Linh Thổ Địa cai quản khu vực này.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm bày biện cháo trắng, gạo muối, bánh trái ngoài trời thí thực cho các hương linh vãng lai không nơi nương tựa.",
    wishes:
      "Mong chư vị thụ hưởng no đủ, hoan hỷ siêu thoát, không quấy nhiễu việc làm ăn sinh sống, phù hộ cho cửa hàng và gia đình bình an thuận lợi.",
  },

  // =========================================================================
  // CHỦ ĐỀ 5: VĂN KHẤN NGHI LỄ VÒNG ĐỜI (12 bài)
  // =========================================================================
  {
    id: "k88-33",
    title: "Văn khấn Cúng Mụ Đầy Tháng Cho Bé (12 Bà Mụ & 3 Đức Ông – Nguyên văn)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Tạ ơn 12 Bà Mụ (Thập Nhị Mụ Nương) và 3 Đức Ông đã nặn hình hài và che chở bé mẹ tròn con vuông tròn 1 tháng tuổi. Tính ngày theo tục «Gái lùi 2, Trai lùi 1» theo Âm lịch.",
    offerings: "12 chén chè nhỏ + 1 tô lớn (trai đậu trắng, gái trôi nước), 12 đĩa xôi nhỏ + 1 đĩa lớn, gà luộc chéo cánh, trầu têm cánh phượng, hoa tươi, 12 đôi hài xanh + 1 đôi lớn.",
    couplets: "Thập nhị Mụ Nương thùy hộ niệm — Bách niên phúc thọ bảo anh nhi",
    regionNote: "Sau lễ cúng có nghi thức «Khai hoa» (bắt miếng) chúc phúc cho em bé.",
    content: `Nam mô A Di Đà Phật! (3 lần)
Nam mô Đại Bi Quán Thế Âm Bồ Tát!

- Con lạy Đệ nhất Thiên tỷ đại tiên chúa, Đệ nhị Thiên đế đại tiên chúa, Đệ tam Thiên Mụ đại tiên chúa.
- Con kính lạy Tam thập lục cung chư vị Tiên Nương (12 Bà Mụ).
- Con kính lạy Tam vị Đức Ông (Thánh sư, Tổ sư, Tiên sư).
- Con kính lạy các đấng Thần Linh, Thổ Công địa mạch, Thổ Địa chính thần, Tiên Tổ nội ngoại.

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Gia đình tín chủ chúng con là: {{ownerName}}, ngụ tại: {{address}}.

Nay nhân ngày Đầy Tháng của cháu bé, chúng con thành tâm sắm sửa hương hoa lễ vật, xôi chè trầu cau bày lên trước án kính cẩn tâu trình:
Nhờ ơn thập phương Chư Phật, chư vị Tiên Bà, Đức Ông và Tiên Tổ nội ngoại đã che chở cho mẹ tròn con vuông. Cúi xin các Ngài giáng lâm thụ hưởng lễ vật, vuốt ve che chở cho cháu ăn ngon ngủ yên, hay ăn chóng lớn, vô bệnh vô tật, thông minh sáng láng, kiếp kiếp hưởng vinh hoa phú quý.

Nam mô A Di Đà Phật! (3 lần) — Cẩn cáo!`,
  },
  {
    id: "k88-34",
    title: "Văn khấn Lễ Thôi Nôi Tròn 1 Tuổi Cho Bé",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Lễ tạ ơn 12 Bà Mụ, 3 Đức Ông và Tổ Tiên khi bé tròn 1 tuổi Âm lịch, đánh dấu bước rời khỏi chiếc nôi sang giai đoạn tập đi, kèm mâm đồ bốc thôi nôi.",
    offerings: "Mâm lễ Mụ (xôi, chè, gà luộc, trầu cau, hoa quả) và mâm đồ chơi bốc thôi nôi (bút, sách, gương, lược, xôi, tiền, máy tính...).",
    couplets: "Tuổi mới khang ninh thông tuệ trưởng — Gia đường hỷ khí phúc miên trường",
    regionNote: "Cúng vào buổi sáng ngày Thôi Nôi (tính theo Âm lịch: gái lùi 2, trai lùi 1).",
    deities: [
      "Con kính lạy 12 Bà Mụ (Thập Nhị Mụ Nương), Tam vị Đức Ông và Tam thập lục cung Tiên Nương.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Hôm nay cháu bé trong gia đình vừa tròn một năm tuổi (Lễ Thôi Nôi). Gia đình chúng con thành tâm bày biện hương hoa xôi chè, gà luộc trầu cau kính dâng cảm tạ 12 Bà Mụ, 3 Đức Ông và Gia Tiên suốt năm đầu đời đã che chở cho cháu bình an khôn lớn.",
    wishes:
      "Cúi xin các Ngài tiếp tục phù hộ độ trì cho cháu bước sang tuổi mới mạnh khỏe lanh lợi, bước đi vững vàng, thông minh hiếu thảo, tương lai rạng rỡ.",
  },
  {
    id: "k88-35",
    title: "Văn khấn Lễ Cúng Căn (Bé tròn 3 tuổi, 6 tuổi, 9 tuổi, 12 tuổi)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Lễ Cúng Căn (cúng đốt) là lễ tạ ơn 12 Bà Mụ vào các mốc 3, 6, 9 và 12 tuổi Âm lịch (đặc biệt lễ 12 tuổi là lễ «tạ Mụ» cuối cùng khi bé bước vào tuổi thiếu niên).",
    offerings: "12 phần lễ nhỏ + 1 phần lớn (xôi, chè, oản, trầu cau), gà luộc, hoa tươi, ngũ quả.",
    couplets: "Tam lục cửu thập nhị niên trưởng — Phúc đức bình an trọn thiếu niên",
    regionNote: "Phổ biến ở cả 3 miền, giúp cha mẹ gửi gắm mong ước con cái vượt qua các mốc tuổi phát triển khỏe mạnh.",
    deities: [
      "Con kính lạy 12 Bà Mụ (Thập Nhị Mụ Nương), 3 Đức Ông và chư vị Tiên Nương.",
      "Con kính lạy Bản gia Thổ Công và Tổ tiên nội ngoại.",
    ],
    body: "Hôm nay nhân dịp cháu trong gia đình tròn mốc tuổi Cúng Căn (3 / 6 / 9 / 12 tuổi), gia đình chúng con thành tâm sắm lễ tạ ơn 12 Bà Mụ và Đức Ông đã nâng đỡ bảo bọc cháu trong suốt những năm thơ ấu.",
    wishes:
      "Cúi xin các Ngài chứng giám lòng thành, phù hộ độ trì cho cháu luôn mạnh khỏe, chăm ngoan học giỏi, bình an vô sự trên chặng đường trưởng thành.",
  },
  {
    id: "k88-36",
    title: "Văn khấn Lễ Dạm Ngõ (Chạm Ngõ / Đám Nói)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Nghi thức mở đầu hôn lễ khi nhà trai mang lễ vật sang nhà gái đặt vấn đề trăm năm và xin phép Gia Tiên chứng giám cho đôi trẻ chính thức tìm hiểu.",
    offerings: "Cơi trầu cau têm cánh phượng, cặp trà sen, cặp rượu ngon, bánh cốm / bánh phu thê, đĩa hoa quả tươi đặt trang trọng lên bàn thờ Gia Tiên nhà gái.",
    couplets: "Duyên lành sơ định hai họ thuận — Phúc tổ tương phù bách niên giai lão",
    regionNote: "Miền Bắc chọn số chẵn lễ vật bên trong; Miền Nam gọi là Đám Nói.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công, Táo Quân.",
      "Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, liệt vị Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay ngày lành tháng tốt, hai gia đình chúng con hội ngộ làm lễ Dạm Ngõ (Chạm Ngõ) đặt vấn đề trăm năm cho đôi trẻ. Chúng con thành tâm dâng cơi trầu, chén rượu, bánh trái lên bàn thờ Gia Tiên kính cáo.",
    wishes:
      "Cúi xin Tổ Tiên chứng giám tác hợp cho đôi trẻ duyên lành gắn kết, hai bên gia đình thông gia thuận hòa, mọi khâu chuẩn bị ăn hỏi cưới xin sắp tới đều suôn sẻ viên mãn.",
  },
  {
    id: "k88-37",
    title: "Văn khấn Lễ Ăn Hỏi & Lễ Cưới Gia Tiên (Nguyên văn cổ truyền)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Dùng cho cả nhà trai (Lễ Thành Hôn) và nhà gái (Lễ Ăn Hỏi / Lễ Vu Quy) để trình báo đại hỷ sự trước bàn thờ Tổ Tiên và xin phúc ấm cho đôi uyên ương.",
    offerings: "Tráp sính lễ trầu cau, rượu trà, bánh cốm/bánh phu thê, đèn cầy Long Phụng, hương hoa tươi.",
    couplets: "Bách niên giai lão cầm sắt hòa — Lưỡng họ đồng tâm phúc thọ trường",
    regionNote: "Cô dâu chú rể đứng trang nghiêm trước bàn thờ làm lễ 2 lạy với cha mẹ còn sống và 4 lạy với Tổ tiên đã khuất.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ Địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
- Con kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, liệt vị Gia Tiên nội ngoại.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}), nhân dịp gia đình chúng con có việc đại hỷ sự (Lễ Ăn Hỏi / Lễ Thành Hôn / Lễ Vu Quy) cho con cháu.
Nay thủ tục hôn lễ đã thành, chúng con sắm sửa hương hoa lễ vật kính dâng trước linh tọa Ngũ tự Gia thần và linh bài liệt vị Gia Tiên, kính cẩn khấn cầu:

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

Cúi xin chư vị Tôn thần và Gia Tiên nội ngoại chứng giám lòng thành, phù hộ độ trì cho đôi trẻ trăm năm hạnh phúc, đầu bạc răng long, xây dựng gia đình êm ấm vẹn tròn đạo nghĩa.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "k88-38",
    title: "Văn khấn Lễ Lại Mặt (Nhị Hỷ) Sau Ngày Cưới",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Sau ngày cưới 1 đến 3 ngày, vợ chồng mới cưới mang lễ vật về thăm nhà gái (Lễ Lại Mặt) và thắp hương tạ lễ trước bàn thờ Gia Tiên bên ngoại.",
    offerings: "1 đĩa xôi gà hoặc giò chả, bánh trái, rượu trà, hoa tươi.",
    couplets: "Tân hôn viên mãn tạ gia tiên — Lưỡng tộc giao hòa phúc vĩnh miên",
    regionNote: "Thể hiện lòng hiếu thảo của chàng rể mới và sự gắn bó của con gái với gia đình bên ngoại.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại bên nhà gái.",
    ],
    body: "Hôm nay là ngày Lại Mặt sau lễ thành hôn, vợ chồng con mang chút lễ mọn về thăm cha mẹ và thành tâm thắp nén tâm hương kính tạ Gia Tiên.",
    wishes:
      "Cúi xin Tổ tiên chứng giám, phù hộ cho hai vợ chồng trẻ luôn yêu thương hòa thuận, hiếu kính hai bên cha mẹ, làm ăn phát đạt, gia đình hạnh phúc bền lâu.",
  },
  {
    id: "k88-39",
    title: "Văn khấn Lễ Động Thổ Khởi Công Làm Nhà (Nguyên văn chuẩn)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Nghi lễ quan trọng bậc nhất khi khởi công xây dựng dương cơ trụ trạch, kính cáo Thổ Địa, Long Mạch, Thái Tuế xin phép động thổ đào móng.",
    offerings: "Gà trống tơ luộc ngậm hoa hồng, xôi gấc, bộ Tam Sên, gạo muối, 3 chén rượu, 3 chén nước, 5 lá trầu + 5 quả cau, ngũ quả, 9 bông hồng đỏ, tiền vàng ngũ phương.",
    couplets: "Động thổ khai cơ sinh vượng khí — Hưng gia lập nghiệp đắc bình an",
    regionNote: "Đợi hương cháy quá nửa, gia chủ (hoặc người mượn tuổi) tự tay cuốc 5 hoặc 7 nhát đầu tiên tại góc hướng Cát.",
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
- Con kính lạy Quan Đương niên {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.
- Con kính lạy các Tôn thần bản xứ cai quản trong khu vực này.

Tín chủ (chúng) con là: {{ownerName}}
Ngụ tại: {{address}}

Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}} (Dương lịch: {{solarDate}}).
Tín chủ con thành tâm sắm lễ, quả cau lá trầu, hương hoa trà quả, thắp nén tâm hương dâng lên trước án, có lời thưa rằng:
Hôm nay tín chủ con khởi tạo xây dựng ngôi dương cơ trụ trạch tại địa chỉ {{address}} để làm nơi cư ngụ cho gia đình con cháu. Nay chọn được ngày lành tháng tốt, kính cáo chư vị Linh Thần, cúi mong soi xét và cho phép được động thổ.

Tín chủ con thành tâm kính mời ngài Kim Niên Đương Cai Thái Tuế, ngài Bản Cảnh Thành Hoàng, ngài Bản Xứ Thần Linh Thổ Địa, ngài Định Phúc Táo Quân, các ngài Địa Chúa Long Mạch Tôn Thần cùng các vị Tiền chủ, Hậu chủ giáng lâm chứng giám thụ hưởng lễ vật, độ cho khởi công suôn sẻ, thợ thuyền bình an, công trình sớm hoàn mãn, vạn sự hanh thông.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
  },
  {
    id: "k88-40",
    title: "Văn khấn Lễ Cất Nóc / Đổ Mái (Lễ Thượng Lương)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Cáo yết Thần Linh và Gia Tiên khi hoàn thành phần khung thô, tiến hành gác đòn dông hoặc đổ mái bằng tầng cao nhất.",
    offerings: "Gà trống luộc, xôi gấc, ngũ quả, 9 bông hồng đỏ, rượu trà, trầu cau, bộ quần áo Quan Thần Linh, tiền vàng.",
    couplets: "Thượng lương cát nhật hưng gia trạch — An cư lạc nghiệp vạn niên trường",
    regionNote: "Làm lễ đúng giờ Hoàng Đạo hợp tuổi gia chủ (hoặc người mượn tuổi).",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, ngài Kim niên {{quanHanhKhien}}, {{hanhBinh}}, {{phanQuan}}.",
      "Con kính lạy Bản cảnh Thành Hoàng, Thổ Địa Long Mạch, Táo Quân cùng Gia Tiên nội ngoại.",
    ],
    body: "Hôm nay tín chủ con chọn được ngày lành tháng tốt tiến hành lễ Cất Nóc (Thượng Lương / Đổ Mái) cho ngôi nhà xây dựng tại {{address}}. Phần thô đã cơ bản hoàn thành, con thành tâm dâng lễ tấu trình.",
    wishes:
      "Cúi xin chư vị Tôn thần và Gia Tiên tiếp tục phù hộ độ trì cho việc đổ mái thuận lợi an toàn, công trình bền vững trăm năm, sau này gia đình an cư lạc nghiệp, tài lộc hưng thịnh.",
  },
  {
    id: "k88-41",
    title: "Văn khấn Lễ Nhập Trạch (Dọn Về Nhà Mới)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Trình báo Thổ Công, Thần Linh bản xứ khi dọn vào ngôi nhà mới (nhà xây mới, mua mới hoặc căn hộ chung cư) và rước chân linh Gia Tiên về ngự tại bàn thờ mới.",
    offerings: "Ngũ quả, hoa tươi, mâm cơm mặn/chay, 3 hũ gạo – muối – nước, ấm đun nước sôi khai bếp pha trà, trầu cau, tiền vàng.",
    couplets: "Tân gia nhập trạch sinh vượng khí — Phúc lộc đầy nhà vạn sự an",
    regionNote: "Gia chủ bước vào nhà đầu tiên mang theo bát hương/bài vị, bật sáng đèn và đun nước sôi khai khí.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
      "Con kính lạy Bản gia Thổ Công, Táo Phủ Thần Quân, Ngũ Phương Ngũ Thổ Phúc Đức Chính Thần và các ngài Thần Linh cai quản khu vực này.",
    ],
    body: "Hôm nay chọn được ngày lành tháng tốt, gia đình chúng con làm lễ Nhập Trạch dọn về ngôi nhà mới tại địa chỉ {{address}}, kính xin phép các Ngài cho gia đình được an cư lạc nghiệp và rước chân linh Gia Tiên về ngự tại bàn thờ mới.",
    wishes:
      "Cúi xin các Ngài chứng giám lòng thành, phù hộ độ trì cho toàn gia từ nay về sau trên thuận dưới hòa, thân tâm an lạc, tài lộc vượng tiến, vạn sự cát tường.",
  },
  {
    id: "k88-42",
    title: "Văn khấn Lễ Khai Trương Cửa Hàng & Công Ty",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Kính cáo Thần Linh, Thổ Địa, Thần Tài ngày mở cửa hàng, công ty mới hoặc khai xuân mở hàng đầu năm cầu kinh doanh hồng phát.",
    offerings: "Gà luộc hoặc heo quay, xôi gấc, bộ Tam Sên, hoa đồng tiền/hoa cúc, ngũ quả, 3 chén trà, 3 chén rượu, gạo muối, trầu cau, tiền vàng.",
    couplets: "Khai trương hồng phát tài nguyên quảng — Mãi mại hưng long khách mãn đường",
    regionNote: "Bày bàn lễ hướng ra cửa chính; xong lễ mời người hợp tuổi mở hàng lấy vía may mắn.",
    deities: [
      "Con kính lạy Quan Đương niên {{quanHanhKhien}}, Bản cảnh Thành Hoàng chư vị Đại Vương.",
      "Con kính lạy Ngũ Phương Ngũ Thổ, Long Mạch, Tài Thần, Định Phúc Táo Quân cùng Tiền chủ Hậu chủ khu vực này.",
    ],
    body: "Hôm nay ngày lành giờ tốt, tín chủ con làm lễ Khai Trương cơ sở kinh doanh / cửa hàng tại địa chỉ {{address}}, thành tâm sắm biện hương hoa lễ vật kính dâng trước án.",
    wishes:
      "Cúi xin các Ngài phù hộ độ trì cho chúng con khai trương hồng phát, buôn may bán đắt, khách hàng tấp nập, đối tác tin yêu, bốn mùa bình an, tài lộc dồi dào.",
  },
  {
    id: "k88-43",
    title: "Văn khấn Cúng Xe Mới Mua (Ô Tô, Xe Máy – Thượng Lộ Bình An)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Trình báo Thần Linh bản xứ và Lộ Thần khi mới mua xe ô tô, xe máy để cầu mỗi chuyến đi đều an toàn, tay lái vững vàng.",
    offerings: "Đĩa ngũ quả, lọ hoa cúc vàng, đĩa xôi gà (hoặc đồ chay), gạo muối, 3 chén nước, 3 chén rượu, trầu cau, tiền vàng đặt trước đầu xe.",
    couplets: "Thượng lộ bình an thiên lý thuận — Xuất hành cát khánh vạn sự thông",
    regionNote: "Quay đầu xe ra hướng tốt hợp tuổi chủ xe; xong lễ rắc nhẹ gạo muối quanh bánh xe.",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Quan Đương Niên, Bản cảnh Thành Hoàng, Thổ Địa và chư vị Lộ Thần cai quản mọi nẻo đường.",
    ],
    body: "Hôm nay ngày lành tháng tốt, tín chủ con mới sắm phương tiện giao thông để phục vụ đi lại và làm ăn, thành tâm bày lễ trước đầu xe kính trình chư vị Tôn thần.",
    wishes:
      "Cúi xin các Ngài phù hộ độ trì cho xe chạy bền bỉ, mỗi lần lăn bánh đều thượng lộ bình an, đi đến nơi về đến chốn, tránh mọi va chạm rủi ro, gặp nhiều may mắn.",
  },
  {
    id: "k88-44",
    title: "Văn khấn Lễ Mừng Thọ Ông Bà Cha Mẹ (Thất Tuần, Bát Tuần)",
    categorySlug: "le-tuc-vong-doi",
    categoryName: "Văn khấn nghi lễ vòng đời",
    meaning:
      "Nghi lễ báo cáo Tổ Tiên nhân dịp đại thọ 70, 80, 90 tuổi của ông bà cha mẹ, tôn vinh đạo hiếu và phúc đức của gia đình.",
    offerings: "Hoa tươi, ngũ quả, bánh thọ / xôi gấc, mâm cơm sum vầy, trà rượu dâng bàn thờ Gia Tiên.",
    couplets: "Phúc như Đông Hải trường lưu thủy — Thọ tỷ Nam Sơn bất lão tùng",
    regionNote: "Khi con cháu mừng thọ chúc phúc ông bà còn tại thế thì lễ 2 lạy (theo Thọ Mai Gia Lễ).",
    deities: [
      "Con kính lạy Hoàng Thiên Hậu Thổ, Bản gia Thổ Công và Tổ tiên nội ngoại chư vị Hương linh.",
    ],
    body: "Hôm nay con cháu nội ngoại tề tựu đông đủ tại {{address}} tổ chức Lễ Mừng Thọ cho ông bà / cha mẹ. Chúng con thành tâm dâng hương hoa lễ vật kính cáo Tiên Tổ.",
    wishes:
      "Cúi xin Tổ Tiên chứng giám, phù hộ cho ông bà cha mẹ sống vui khỏe trường thọ bên con cháu, thân tâm an lạc, gia phong hiếu nghĩa lưu truyền muôn đời.",
  },

  // =========================================================================
  // CHỦ ĐỀ 6: VĂN KHẤN DÂNG SAO GIẢI HẠN CỬU DIỆU (10 bài – ĐỦ 9 SAO!)
  // =========================================================================
  {
    id: "k88-45",
    title: "Tổng quan 9 Sao Cửu Diệu & Văn khấn Dâng Sao Giải Hạn Đầu Năm",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Hệ thống Cửu Diệu gồm 9 ngôi sao luân phiên chiếu mệnh mỗi 9 năm: 3 Cát tinh (Thái Dương, Thái Âm, Mộc Đức), 3 Trung bình (Thổ Tú, Thủy Diệu, Vân Hán) và 3 Hung tinh (La Hầu, Kế Đô, Thái Bạch). Cúng đầu năm (tháng Giêng) hoặc hàng tháng giúp tâm an, hóa giải vận hạn.",
    offerings: "Hương hoa, ngũ quả, trầu cau, phẩm oản, nước sạch, nến theo số ngọn của sao chiếu mệnh và bài vị đúng màu hành của sao.",
    couplets: "Tâm thành cảm cách tiêu tai chướng — Đức hậu hành nhân nạp cát tường",
    regionNote: "Cúng tại chùa hoặc lập bàn lễ ngoài trời tại nhà đúng hướng và khung giờ của từng sao.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế, Tả Nam Tào, Hữu Bắc Đẩu.",
      "Con kính lạy Bản Mệnh Nguyên Thần Chân Quân cùng Chư Vị Tinh Quân chiếu mệnh năm {{yearCanChi}}.",
    ],
    body: "Hôm nay ngày lành tháng tốt đầu xuân năm {{yearCanChi}}, tín chủ con thành tâm sắm sửa hương hoa lễ vật, thiết lập linh án làm lễ nghênh cát tinh, giải trừ vận hạn năm mới.",
    wishes:
      "Cúi xin chư vị Tinh Quân chứng giám lòng thành, hóa hung thành cát, tai qua nạn khỏi, tật bệnh tiêu tan, sức khỏe dồi dào, công danh tài lộc hanh thông, gia đạo bình an.",
  },
  {
    id: "k88-46",
    title: "Văn khấn giải hạn / nghênh sao Thái Dương (Ngày 27 ÂL – 12 nến, giấy vàng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Thái Dương thuộc hành Hỏa, là đệ nhất phúc tinh chủ về vinh hoa phú quý, cực tốt cho nam giới; nữ giới gặp sao này nên chú ý giữ sức khỏe vào tháng 6 và tháng 10 ÂL. Cúng lúc 21h–23h ngày 27 ÂL, quay về hướng Chính Đông, thắp 12 ngọn nến, bài vị giấy vàng ghi «Nhật Cung Thái Dương Thiên Tử Tinh Quân Vị Tiền».",
    offerings: "12 ngọn nến, bài vị giấy vàng, hương hoa, ngũ quả, 36 đồng tiền vàng, trầu cau, nước sạch (ưu tiên lót giấy vàng).",
    couplets: "Nhật chiếu trung thiên quang vạn vật — Phúc lai gia trạch khánh thiên xuân",
    regionNote: "Cúng ngoài trời quay mặt hướng Chính Đông lúc 21h–23h ngày 27 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Trung Thiên tinh chúa Bắc cực Tử Vi Tràng Sinh Đại Đế, Tả Nam Tào, Hữu Bắc Đẩu.",
      "Con kính lạy Đức Nhật Cung Thái Dương Thiên Tử Tinh Quân và Đức Thượng Thanh Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay là ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ hương hoa trà quả, thắp 12 ngọn nến, quay về hướng Chính Đông làm lễ nghênh sao / giải hạn sao Thái Dương chiếu mệnh.",
    wishes:
      "Cúi mong chư vị chấp kỳ lễ bạc, ban phúc tăng duyên, giải trừ vận hạn, cho chúng con thân mệnh bình an, công danh thăng tiến, tài lộc hưng vượng, gia đạo thuận hòa.",
  },
  {
    id: "k88-47",
    title: "Văn khấn nghênh sao Thái Âm (Ngày 26 ÂL – 7 nến, giấy vàng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Thái Âm thuộc hành Thủy, là cát tinh cực đẹp cho nữ giới, chủ về điền sản, danh lợi và hỷ sự (vượng nhất tháng 9 ÂL, lưu ý sức khỏe tháng 11 ÂL). Cúng lúc 19h–21h ngày 26 ÂL, quay về hướng Chính Tây, thắp 7 ngọn nến, bài vị giấy vàng ghi «Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân Vị Tiền».",
    offerings: "7 ngọn nến, bài vị giấy vàng, hoa tươi, ngũ quả, trầu cau, trà sen, tiền vàng.",
    couplets: "Nguyệt hoa chiếu rạng đường tài lộc — Gia đạo an vui hưởng thái hòa",
    regionNote: "Hành lễ quay về hướng Chính Tây lúc 19h–21h ngày 26 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ hương hoa, thắp 7 ngọn nến quay về hướng Chính Tây kính lễ nghênh đón sao Thái Âm chiếu mệnh.",
    wishes:
      "Cúi xin Tinh Quân chứng giám lòng thành, phù hộ cho công việc hanh thông, điền sản vượng phát, gia đạo êm ấm, sức khỏe dồi dào, vạn sự như ý.",
  },
  {
    id: "k88-48",
    title: "Văn khấn giải hạn sao La Hầu (Mùng 8 ÂL – 9 nến, giấy vàng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao La Hầu thuộc hành Kim, là hung tinh chủ về khẩu thiệt, thị phi, bệnh mắt/tai (kỵ nhất tháng Giêng và tháng 7 ÂL). Cúng lúc 21h–23h ngày mùng 8 ÂL, quay về hướng Chính Bắc, thắp 9 ngọn nến, bài vị giấy vàng ghi «Thiên Cung Thần Thủ La Hầu Tinh Quân Vị Tiền».",
    offerings: "9 ngọn nến, bài vị giấy vàng, hương hoa, ngũ quả, trầu cau, 3 chén nước, phẩm oản, tiền vàng.",
    couplets: "Tâm thành cảm cách thiên tâm ứng — Đức hậu tiêu trừ ách vận tan",
    regionNote: "Năm gặp sao La Hầu nên giữ lời ăn tiếng nói hòa nhã, tích cực làm việc thiện phóng sinh.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Thiên Cung Thần Thủ La Hầu Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 9 ngọn nến quay về hướng Chính Bắc làm lễ dâng sao giải hạn sao La Hầu chiếu mệnh.",
    wishes:
      "Cúi xin chư vị chứng giám lòng thành, hóa giải mọi tai ách thị phi khẩu thiệt, phù hộ cho bản mệnh bình an, thân tâm khang thái, gia đạo an lành.",
  },
  {
    id: "k88-49",
    title: "Văn khấn giải hạn sao Kế Đô (Ngày 18 ÂL – 20 nến, giấy vàng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Kế Đô thuộc hành Thổ, chủ về lo âu tinh thần, hao tài nhẹ (nhất là nữ giới vào tháng 3 và tháng 9 ÂL; riêng nữ giới đang mang thai gặp Kế Đô lại là điềm cát). Cúng lúc 21h–23h ngày 18 ÂL, quay về hướng Chính Tây, thắp 20 ngọn nến, bài vị giấy vàng ghi «Thiên Vĩ Cung Phân Kế Đô Tinh Quân Vị Tiền».",
    offerings: "20 ngọn nến, bài vị giấy vàng, hương hoa, ngũ quả, trầu cau, bánh kẹo, 3 chén nước sạch.",
    couplets: "Thành tâm lễ bái tiêu tai chướng — Tích đức hành nhân nạp phúc lành",
    regionNote: "Hành lễ quay mặt hướng Chính Tây lúc 21h–23h ngày 18 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Địa Cung Thần Vĩ Kế Đô Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 20 ngọn nến hướng về Chính Tây kính lễ giải hạn sao Kế Đô chiếu mệnh.",
    wishes:
      "Cúi xin chư vị Tôn thần xá giải mọi ách nạn buồn phiền, phù hộ độ trì cho gia đình bình an, sức khỏe dồi dào, tâm trí sáng suốt, vạn sự hanh thông.",
  },
  {
    id: "k88-50",
    title: "Văn khấn giải hạn sao Thái Bạch (Ngày 15 ÂL – 8 nến, giấy trắng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Thái Bạch thuộc hành Kim («Thái Bạch quét sạch cửa nhà»), cần thận trọng trong đầu tư tài chính lớn, kỵ nhất tháng 2, 5, 8 ÂL. Cúng lúc 19h–21h ngày Rằm (15 ÂL), quay về hướng Chính Tây, thắp 8 ngọn nến, bài vị giấy trắng ghi «Tây Phương Canh Tân Kim Đức Thái Bạch Tinh Quân Vị Tiền».",
    offerings: "8 ngọn nến, bài vị giấy trắng, hoa màu trắng/vàng, ngũ quả, trầu cau, nước lọc.",
    couplets: "Kim quang hóa cát bảo bình an — Phúc đức lưu truyền hưng gia đạo",
    regionNote: "Năm gặp Thái Bạch nên giữ chặt quản trị tài chính, tránh cho vay mạo hiểm.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Tây Phương Canh Tân Kim Đức Thái Bạch Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 8 ngọn nến hướng về Chính Tây kính lễ giải hạn sao Thái Bạch chiếu mệnh.",
    wishes:
      "Cúi xin chư vị chứng giám lòng thành, hóa giải hao tài tổn khí, phù hộ độ trì cho chúng con sức khỏe vững vàng, tài lộc bảo toàn, gia đạo an khang.",
  },
  {
    id: "k88-51",
    title: "Văn khấn nghênh sao Mộc Đức (Ngày 25 ÂL – 20 nến, giấy xanh)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Mộc Đức thuộc hành Mộc, là cát tinh chủ về hôn sự, công danh thăng tiến và gặp quý nhân (đẹp nhất tháng 10 và tháng Chạp ÂL). Cúng lúc 19h–21h ngày 25 ÂL, quay về hướng Chính Đông, thắp 20 ngọn nến, bài vị giấy xanh lá ghi «Đông Phương Giáp Ất Mộc Đức Tinh Quân Vị Tiền».",
    offerings: "20 ngọn nến, bài vị giấy xanh lá, hoa tươi, ngũ quả, trầu cau, trà thơm.",
    couplets: "Mộc Đức lâm môn sinh hỷ khí — Quý nhân phù trợ vạn sự thành",
    regionNote: "Hành lễ quay về hướng Chính Đông lúc 19h–21h ngày 25 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Đông Phương Giáp Ất Mộc Đức Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 20 ngọn nến quay về hướng Chính Đông nghênh đón cát tinh Mộc Đức chiếu mệnh.",
    wishes:
      "Cúi xin Tinh Quân gia hộ cho công danh sự nghiệp thăng tiến, gia đạo thêm nhiều tin vui hỷ sự, sức khỏe dồi dào, vạn sự hanh thông.",
  },
  {
    id: "k88-52",
    title: "Văn khấn giải hạn sao Thủy Diệu (Ngày 21 ÂL – 7 nến, giấy đen/xanh đen)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Thủy Diệu thuộc hành Thủy, là phúc lộc tinh giúp tài lộc hanh thông nhưng cần đề phòng sông nước và lời ăn tiếng nói vào tháng 4, tháng 8 ÂL. Cúng lúc 19h–21h ngày 21 ÂL, quay về hướng Chính Bắc, thắp 7 ngọn nến, bài vị giấy đen/xanh sẫm ghi «Bắc Phương Nhâm Quý Thủy Đức Tinh Quân Vị Tiền».",
    offerings: "7 ngọn nến, bài vị giấy đen hoặc xanh đậm, hoa tươi, ngũ quả, trầu cau, nước lọc.",
    couplets: "Thủy Đức sinh tài lưu phúc lộc — Bình an vượt sóng đắc hanh thông",
    regionNote: "Hành lễ quay mặt hướng Chính Bắc lúc 19h–21h ngày 21 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Bắc Phương Nhâm Quý Thủy Đức Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 7 ngọn nến hướng về Chính Bắc kính lễ sao Thủy Diệu chiếu mệnh.",
    wishes:
      "Cúi xin Tinh Quân phù hộ cho tài lộc hanh thông, đi lại sông nước bình an, tránh xa khẩu thiệt thị phi, gia đạo yên vui.",
  },
  {
    id: "k88-53",
    title: "Văn khấn giải hạn sao Vân Hán (Ngày 29 ÂL – 15 nến, giấy đỏ)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Vân Hán (Văn Hớn) thuộc hành Hỏa, là trung tinh chủ về sự bình ổn nhưng dễ nóng nảy tranh chấp vào tháng 2 và tháng 8 ÂL. Cúng lúc 21h–23h ngày 29 ÂL, quay về hướng Chính Nam, thắp 15 ngọn nến, bài vị giấy đỏ ghi «Nam Phương Bính Đinh Hỏa Đức Tinh Quân Vị Tiền».",
    offerings: "15 ngọn nến, bài vị giấy đỏ, hoa đỏ/vàng, ngũ quả, trầu cau, 3 chén nước.",
    couplets: "Hỏa Đức quang minh hòa tính khí — Gia đường an ổn hưởng bình an",
    regionNote: "Hành lễ quay về hướng Chính Nam lúc 21h–23h ngày 29 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Nam Phương Bính Đinh Hỏa Đức Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 15 ngọn nến hướng về Chính Nam kính lễ giải hạn sao Vân Hán chiếu mệnh.",
    wishes:
      "Cúi xin Tinh Quân chứng giám lòng thành, giữ cho tâm tính ôn hòa sáng suốt, tránh mọi tranh chấp kiện tụng, sức khỏe bình an, công việc thuận lợi.",
  },
  {
    id: "k88-54",
    title: "Văn khấn giải hạn sao Thổ Tú (Ngày 19 ÂL – 5 nến, giấy vàng)",
    categorySlug: "dang-sao-giai-han",
    categoryName: "Văn khấn dâng sao giải hạn",
    meaning:
      "Sao Thổ Tú thuộc hành Thổ, là trung tinh cần giữ vững ý chí, tránh xuất hành vội vã vào tháng 4 và tháng 8 ÂL. Cúng lúc 19h–21h ngày 19 ÂL, quay về hướng Chính Tây, thắp 5 ngọn nến, bài vị giấy vàng ghi «Trung Ương Mậu Kỷ Thổ Đức Tinh Quân Vị Tiền».",
    offerings: "5 ngọn nến, bài vị giấy vàng, hoa cúc vàng, ngũ quả, trầu cau, nước lọc.",
    couplets: "Thổ Đức an hòa vững căn cơ — Bình an cát khánh độ toàn gia",
    regionNote: "Hành lễ quay mặt hướng Chính Tây lúc 19h–21h ngày 19 Âm lịch.",
    deities: [
      "Nam mô Hiệu Thiên chí tôn Kim Quyết Ngọc Hoàng Thượng Đế.",
      "Con kính lạy Đức Trung Ương Mậu Kỷ Thổ Đức Tinh Quân và Bản Mệnh Nguyên Thần Chân Quân.",
    ],
    body: "Hôm nay ngày {{lunarDate}} năm {{yearCanChi}}, tín chủ con thành tâm sắm lễ, thắp 5 ngọn nến hướng về Chính Tây kính lễ giải hạn sao Thổ Tú chiếu mệnh.",
    wishes:
      "Cúi xin Tinh Quân phù hộ độ trì cho gia đình bình an hòa thuận, xuất hành thuận lợi, tránh tiểu nhân quấy phá, sức khỏe dồi dào, vạn sự tốt lành.",
  },
];

export const KHO_88_PART_1: Kho88Prayer[] = SPECS_PART_1.map(buildKho88Item);
