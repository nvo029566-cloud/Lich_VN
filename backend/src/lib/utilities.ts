/**
 * Extended Vietnamese Cultural, Divination, Horoscope, Tarot, Biorhythm,
 * Baby Naming, Compatibility, Xong Dat, Xin Xam, and Tho Mai Gia Le Engines.
 */
import { CHI, getCanChiYear, jdFromDate, jdToDate } from "./lunar";
import { checkTamTai, getBatTrach } from "./fengshui";

const ELEMENT_SINH: Record<string, string> = {
  Kim: "Thủy",
  Thủy: "Mộc",
  Mộc: "Hỏa",
  Hỏa: "Thổ",
  Thổ: "Kim",
};

const ELEMENT_KHAC: Record<string, string> = {
  Kim: "Mộc",
  Mộc: "Thổ",
  Thổ: "Thủy",
  Thủy: "Hỏa",
  Hỏa: "Kim",
};

function elementRelation(e1: string, e2: string): { score: number; label: string } {
  if (e1 === e2) return { score: 8, label: `Tương Hòa (${e1} – ${e2})` };
  if (ELEMENT_SINH[e1] === e2 || ELEMENT_SINH[e2] === e1) {
    return { score: 10, label: `Tương Sinh (${e1} – ${e2})` };
  }
  if (ELEMENT_KHAC[e1] === e2 || ELEMENT_KHAC[e2] === e1) {
    return { score: 3, label: `Tương Khắc (${e1} – ${e2})` };
  }
  return { score: 6, label: `Bình Hòa (${e1} – ${e2})` };
}

// 1. XÔNG ĐẤT & MỞ HÀNG
export function getXongDatList(hostBirthYear: number, targetYear = 2027) {
  const host = getCanChiYear(hostBirthYear);
  const yearCC = getCanChiYear(targetYear);
  const candidates = [];

  for (let y = targetYear - 62; y <= targetYear - 18; y++) {
    const c = getCanChiYear(y);
    const tt = checkTamTai(y, targetYear);
    if (tt.isTamTai) continue;

    let score = 50;
    const reasons: string[] = [];

    // Tam hop / Luc hop with host
    const diffHost = (c.chi - host.chi + 12) % 12;
    if ([4, 8].includes(diffHost)) {
      score += 20;
      reasons.push(`Tam Hợp với gia chủ tuổi ${CHI[host.chi]}`);
    } else if ((c.chi + host.chi) % 12 === 1) {
      score += 18;
      reasons.push(`Lục Hợp với gia chủ`);
    } else if (diffHost === 6) {
      score -= 30;
    }

    // Tam hop / Luc hop with target year
    const diffYear = (c.chi - yearCC.chi + 12) % 12;
    if ([4, 8].includes(diffYear)) {
      score += 15;
      reasons.push(`Tam Hợp với năm ${yearCC.name}`);
    } else if ((c.chi + yearCC.chi) % 12 === 1) {
      score += 12;
      reasons.push(`Lục Hợp năm ${yearCC.name}`);
    } else if (diffYear === 6) {
      score -= 25;
    }

    // Element with host
    const elRel = elementRelation(c.napAm.element, host.napAm.element);
    if (elRel.score >= 8) {
      score += elRel.score;
      reasons.push(`Ngũ hành ${elRel.label}`);
    } else if (elRel.score <= 3) {
      score -= 15;
    }

    if (score >= 72) {
      candidates.push({
        birthYear: y,
        canChi: c.name,
        age: targetYear - y + 1,
        napAm: `${c.napAm.name} (${c.napAm.element})`,
        score: Math.min(98, score),
        rating: score >= 88 ? "ĐẠI CÁT" : "TỐT",
        reasons: reasons.length ? reasons : ["Bình hòa, không phạm Tam Tai & Lục Xung"],
      });
    }
  }

  return {
    host: { birthYear: hostBirthYear, canChi: host.name, napAm: host.napAm },
    targetYear,
    yearCanChi: yearCC.name,
    topCandidates: candidates.sort((a, b) => b.score - a.score).slice(0, 12),
  };
}

// 2. XIN XĂM ĐẦU XUÂN (20 authentic traditional sticks)
const FORTUNE_STICKS = [
  { num: 1, grade: "THƯỢNG THƯỢNG", title: "Khai Thiên Tích Địa", poem: "Khởi đầu vạn sự rạng bình minh,\nQuý nhân phù trợ phúc an ninh.\nCầu tài đắc lộc công danh tiến,\nGia đạo hưng long vạn sự thành.", meaning: "Quẻ đại cát bậc nhất, báo hiệu khởi đầu mới rực rỡ, có quý nhân nâng đỡ trong mọi việc.", career: "Thăng tiến mạnh mẽ, dự án mới thuận buồm xuôi gió.", finance: "Tài lộc dồi dào, đầu tư sinh lời tốt.", love: "Nhân duyên viên mãn, gia đạo ấm êm." },
  { num: 2, grade: "THƯỢNG CÁT", title: "Kình Ngư Biến Hóa", poem: "Cá chép vượt vũ môn hóa rồng,\nGian nan đã hết thỏa chờ mong.\nTừ nay sự nghiệp lên như diều,\nPhúc đức tròn đầy rạng tổ tông.", meaning: "Sau thời gian kiên trì nỗ lực, nay đến lúc thu hoạch thành quả xứng đáng.", career: "Được ghi nhận năng lực, có cơ hội nắm giữ vai trò lớn.", finance: "Nguồn thu ổn định và có thêm khoản thưởng/lộc bất ngờ.", love: "Hòa thuận, đôi bên thấu hiểu và nâng đỡ nhau." },
  { num: 3, grade: "TRUNG BÌNH", title: "Xuân Thảo Phùng Vũ", poem: "Cỏ xuân gặp nắng lại gặp mưa,\nChậm rãi mà đi chớ vội bừa.\nGiữ vững lòng thành tâm thiện niệm,\nThu về quả ngọt chẳng hề thừa.", meaning: "Mọi việc tiến triển đều đặn, không nên nóng vội đốt cháy giai đoạn.", career: "Nên củng cố nền tảng hiện tại trước khi mở rộng.", finance: "Thu chi cân bằng, tránh đầu tư lướt sóng rủi ro.", love: "Cần dành thêm thời gian lắng nghe và chia sẻ." },
  { num: 4, grade: "THƯỢNG CÁT", title: "Ngọc Lan Nở Rộ", poem: "Hương lan tỏa ngát khắp sân đình,\nTin vui đưa tới đẹp duyên tình.\nCông danh sự nghiệp đều hanh thông,\nBốn mùa an lạc đón phúc tinh.", meaning: "Tin vui sắp đến từ phương xa hoặc từ người thân quen, cát khí vượng.", career: "Thuận lợi hợp tác, ký kết và mở rộng quan hệ.", finance: "Kinh doanh có lộc, khách hàng tin tưởng tìm đến.", love: "Người độc thân dễ gặp duyên lành, gia đình có hỷ tín." },
  { num: 5, grade: "TRUNG CÁT", title: "Tùng Bách Trước Gió", poem: "Cây tùng đứng vững giữa trời đông,\nBền chí kiên tâm ắt thành công.\nChớ ngại đường xa nhiều sỏi đá,\nQua cơn mưa nắng thấy cầu vồng.", meaning: "Vững vàng ý chí thì khó khăn nào cũng hóa giải được.", career: "Có thử thách nhỏ đầu giai đoạn nhưng càng về sau càng sáng.", finance: "Tích tiểu thành đại, giữ chữ tín sẽ có lộc bền.", love: "Bền chặt nhờ sự chung thủy và nhẫn nại." },
  { num: 6, grade: "THƯỢNG THƯỢNG", title: "Phượng Hoàng Lai Nghi", poem: "Phượng hoàng cất cánh lượn trời mây,\nPhúc lộc song toàn tụ chốn này.\nQuý nhân dẫn lối đường tươi sáng,\nSở cầu tất ứng đẹp từng ngày.", meaning: "Cát tinh hội tụ, làm việc thiện lành càng nhân đôi phước báu.", career: "Rất tốt cho khai trương, nhậm chức, chuyển bước ngoặt lớn.", finance: "Tiền bạc lưu thông mạnh, dễ gặp cơ hội vàng.", love: "Hạnh phúc trọn vẹn, sum vầy viên mãn." },
  { num: 7, grade: "HẠ TRUNG", title: "Vân Khai Kiến Nguyệt", poem: "Mây mù tạm phủ ánh trăng thanh,\nLùi một bước nhỏ giữ an lành.\nChớ vội tranh đua lời thị phi,\nĐợi khi gió lặng trăng lại xanh.", meaning: "Thời điểm cần tĩnh tâm quan sát, tránh tranh cãi và quyết định hấp tấp.", career: "Kiểm tra kỹ giấy tờ, tránh tin lời hứa suông.", finance: "Ưu tiên giữ tiền mặt, hạn chế cho vay mượn lớn.", love: "Giữ hòa khí, tránh hiểu lầm từ lời nói nóng nảy." },
  { num: 8, grade: "THƯỢNG CÁT", title: "Kim Đỉnh Sinh Hương", poem: "Hương trầm nghi ngút rạng gia môn,\nTổ đức lưu truyền phúc cháu con.\nTài lộc tự nhiên tìm tới cửa,\nBình an khỏe mạnh trọn vuông tròn.", meaning: "Nhờ phúc đức gia tiên và tâm thiện, mọi việc đều hóa dữ thành lành.", career: "Có người lớn tuổi hoặc cấp trên nâng đỡ.", finance: "Tài chính vững vàng, thuận lợi mua sắm tài sản lớn.", love: "Gia đình hòa mục, con cháu hiếu thảo." },
  { num: 9, grade: "TRUNG CÁT", title: "Thuận Phong Tống Chu", poem: "Thuyền xuôi gió mát lướt dòng xanh,\nLàm việc chánh tâm ắt chóng thành.\nBạn hữu bốn phương cùng trợ lực,\nĐầu năm gieo hạt cuối năm lành.", meaning: "Thuận lợi xuất hành, giao dịch xa và kết giao bạn tốt.", career: "Nên chủ động đề xuất ý tưởng mới.", finance: "Có lộc từ nghề tay trái hoặc đối tác giới thiệu.", love: "Tươi mới, nhiều kỷ niệm đẹp cùng nhau." },
  { num: 10, grade: "THƯỢNG CÁT", title: "Nhật Xuất Đông Phương", poem: "Mặt trời ló rạng phía trời Đông,\nXua tan sương lạnh ấm cõi lòng.\nDanh lợi song thu đường rộng mở,\nVạn sự cát tường thỏa ước mong.", meaning: "Vận khí đang lên rất mạnh, thích hợp bắt tay vào việc ấp ủ bấy lâu.", career: "Khởi sắc rõ rệt, dễ đạt thành tích nổi bật.", finance: "Lợi nhuận tăng trưởng đều, dòng tiền thông suốt.", love: "Rạng rỡ, tin tưởng và đồng hành lâu dài." },
];

export function drawFortuneStick(seed?: number) {
  const idx = seed !== undefined
    ? Math.abs(seed) % FORTUNE_STICKS.length
    : Math.floor(Math.random() * FORTUNE_STICKS.length);
  return FORTUNE_STICKS[idx];
}

// 3. HỢP TUỔI VỢ CHỒNG & SINH CON
export function evaluateCoupleAndChild(husbandYear: number, wifeYear: number, startYear = 2026) {
  const h = getCanChiYear(husbandYear);
  const w = getCanChiYear(wifeYear);
  const hBT = getBatTrach(husbandYear, "MALE");
  const wBT = getBatTrach(wifeYear, "FEMALE");

  const elRel = elementRelation(h.napAm.element, w.napAm.element);
  const chiDiff = (h.chi - w.chi + 12) % 12;
  let chiScore = 7;
  let chiLabel = "Bình Hòa";
  if ([4, 8].includes(chiDiff)) { chiScore = 10; chiLabel = "Tam Hợp (Rất Tốt)"; }
  else if ((h.chi + w.chi) % 12 === 1) { chiScore = 10; chiLabel = "Lục Hợp (Đại Cát)"; }
  else if (chiDiff === 6) { chiScore = 4; chiLabel = "Lục Xung (Cần nhường nhịn)"; }
  else if (chiDiff === 3 || chiDiff === 9) { chiScore = 5; chiLabel = "Tứ Hành Xung nhẹ"; }

  const batTrachMatch = hBT.group === wBT.group;
  const btScore = batTrachMatch ? 9 : 6;
  const totalScore = Math.round(((elRel.score + chiScore + btScore) / 30) * 100);

  // Recommend best baby birth years over next 6 years
  const babyYears = [];
  for (let y = startYear; y < startYear + 6; y++) {
    const child = getCanChiYear(y);
    const relH = elementRelation(child.napAm.element, h.napAm.element);
    const relW = elementRelation(child.napAm.element, w.napAm.element);
    const s = Math.round(((relH.score + relW.score) / 20) * 100);
    babyYears.push({
      year: y,
      canChi: child.name,
      napAm: `${child.napAm.name} (${child.napAm.element})`,
      score: s,
      verdict: s >= 80 ? "Rất Đẹp (Đại Cát)" : s >= 65 ? "Tốt (Thuận Hòa)" : "Bình Thường",
      detail: `Với bố: ${relH.label} • Với mẹ: ${relW.label}`,
    });
  }

  return {
    husband: { year: husbandYear, canChi: h.name, napAm: h.napAm, cungPhi: `${hBT.cungPhi} (${hBT.group})` },
    wife: { year: wifeYear, canChi: w.name, napAm: w.napAm, cungPhi: `${wBT.cungPhi} (${wBT.group})` },
    totalScore,
    verdict: totalScore >= 80 ? "DUYÊN LÀNH ĐẠI CÁT" : totalScore >= 65 ? "HÒA HỢP TỐT ĐẸP" : "CẦN THẤU HIỂU & HÓA GIẢI",
    criteria: [
      { name: "Ngũ Hành Nạp Âm", result: elRel.label, score: `${elRel.score}/10` },
      { name: "Địa Chi Tuổi", result: chiLabel, score: `${chiScore}/10` },
      { name: "Cung Phi Bát Trạch", result: batTrachMatch ? `Cùng nhóm ${hBT.group}` : `${hBT.group} & ${wBT.group}`, score: `${btScore}/10` },
    ],
    babyYears: babyYears.sort((a, b) => b.score - a.score),
  };
}

// 4. ĐẶT TÊN ĐẸP CHO BÉ
const BABY_NAMES: Array<{ name: string; gender: "MALE" | "FEMALE"; element: string; meaning: string; category: string }> = [
  { name: "Minh Khang", gender: "MALE", element: "Mộc", meaning: "Sáng suốt, khỏe mạnh, cuộc sống bình an sung túc", category: "Bình an" },
  { name: "Gia Huy", gender: "MALE", element: "Hỏa", meaning: "Làm rạng danh gia đình, dòng tộc", category: "Tài lộc" },
  { name: "Đức Anh", gender: "MALE", element: "Thổ", meaning: "Người tài đức vẹn toàn, thông minh lỗi lạc", category: "Trí tuệ" },
  { name: "Bảo Nam", gender: "MALE", element: "Kim", meaning: "Bảo vật quý giá, chí khí nam nhi vững vàng", category: "Tài lộc" },
  { name: "Hải Đăng", gender: "MALE", element: "Thủy", meaning: "Ngọn đèn sáng soi đường, bản lĩnh kiên định", category: "Trí tuệ" },
  { name: "Tuấn Kiệt", gender: "MALE", element: "Mộc", meaning: "Khôi ngô tuấn tú, tài năng kiệt xuất", category: "Trí tuệ" },
  { name: "An Nhiên", gender: "FEMALE", element: "Thổ", meaning: "Cuộc đời thong dong, bình an, không âu lo", category: "Bình an" },
  { name: "Ngọc Diệp", gender: "FEMALE", element: "Mộc", meaning: "Lá ngọc cành vàng, dịu dàng thanh cao", category: "Thanh nhã" },
  { name: "Minh Châu", gender: "FEMALE", element: "Kim", meaning: "Viên ngọc sáng quý giá, thông minh rạng rỡ", category: "Trí tuệ" },
  { name: "Thảo Vy", gender: "FEMALE", element: "Mộc", meaning: "Nhẹ nhàng, hiếu thảo và tinh tế", category: "Thanh nhã" },
  { name: "Khánh Linh", gender: "FEMALE", element: "Hỏa", meaning: "Chiếc chuông nhỏ mang niềm vui và cát lành", category: "Bình an" },
  { name: "Thanh Hà", gender: "FEMALE", element: "Thủy", meaning: "Dòng sông trong xanh, tâm hồn thuần khiết êm đềm", category: "Thanh nhã" },
  { name: "Nhật Minh", gender: "MALE", element: "Hỏa", meaning: "Ánh mặt trời rực rỡ, trí tuệ minh mẫn", category: "Trí tuệ" },
  { name: "Phúc Lâm", gender: "MALE", element: "Mộc", meaning: "Phúc đức lớn lao hội tụ nơi gia đình", category: "Bình an" },
  { name: "Tuệ Nhi", gender: "FEMALE", element: "Thủy", meaning: "Cô bé thông minh, sâu sắc và lanh lợi", category: "Trí tuệ" },
  { name: "Cát Tường", gender: "FEMALE", element: "Thổ", meaning: "May mắn, tốt lành trọn đời", category: "Tài lộc" },
];

export function suggestBabyNames(birthYear: number, gender: "MALE" | "FEMALE", lastName = "Nguyễn") {
  const child = getCanChiYear(birthYear);
  const el = child.napAm.element;
  // Prefer names with element = child's element or element that generates child's element
  const generatorEl = Object.entries(ELEMENT_SINH).find(([, target]) => target === el)?.[0] || el;
  const filtered = BABY_NAMES.filter((n) => n.gender === gender).map((n) => ({
    ...n,
    fullName: `${lastName.trim() || "Nguyễn"} ${n.name}`,
    matchLevel:
      n.element === generatorEl
        ? "Tương Sinh (Đại Cát)"
        : n.element === el
        ? "Tương Hòa (Rất Tốt)"
        : "Hài Hòa",
    matchScore: n.element === generatorEl ? 96 : n.element === el ? 90 : 80,
  }));

  return {
    birthYear,
    canChi: child.name,
    napAm: child.napAm,
    recommendedElements: [generatorEl, el],
    suggestions: filtered.sort((a, b) => b.matchScore - a.matchScore),
  };
}

// 5. XƯNG HÔ HỌ HÀNG 3 MIỀN
export function getKinshipLookup() {
  return [
    { relation: "Anh trai của Bố", side: "Bên Nội", bac: "Bác trai", trung: "Bác trai", nam: "Bác trai" },
    { relation: "Em trai của Bố", side: "Bên Nội", bac: "Chú", trung: "Chú", nam: "Chú" },
    { relation: "Vợ của Em trai Bố", side: "Bên Nội", bac: "Thím", trung: "Thím", nam: "Thím" },
    { relation: "Chị / Em gái của Bố", side: "Bên Nội", bac: "Bác gái / Cô", trung: "O", nam: "Cô" },
    { relation: "Chồng của Em gái Bố", side: "Bên Nội", bac: "Chú (Dượng)", trung: "Dượng", nam: "Dượng" },
    { relation: "Anh / Em trai của Mẹ", side: "Bên Ngoại", bac: "Bác trai / Cậu", trung: "Cậu", nam: "Cậu" },
    { relation: "Vợ của Em trai Mẹ", side: "Bên Ngoại", bac: "Mợ", trung: "Mợ", nam: "Mợ" },
    { relation: "Chị / Em gái của Mẹ", side: "Bên Ngoại", bac: "Bác gái / Dì", trung: "Dì", nam: "Dì" },
    { relation: "Chồng của Em gái Mẹ", side: "Bên Ngoại", bac: "Chú / Dượng", trung: "Dượng", nam: "Dượng" },
    { relation: "Bố Mẹ của Ông Nội", side: "Bên Nội", bac: "Cụ Ông / Cụ Bà", trung: "Ông Cố / Bà Cố", nam: "Ông Cố / Bà Cố" },
    { relation: "Con của Bác / Chú / Cô / Cậu / Dì", side: "Nội & Ngoại", bac: "Anh / Chị / Em họ", trung: "Anh / Chị / Em con bác/chú/cô/cậu", nam: "Anh / Chị / Em họ" },
  ];
}

// 6. TỬ VI TRỌN ĐỜI
export function getLifetimeHoroscope(birthYear: number, gender: string) {
  const cc = getCanChiYear(birthYear);
  const bt = getBatTrach(birthYear, gender);
  const el = cc.napAm.element;
  const tamHop = [CHI[cc.chi], CHI[(cc.chi + 4) % 12], CHI[(cc.chi + 8) % 12]];

  return {
    birthYear,
    canChi: cc.name,
    gender: gender === "FEMALE" ? "Nữ Mạng" : "Nam Mạng",
    napAm: cc.napAm,
    cungPhi: `${bt.cungPhi} (${bt.group})`,
    overview: `Người sinh năm ${birthYear} (${cc.name}), bản mệnh ${cc.napAm.name} (${el}), cốt cách đĩnh đạc, sống có trách nhiệm với gia đình và dòng tộc. Tiền vận có nhiều trải nghiệm rèn luyện bản lĩnh, trung vận từ năm 32 tuổi trở đi sự nghiệp vững vàng, hậu vận an nhàn hưởng phúc con cháu.`,
    career: `Hợp các ngành nghề liên quan tới hành ${el} và hành tương sinh. Giai đoạn phát triển rực rỡ nhất rơi vào các năm tuổi ${tamHop.join(", ")}.`,
    loveAndFamily: `Gia đạo ấm êm khi biết lắng nghe và cân bằng công việc. Hợp kết hôn hoặc hợp tác làm ăn lâu dài với các tuổi nhóm Tam Hợp: ${tamHop.join(" – ")}.`,
    luckyDirections: bt.goodDirs.map((d) => `${d.dir} (${d.meaning})`),
    peakAges: [28, 34, 41, 49, 56],
  };
}

// 7. TAROT (14 Major Arcana), 12 CUNG HOÀNG ĐẠO & NHỊP SINH HỌC (4 chu kỳ)
const TAROT_DECK = [
  { id: 0, name: "The Fool (Kẻ Khờ)", vnTitle: "Khởi Đầu Tự Do", keywords: "Cơ hội mới, niềm tin, khám phá", love: "Một mối duyên bất ngờ, trong sáng đang đến gần.", career: "Hãy mạnh dạn thử hướng đi mới mẻ bạn đang ấp ủ.", finance: "Chi tiêu linh hoạt nhưng cần giữ khoản dự phòng." },
  { id: 1, name: "The Magician (Nhà Ảo Thuật)", vnTitle: "Ý Chí & Sáng Tạo", keywords: "Chủ động, tài năng, hiện thực hóa", love: "Sức hút tự nhiên mạnh mẽ, dễ tạo ấn tượng tốt.", career: "Bạn đã có đủ công cụ để biến ý tưởng thành kết quả.", finance: "Khả năng tạo thu nhập từ kỹ năng chuyên môn rất tốt." },
  { id: 3, name: "The Empress (Nữ Hoàng)", vnTitle: "Sung Túc & Nuôi Dưỡng", keywords: "Thịnh vượng, sáng tạo, ấm áp", love: "Tình cảm ngọt ngào, gia đình viên mãn.", career: "Dự án phát triển bền vững, được đồng nghiệp yêu mến.", finance: "Tài chính dồi dào, thích hợp chăm lo tổ ấm." },
  { id: 6, name: "The Lovers (Đôi Tình Nhân)", vnTitle: "Hài Hòa & Lựa Chọn", keywords: "Kết nối, đồng điệu, quyết định từ trái tim", love: "Sự gắn kết sâu sắc, tin tưởng lẫn nhau.", career: "Hợp tác ăn ý với đối tác cùng chung chí hướng.", finance: "Cân nhắc kỹ giữa 2 phương án đầu tư trước khi chọn." },
  { id: 7, name: "The Chariot (Cỗ Xe)", vnTitle: "Chiến Thắng & Bứt Phá", keywords: "Quyết tâm, tiến bước, chinh phục", love: "Chủ động tháo gỡ hiểu lầm để tiến xa hơn.", career: "Vượt qua cạnh tranh, đạt mục tiêu đúng tiến độ.", finance: "Tiến triển tốt nhờ kỷ luật tài chính rõ ràng." },
  { id: 10, name: "Wheel of Fortune (Bánh Xe Vận Mệnh)", vnTitle: "Bước Ngoặt Cát Lành", keywords: "May mắn, chu kỳ mới, chuyển biến", love: "Một sự trùng hợp thú vị mở ra chương mới.", career: "Cơ hội bất ngờ xuất hiện, hãy sẵn sàng đón nhận.", finance: "Vận may tài chính đang xoay chuyển theo chiều hướng tích cực." },
  { id: 17, name: "The Star (Ngôi Sao)", vnTitle: "Hy Vọng & Chữa Lành", keywords: "Bình an, cảm hứng, ánh sáng dẫn đường", love: "Tâm hồn đồng điệu, chữa lành những muộn phiền cũ.", career: "Tìm lại nguồn cảm hứng sáng tạo và tầm nhìn dài hạn.", finance: "Ổn định dần, các kế hoạch dài hạn đi đúng quỹ đạo." },
  { id: 19, name: "The Sun (Mặt Trời)", vnTitle: "Rạng Rỡ & Thành Công", keywords: "Niềm vui, minh bạch, thắng lợi", love: "Hạnh phúc trọn vẹn, tin vui cho gia đình.", career: "Thành công rực rỡ, được ghi nhận xứng đáng.", finance: "Tài lộc hanh thông, minh bạch và sung túc." },
  { id: 21, name: "The World (Thế Giới)", vnTitle: "Viên Mãn & Hoàn Thành", keywords: "Trọn vẹn, thành tựu, mở rộng tầm nhìn", love: "Mối quan hệ bước sang giai đoạn chín muồi, gắn bó.", career: "Hoàn thành xuất sắc một cột mốc quan trọng.", finance: "Thu hoạch trọn vẹn thành quả từ nỗ lực trước đó." },
];

export function drawTarot(mode: "single" | "three" = "single") {
  const shuffled = [...TAROT_DECK].sort(() => Math.random() - 0.5);
  if (mode === "three") {
    return {
      mode: "three",
      cards: [
        { position: "Quá Khứ", ...shuffled[0] },
        { position: "Hiện Tại", ...shuffled[1] },
        { position: "Tương Lai", ...shuffled[2] },
      ],
    };
  }
  return {
    mode: "single",
    cards: [{ position: "Thông Điệp Hôm Nay", ...shuffled[0] }],
  };
}

export const WESTERN_ZODIACS = [
  { id: "aries", name: "Bạch Dương", range: "21/03 – 19/04", element: "Lửa", luckyNum: 9, trait: "Nhiệt huyết, tiên phong, dũng cảm", advice: "Nên tận dụng năng lượng dồi dào để khởi động mục tiêu quan trọng." },
  { id: "taurus", name: "Kim Ngưu", range: "20/04 – 20/05", element: "Đất", luckyNum: 6, trait: "Bền bỉ, thực tế, đáng tin cậy", advice: "Kiên trì theo kế hoạch tài chính sẽ đem lại kết quả chắc chắn." },
  { id: "gemini", name: "Song Tử", range: "21/05 – 21/06", element: "Khí", luckyNum: 5, trait: "Linh hoạt, giao tiếp tốt, thông minh", advice: "Tập trung hoàn thành từng việc một thay vì dàn trải." },
  { id: "cancer", name: "Cự Giải", range: "22/06 – 22/07", element: "Nước", luckyNum: 2, trait: "Ấm áp, giàu trực giác, hướng về gia đình", advice: "Tin vào trực giác và dành thời gian chăm sóc tổ ấm." },
  { id: "leo", name: "Sư Tử", range: "23/07 – 22/08", element: "Lửa", luckyNum: 1, trait: "Tự tin, hào phóng, tố chất lãnh đạo", advice: "Lắng nghe góp ý xung quanh sẽ giúp bạn tỏa sáng bền vững." },
  { id: "virgo", name: "Xử Nữ", range: "23/08 – 22/09", element: "Đất", luckyNum: 5, trait: "Tỉ mỉ, ngăn nắp, phân tích sắc bén", advice: "Đừng quá cầu toàn, hãy ghi nhận những bước tiến nhỏ mỗi ngày." },
  { id: "libra", name: "Thiên Bình", range: "23/09 – 23/10", element: "Khí", luckyNum: 6, trait: "Cân bằng, tinh tế, hòa nhã", advice: "Quyết đoán hơn trong các lựa chọn quan trọng hôm nay." },
  { id: "scorpio", name: "Bọ Cạp", range: "24/10 – 22/11", element: "Nước", luckyNum: 8, trait: "Sâu sắc, bản lĩnh, tập trung cao độ", advice: "Mở lòng chia sẻ với người tin cậy để giải tỏa áp lực." },
  { id: "sagittarius", name: "Nhân Mã", range: "23/11 – 21/12", element: "Lửa", luckyNum: 3, trait: "Lạc quan, yêu tự do, ham học hỏi", advice: "Thời điểm tốt cho việc học kỹ năng mới hoặc đi xa." },
  { id: "capricorn", name: "Ma Kết", range: "22/12 – 19/01", element: "Đất", luckyNum: 4, trait: "Kỷ luật, tham vọng, trách nhiệm", advice: "Cân bằng giữa công việc và nghỉ ngơi để giữ sức bền." },
  { id: "aquarius", name: "Bảo Bình", range: "20/01 – 18/02", element: "Khí", luckyNum: 7, trait: "Sáng tạo, độc lập, tư duy đột phá", advice: "Ý tưởng khác biệt của bạn sẽ được đánh giá cao." },
  { id: "pisces", name: "Song Ngư", range: "19/02 – 20/03", element: "Nước", luckyNum: 7, trait: "Nhân hậu, nghệ sĩ, giàu cảm xúc", advice: "Giữ ranh giới rõ ràng và ưu tiên chăm sóc tinh thần." },
];

export function calculateBiorhythm(birthDateStr: string, targetDateStr: string) {
  const [by, bm, bd] = birthDateStr.split("-").map(Number);
  const [ty, tm, td] = targetDateStr.split("-").map(Number);
  const bJd = jdFromDate(bd || 1, bm || 1, by || 1991);
  const tJd = jdFromDate(td || 13, tm || 12, ty || 2026);
  const daysLived = Math.max(0, tJd - bJd);

  const calc = (d: number, period: number) => Math.round(Math.sin((2 * Math.PI * d) / period) * 100);
  const physical = calc(daysLived, 23);
  const emotional = calc(daysLived, 28);
  const intellectual = calc(daysLived, 33);
  const intuitive = calc(daysLived, 38);

  const series = [];
  for (let offset = -5; offset <= 5; offset++) {
    const dt = jdToDate(tJd + offset);
    series.push({
      label: `${dt.day}/${dt.month}`,
      isToday: offset === 0,
      physical: calc(daysLived + offset, 23),
      emotional: calc(daysLived + offset, 28),
      intellectual: calc(daysLived + offset, 33),
      intuitive: calc(daysLived + offset, 38),
    });
  }

  return {
    birthDate: birthDateStr,
    targetDate: targetDateStr,
    daysLived,
    today: { physical, emotional, intellectual, intuitive },
    series,
  };
}

// 8. CÂY CẢNH & VẬT PHẨM PHONG THỦY
export function getFengShuiItems(birthYear: number) {
  const cc = getCanChiYear(birthYear);
  const el = cc.napAm.element;
  const catalog: Record<string, { plants: string[]; items: string[]; avoid: string[]; placement: string }> = {
    Kim: {
      plants: ["Lan Ý (Bạch Môn)", "Bạch Mã Hoàng Tử", "Ngọc Ngân", "Cây Kim Tiền", "Sen Đá Nâu"],
      items: ["Tỳ Hưu đá thạch anh trắng/vàng", "Quả cầu phong thủy thạch anh vàng", "Chuông gió kim loại 6 thanh"],
      avoid: ["Cây lá đỏ rực hoặc chậu màu đỏ đậm (Hỏa khắc Kim)"],
      placement: "Đặt tại hướng Tây, Tây Bắc hoặc Đông Bắc trên bàn làm việc.",
    },
    Mộc: {
      plants: ["Cây Kim Ngân", "Trầu Bà Đế Vương Xanh", "Cau Tiểu Trâm", "Cây Tùng Bồng Lai", "Phát Tài"],
      items: ["Tháp Văn Xương đá xanh", "Tượng Phật Di Lặc gỗ hương", "Thạch anh xanh lục / đen"],
      avoid: ["Đồ trang trí kim loại sắc nhọn quá nhiều ở hướng Đông (Kim khắc Mộc)"],
      placement: "Ưu tiên hướng Đông, Đông Nam hoặc hướng Bắc (Thủy sinh Mộc).",
    },
    Thủy: {
      plants: ["Cây Lưỡi Hổ", "Kim Tiền thủy sinh", "Tùng La Hán", "Lan Chi (Dây Nhện)", "Ngọc Ngân"],
      items: ["Bể cá phong thủy mini", "Quả cầu thạch anh đen / xanh biển", "Thuyền buồm phong thủy"],
      avoid: ["Chậu gốm đất màu vàng đậm đặt tại trung tâm (Thổ khắc Thủy)"],
      placement: "Hướng Bắc, Tây hoặc Tây Bắc giúp kích hoạt tài lộc.",
    },
    Hỏa: {
      plants: ["Cây Hồng Môn", "Phú Quý", "Vạn Lộc", "Trầu Bà Đế Vương Đỏ", "Cẩm Nhung Đỏ"],
      items: ["Đèn đá muối Himalaya", "Thạch anh tím / hồng", "Tượng Mã Đáo Thành Công bằng gỗ"],
      avoid: ["Bể cá lớn ngay cạnh bàn làm việc (Thủy khắc Hỏa)"],
      placement: "Hướng Nam, Đông hoặc Đông Nam (Mộc sinh Hỏa).",
    },
    Thổ: {
      plants: ["Lưỡi Hổ viền vàng", "Lan Hồ Điệp vàng", "Sen Đá Nâu", "Cây Phú Quý", "Trúc Phú Quý"],
      items: ["Bình hút tài lộc gốm sứ Bát Tràng", "Quả cầu thạch anh vàng/hồng", "Tượng Kỳ Lân đá"],
      avoid: ["Trồng quá nhiều cây lá xanh rậm rạp kín cửa (Mộc khắc Thổ)"],
      placement: "Hướng Tây Nam, Đông Bắc hoặc trung tâm phòng khách.",
    },
  };

  return {
    birthYear,
    canChi: cc.name,
    napAm: cc.napAm,
    ...(catalog[el] || catalog.Thổ),
  };
}

// 9. THỌ MAI GIA LỄ — TÍNH CUNG HIẾU SỰ CHUẨN CỔ TRUYỀN & LỊCH TUẦN THẤT
const THO_MAI_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const NHAP_MO_SET = new Set(["Thìn", "Tuất", "Sửu", "Mùi"]);
const THIEN_DI_SET = new Set(["Tý", "Ngọ", "Mão", "Dậu"]);

function classifyThoMaiChi(chi: string): { type: "NHAP_MO" | "THIEN_DI" | "TRUNG_TANG"; label: string } {
  if (NHAP_MO_SET.has(chi)) return { type: "NHAP_MO", label: "Nhập Mộ (Đại Cát)" };
  if (THIEN_DI_SET.has(chi)) return { type: "THIEN_DI", label: "Thiên Di (Bình Hòa)" };
  return { type: "TRUNG_TANG", label: "Trùng Tang (Cần lưu tâm)" };
}

export function calculateThoMai(
  deathDateStr: string,
  deceasedAge: number,
  gender: "MALE" | "FEMALE",
  lunarMonthInput?: number,
  lunarDayInput?: number,
  hourIndexInput?: number
) {
  const [y, m, d] = deathDateStr.split("-").map(Number);
  const jd = jdFromDate(d || 1, m || 1, y || 2026);
  const pad = (n: number) => String(n).padStart(2, "0");
  const fmt = (targetJd: number) => {
    const dt = jdToDate(targetJd);
    return `${pad(dt.day)}/${pad(dt.month)}/${dt.year}`;
  };

  const age = Math.max(1, Math.min(130, Math.floor(deceasedAge || 79)));
  const lMonth = Math.max(1, Math.min(12, Math.floor(lunarMonthInput || 8)));
  const lDay = Math.max(1, Math.min(30, Math.floor(lunarDayInput || 15)));
  const hourIdx = ((Math.floor(hourIndexInput ?? 4) % 12) + 12) % 12; // default Giờ Thìn (4)

  // Phép bấm cung chuẩn «Thọ Mai Gia Lễ»:
  // Nam khởi cung Dần (2) thuận hành (+1); Nữ khởi cung Thân (8) nghịch hành (-1)
  const dir = gender === "MALE" ? 1 : -1;
  const startChi = gender === "MALE" ? 2 : 8;
  const stepChi = (base: number, steps: number) => (((base + dir * steps) % 12) + 12) % 12;

  // 1. Cung Tuổi: Hàng chục khởi tại cung khởi (10 tuổi = 0 bước, 20 = 1 bước...), rồi cộng số tuổi lẻ
  const tens = Math.floor(age / 10);
  const ones = age % 10;
  const ageChiIdx = stepChi(startChi, (tens > 0 ? tens - 1 : 0) + ones);

  // 2. Cung Tháng: Từ cung Tuổi, tháng 1 khởi ở cung liền sau theo chiều
  const monthChiIdx = stepChi(ageChiIdx, lMonth);

  // 3. Cung Ngày: Từ cung Tháng, mùng 1 khởi ở cung liền sau theo chiều
  const dayChiIdx = stepChi(monthChiIdx, lDay);

  // 4. Cung Giờ: Từ cung Ngày, giờ Tý (1) khởi ở cung liền sau theo chiều
  const hourChiIdx = stepChi(dayChiIdx, hourIdx + 1);

  const ageChi = THO_MAI_CHI[ageChiIdx];
  const monthChi = THO_MAI_CHI[monthChiIdx];
  const dayChi = THO_MAI_CHI[dayChiIdx];
  const hourChi = THO_MAI_CHI[hourChiIdx];

  const breakdown = [
    { step: "Tuổi mất (Niên)", value: `${age} tuổi`, chi: ageChi, ...classifyThoMaiChi(ageChi) },
    { step: "Tháng mất (Nguyệt)", value: `Tháng ${lMonth} ÂL`, chi: monthChi, ...classifyThoMaiChi(monthChi) },
    { step: "Ngày mất (Nhật)", value: `Ngày ${lDay} ÂL`, chi: dayChi, ...classifyThoMaiChi(dayChi) },
    { step: "Giờ mất (Thời)", value: `Giờ ${THO_MAI_CHI[hourIdx]}`, chi: hourChi, ...classifyThoMaiChi(hourChi) },
  ];

  const nhapMoCount = breakdown.filter((b) => b.type === "NHAP_MO").length;
  const trungTangCount = breakdown.filter((b) => b.type === "TRUNG_TANG").length;

  let cungStatus: { level: "GOOD" | "NEUTRAL" | "WARN"; title: string; name: string; advice: string };
  if (nhapMoCount > 0) {
    cungStatus = {
      level: "GOOD",
      title: "ĐƯỢC CUNG NHẬP MỘ – AN NGHỈ VIÊN MÃN",
      name: "Nhập Mộ (Đại Cát)",
      advice:
        "Theo sách «Thọ Mai Gia Lễ», có cung Nhập Mộ đóng chủ đạo nghĩa là người quá cố đã yên giấc ngàn thu, mồ yên mả đẹp, tự hóa giải được mọi cung xấu (kể cả nếu có mốc rơi vào Trùng Tang), phù hộ độ trì cho con cháu bình an, gia đạo thuận hòa.",
    };
  } else if (trungTangCount === 0) {
    cungStatus = {
      level: "NEUTRAL",
      title: "RƠI CUNG THIÊN DI – THUẬN LẼ TỰ NHIÊN",
      name: "Thiên Di (Bình Hòa)",
      advice:
        "Bốn mốc Năm – Tháng – Ngày – Giờ đều rơi vào cung Thiên Di (Tý, Ngọ, Mão, Dậu), biểu thị sự ra đi thuận theo số mệnh. Gia đình làm lễ tuần thất chu toàn, tụng kinh cầu siêu, phóng sinh tích đức hồi hướng cho hương linh nhẹ nhàng siêu thoát.",
    };
  } else {
    cungStatus = {
      level: "WARN",
      title: "CÓ MỐC PHẠM TRÙNG TANG – NÊN LƯU TÂM HÓA GIẢI",
      name: "Trùng Tang (Cần hóa giải)",
      advice:
        "Có mốc rơi vào cửa Dần – Thân – Tỵ – Hợi và chưa có cung Nhập Mộ chế hóa. Theo truyền thống tâm linh Việt, gia đình nên bình tĩnh, không hoang mang; mời chư Tăng tụng kinh cầu siêu, gửi linh vị lên chùa nghe kinh Phật, làm lễ cầu an trong các tuần thất và tích cực làm việc thiện hồi hướng công đức.",
    };
  }

  const milestones = [
    { name: "Tuần Thất 1 (7 ngày)", date: fmt(jd + 6), note: "Cúng cơm chay & tụng kinh cầu siêu" },
    { name: "Tuần Thất 2 (14 ngày)", date: fmt(jd + 13), note: "Tưởng niệm tuần nhị thất" },
    { name: "Tuần Thất 3 (21 ngày)", date: fmt(jd + 20), note: "Tưởng niệm tuần tam thất" },
    { name: "Tuần Thất 4 (28 ngày)", date: fmt(jd + 27), note: "Tưởng niệm tuần tứ thất" },
    { name: "Tuần Thất 5 (35 ngày)", date: fmt(jd + 34), note: "Tưởng niệm tuần ngũ thất" },
    { name: "Tuần Thất 6 (42 ngày)", date: fmt(jd + 41), note: "Tưởng niệm tuần lục thất" },
    { name: "Chung Thất (49 ngày)", date: fmt(jd + 48), note: "Lễ thôi cúng cơm hằng ngày, đưa bát hương lên bàn thờ" },
    { name: "Lễ Tốt Khốc (100 ngày)", date: fmt(jd + 99), note: "Lễ thôi khóc, cầu siêu hương linh" },
    { name: "Lễ Tiểu Tường (Giỗ Đầu — 1 năm)", date: fmt(jd + 354), note: "Tròn 1 năm Âm lịch từ ngày mất" },
    { name: "Lễ Đại Tường (Giỗ Hết — 2 năm)", date: fmt(jd + 708), note: "Tròn 2 năm Âm lịch, lễ trừ phục" },
    { name: "Lễ Đàm Tế (27 tháng)", date: fmt(jd + 797), note: "Sau Đại Tường 3 tháng, gia đình trở lại sinh hoạt bình thường" },
  ];

  return {
    deathDate: deathDateStr,
    deceasedAge: age,
    gender: gender === "FEMALE" ? "Nữ" : "Nam",
    lunarMonth: lMonth,
    lunarDay: lDay,
    hourName: THO_MAI_CHI[hourIdx],
    cungStatus,
    breakdown,
    milestones,
  };
}
