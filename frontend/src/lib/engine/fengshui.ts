/**
 * Vietnamese Auspicious Day (Xem Ngày Tốt Xấu), Horoscope (Tử Vi),
 * Feng Shui (Bát Trạch Cung Phi), and 3-Type Lu Ban Ruler (Thước Lỗ Ban) Engine.
 */
import {
  CAN,
  CHI,
  CHI_ANIMAL,
  getCanChiYear,
  getFullDayInfo,
  FullDayCalendarInfo,
} from "./lunar";

export interface EventCategoryDef {
  id: string;
  name: string;
  shortName: string;
  goodTrucs: string[];
  goodSaos: string[];
  offeringsByRegion: Record<string, string[]>;
}

export const EVENT_CATEGORIES: EventCategoryDef[] = [
  {
    id: "dong-tho",
    name: "Làm Nhà & Động Thổ",
    shortName: "Động Thổ",
    goodTrucs: ["Kiến", "Mãn", "Định", "Thành", "Khai"],
    goodSaos: ["Giác", "Phòng", "Vĩ", "Đẩu", "Thất", "Bích", "Tất", "Sâm", "Trương"],
    offeringsByRegion: {
      BAC: ["Bộ tam sên (thịt luộc, tôm, trứng)", "1 con gà trống luộc ngậm hoa hồng", "Đĩa xôi gấc, mâm ngũ quả", "Trầu cau, rượu trắng, trà sen, 3 hũ muối gạo nước", "Tiền vàng, ngũ phương quần áo Thần Linh"],
      TRUNG: ["Gà luộc nguyên con, đĩa xôi đậu xanh", "Bộ tam sên, trầu cau têm cánh phượng", "Bánh tét / bánh ít, hoa cúc vàng", "Rượu gạo, chè, giấy tiền vàng bạc"],
      NAM: ["Heo quay hoặc gà luộc, xôi đậu phộng", "Bộ tam sên, mâm ngũ quả (Mãng cầu, Dừa, Đu đủ, Xoài)", "3 chung rượu, 3 chung trà, gạo muối, bánh hỏi"],
    },
  },
  {
    id: "cat-noc",
    name: "Cất Nóc & Đổ Mái",
    shortName: "Cất Nóc",
    goodTrucs: ["Mãn", "Định", "Thành", "Khai"],
    goodSaos: ["Phòng", "Vĩ", "Đẩu", "Thất", "Bích", "Lâu", "Vị"],
    offeringsByRegion: {
      BAC: ["Gà luộc, xôi trắng, rượu trắng, bia nước ngọt", "Mâm ngũ quả, hoa cúc, trầu cau, vàng mã"],
      TRUNG: ["Gà luộc, xôi, chè đậu ván, trầu cau, hoa quả tươi", "Rượu, trà, gạo muối, giấy tiền"],
      NAM: ["Heo quay hoặc gà ta luộc, bánh hỏi, xôi gấc", "Trái cây ngũ quả, hoa đồng tiền, 3 ly trà rượu"],
    },
  },
  {
    id: "nhap-trach",
    name: "Nhập Trạch (Về Nhà Mới)",
    shortName: "Nhập Trạch",
    goodTrucs: ["Thành", "Khai", "Mãn", "Định"],
    goodSaos: ["Phòng", "Thất", "Bích", "Tất", "Vĩ", "Trương"],
    offeringsByRegion: {
      BAC: ["Mâm ngũ quả, hoa tươi, trầu cau, 3 miếng thịt luộc + gà luộc + xôi", "Bếp lửa / ấm nước sôi, 3 hũ muối - gạo - nước đầy", "Rượu, trà, vàng mã dâng Thần Linh & Gia Tiên"],
      TRUNG: ["Mâm cúng Thổ Công và Gia Tiên, xôi chè, gà luộc", "Gạo, muối, nước sạch, hoa cúc vàng, nhang đèn"],
      NAM: ["Trái cây ngũ quả, heo quay / gà luộc, chè trôi nước", "Bếp than hồng, ấm nước đun sôi, gạo muối, bánh kẹo"],
    },
  },
  {
    id: "cuoi-hoi",
    name: "Dựng Vợ Gả Chồng",
    shortName: "Cưới Hỏi",
    goodTrucs: ["Mãn", "Định", "Thành", "Khai"],
    goodSaos: ["Phòng", "Vĩ", "Đẩu", "Thất", "Bích", "Lâu", "Tất", "Trương"],
    offeringsByRegion: {
      BAC: ["Tráp trầu cau 105 quả, bánh cốm, bánh phu thê, chè sen, mứt sen", "Rượu thuốc, mâm ngũ quả kết rồng phượng"],
      TRUNG: ["Trầu cau, bánh phu thê, bánh thuẫn, trà rượu, nến long phụng", "Mâm lễ gia tiên trang trọng"],
      NAM: ["Cặp đèn cầy long phụng, trầu cau, trà rượu, bánh kem, xôi gấc trái tim", "Heo quay hoặc cặp vịt quay (tùy phong tục)"],
    },
  },
  {
    id: "khai-truong",
    name: "Khai Trương & Mở Hàng",
    shortName: "Khai Trương",
    goodTrucs: ["Mãn", "Thành", "Khai", "Định"],
    goodSaos: ["Phòng", "Vĩ", "Cơ", "Thất", "Bích", "Vị", "Tỉnh", "Trương"],
    offeringsByRegion: {
      BAC: ["Gà trống luộc hoặc heo quay, xôi gấc, mâm ngũ quả", "Lọ hoa đồng tiền/cúc, 3 chén nước, 3 chén trà, 3 chén rượu, gạo muối, vàng mã"],
      TRUNG: ["Gà luộc, xôi đậu, bánh kẹo, hoa cúc, trầu cau, giấy cúng khai trương"],
      NAM: ["Heo sữa quay, bánh bao, chè trôi nước, xôi gấc, mâm ngũ quả", "Hoa cúc/đồng tiền, gạo muối, trà rượu, bộ giấy cúng Thần Tài"],
    },
  },
  {
    id: "mua-xe",
    name: "Mua Xe, Mua Đất & Ký Kết",
    shortName: "Mua Xe / Ký Kết",
    goodTrucs: ["Thành", "Khai", "Định", "Mãn"],
    goodSaos: ["Giác", "Phòng", "Đẩu", "Thất", "Bích", "Sâm", "Trương"],
    offeringsByRegion: {
      BAC: ["Hoa tươi, mâm ngũ quả, gà luộc hoặc xôi giò, rượu, nước lọc, gạo muối"],
      TRUNG: ["Mâm trái cây, hoa cúc, bánh kẹo, rượu trà, nhang đèn cúng bình an"],
      NAM: ["Mâm trái cây tươi, hoa cúc, gà luộc/heo quay nhỏ, gạo muối, 3 chung rượu trà"],
    },
  },
  {
    id: "xuat-hanh",
    name: "Xuất Hành & Nhậm Chức",
    shortName: "Xuất Hành",
    goodTrucs: ["Kiến", "Thành", "Khai", "Mãn"],
    goodSaos: ["Giác", "Phòng", "Vĩ", "Tỉnh", "Sâm", "Chẩn"],
    offeringsByRegion: {
      BAC: ["Thắp hương gia tiên cầu bình an, chọn đúng giờ Hoàng Đạo và hướng Hỷ/Tài Thần"],
      TRUNG: ["Dâng hương hoa quả bàn thờ gia tiên, xuất hành theo hướng tốt của ngày"],
      NAM: ["Thắp nhang Ông Bà & Thần Tài, khởi hành vào khung giờ Đại An / Tốc Hỷ / Tiểu Cát"],
    },
  },
  {
    id: "cung-te",
    name: "Cúng Tế, Giỗ Chạp & Sửa Mộ",
    shortName: "Cúng Tế / Sửa Mộ",
    goodTrucs: ["Trừ", "Định", "Thành", "Khai", "Thu"],
    goodSaos: ["Bích", "Tất", "Quỷ", "Chẩn", "Trương"],
    offeringsByRegion: {
      BAC: ["Mâm cơm mặn truyền thống, xôi gà, trầu cau, rượu trắng, hoa cúc, vàng mã"],
      TRUNG: ["Mâm cỗ cúng gia tiên, bánh ít lá gai, chè, trầu cau, hoa tươi"],
      NAM: ["Thịt kho tàu, canh khổ qua, xôi chè, trái cây tươi, trà rượu, nhang đèn"],
    },
  },
  {
    id: "sua-nha",
    name: "Sửa Nhà & Cải Tạo",
    shortName: "Sửa Nhà",
    goodTrucs: ["Trừ", "Bình", "Định", "Chấp", "Thành", "Khai"],
    goodSaos: ["Phòng", "Vĩ", "Cơ", "Đẩu", "Thất", "Bích", "Tất", "Trương"],
    offeringsByRegion: {
      BAC: ["Gà luộc, đĩa xôi trắng/gấc, 1 đĩa muối gạo, 3 chén rượu, 3 chén trà, hoa cúc vàng, trầu cau, vàng mã"],
      TRUNG: ["Gà luộc nguyên con, xôi đậu, bánh tét, hoa tươi, trầu cau têm sẵn, giấy cúng Thổ Công"],
      NAM: ["Bộ tam sên (thịt luộc, tôm, trứng), gà luộc hoặc heo quay miếng, trái cây ngũ quả, nhang đèn"],
    },
  },
  {
    id: "an-ban-tho",
    name: "Lập & Chuyển Bàn Thờ",
    shortName: "An Vị Bàn Thờ",
    goodTrucs: ["Định", "Thành", "Khai", "Mãn"],
    goodSaos: ["Phòng", "Thất", "Bích", "Tất", "Vĩ", "Trương", "Chẩn"],
    offeringsByRegion: {
      BAC: ["Bộ cốt thất bảo, tro nếp sạch, nước ngũ vị hương bao sái, gà trống luộc, xôi gấc, mâm ngũ quả, hoa cúc, trầu cau"],
      TRUNG: ["Nước lá thơm bao sái, xôi chè, gà luộc, trầu cau cánh phượng, hoa tươi, đèn nến trang nghiêm"],
      NAM: ["Nước thơm bao sái, hoa cúc vạn thọ, trái cây ngũ quả, chè trôi nước, bánh kẹo, 3 chung trà rượu"],
    },
  },
  {
    id: "dam-ngo",
    name: "Dạm Ngõ & Ăn Hỏi",
    shortName: "Dạm Ngõ / Ăn Hỏi",
    goodTrucs: ["Mãn", "Định", "Thành", "Khai", "Kiến"],
    goodSaos: ["Giác", "Phòng", "Vĩ", "Đẩu", "Thất", "Bích", "Lâu", "Tất", "Trương"],
    offeringsByRegion: {
      BAC: ["Cặp trà sen, rượu nếp, trầu cau chẵn quả, bánh cốm – bánh phu thê, giỏ hoa quả tươi dâng gia tiên"],
      TRUNG: ["Khay trầu cau têm đẹp, bánh phu thê, rượu trà, cặp nến lễ gia tiên nhà gái"],
      NAM: ["Cặp trà rượu bọc giấy đỏ, trầu cau tươi, bánh pía / bánh phu thê, trái cây kết đẹp mắt"],
    },
  },
  {
    id: "sinh-con",
    name: "Đầy Tháng & Thôi Nôi Bé",
    shortName: "Cúng Mụ / Thôi Nôi",
    goodTrucs: ["Mãn", "Định", "Thành", "Khai"],
    goodSaos: ["Phòng", "Vĩ", "Thất", "Bích", "Lâu", "Vị", "Trương"],
    offeringsByRegion: {
      BAC: ["12 chén chè nhỏ + 1 chén lớn (chè hoa cau/đậu xanh), 12 đĩa xôi nhỏ + 1 đĩa lớn, gà luộc, 12 đôi hài xanh + bộ đồ Bà Mụ"],
      TRUNG: ["12 chén chè, 12 đĩa xôi gấc, gà luộc chéo cánh, trầu têm cánh phượng, hoa đồng tiền, giấy cúng 12 Bà Mụ"],
      NAM: ["12 chén chè trôi nước (bé gái) hoặc chè đậu trắng (bé trai) + 1 tô lớn, xôi gấc, gà luộc, bộ đồ thế & mâm bốc đồ chơi thôi nôi"],
    },
  },
  {
    id: "ky-hop-dong",
    name: "Ký Kết & Giao Dịch Lớn",
    shortName: "Ký Hợp Đồng",
    goodTrucs: ["Mãn", "Định", "Thành", "Khai"],
    goodSaos: ["Giác", "Phòng", "Cơ", "Đẩu", "Thất", "Sâm", "Trương"],
    offeringsByRegion: {
      BAC: ["Thắp hương bàn thờ Thần Tài & Gia Tiên trước khi đi ký, mang theo bút ký mới và chọn giờ Hoàng Đạo"],
      TRUNG: ["Dâng trà hoa quả bàn thờ Thần Tài, xuất hành theo hướng Tài Thần của ngày"],
      NAM: ["Thắp nhang Ông Địa – Thần Tài cầu thuận buồm xuôi gió, ký kết vào khung giờ Đại An / Tiểu Cát"],
    },
  },
  {
    id: "thi-cu",
    name: "Nhập Học, Thi Cử & Khai Bút",
    shortName: "Thi Cử / Khai Bút",
    goodTrucs: ["Kiến", "Định", "Thành", "Thu", "Khai"],
    goodSaos: ["Giác", "Bích", "Vị", "Sâm", "Tỉnh", "Trương"],
    offeringsByRegion: {
      BAC: ["Hương hoa, trầu cau, đĩa xôi đậu đỏ / bánh chưng dâng Gia Tiên & Văn Xương Đế Quân cầu đỗ đạt"],
      TRUNG: ["Hoa tươi, trái cây, chè đậu đỏ, nén hương thơm khấn tổ tiên phù hộ trí tuệ sáng suốt"],
      NAM: ["Trái cây tươi, hoa cúc, xôi đậu phộng, thắp nhang Ông Bà và đặt bút khai tâm vào giờ Hoàng Đạo"],
    },
  },
  {
    id: "chua-benh",
    name: "Khám Chữa Bệnh & Dưỡng Sinh",
    shortName: "Chữa Bệnh",
    goodTrucs: ["Trừ", "Bình", "Phá", "Thành", "Khai"],
    goodSaos: ["Phòng", "Vĩ", "Thất", "Bích", "Trương", "Chẩn"],
    offeringsByRegion: {
      BAC: ["Thắp hương cầu bình an tại bàn thờ Gia Tiên, giữ tâm thanh tịnh và chọn giờ Hoàng Đạo xuất hành đi khám"],
      TRUNG: ["Dâng hương hoa quả cầu sức khỏe, mang đầy đủ hồ sơ y tế và đi đúng giờ cát lợi"],
      NAM: ["Thắp nhang cầu bình an, ưu tiên khởi hành khám chữa vào các khung giờ Tiểu Cát hoặc Đại An"],
    },
  },
  {
    id: "tang-le",
    name: "An Táng & Sang Cát / Bốc Mộ",
    shortName: "An Táng / Sang Cát",
    goodTrucs: ["Trừ", "Chấp", "Thành", "Khai", "Bế"],
    goodSaos: ["Cơ", "Thất", "Bích", "Tất", "Quỷ", "Chẩn"],
    offeringsByRegion: {
      BAC: ["Lễ tạ Thổ Thần (gà trống luộc, xôi trắng, rượu trắng, trầu cau, hoa cúc, vàng mã) và lễ rước chân linh trang nghiêm"],
      TRUNG: ["Mâm lễ Thổ Địa, xôi gà, trầu cau, rượu trà, nến trắng, giấy tiền vàng bạc theo cổ lệ Trung Bộ"],
      NAM: ["Bộ tam sên, gà luộc, trái cây, nhang đèn, rượu trà cúng Thần Linh Sơn Thần trước khi động phần mộ"],
    },
  },
];

// Tam Tai groups:
// Than-Ty-Thin (8,0,4) -> Dan-Mao-Thin (2,3,4)
// Dan-Ngo-Tuat (2,6,10) -> Than-Dau-Tuat (8,9,10)
// Ty-Dau-Suu (5,9,1) -> Hoi-Ty-Suu (11,0,1)
// Hoi-Mao-Mui (11,3,7) -> Ty-Ngo-Mui (5,6,7)
export function checkTamTai(birthYear: number, targetYear: number): { isTamTai: boolean; detail: string } {
  const bChi = (birthYear + 8) % 12;
  const tChi = (targetYear + 8) % 12;
  let badChis: number[] = [];
  if ([8, 0, 4].includes(bChi)) badChis = [2, 3, 4];
  else if ([2, 6, 10].includes(bChi)) badChis = [8, 9, 10];
  else if ([5, 9, 1].includes(bChi)) badChis = [11, 0, 1];
  else badChis = [5, 6, 7];

  const isTamTai = badChis.includes(tChi);
  return {
    isTamTai,
    detail: isTamTai
      ? `Phạm Tam Tai năm ${CHI[tChi]} (tuổi ${CHI[bChi]} kỵ ${badChis.map((c) => CHI[c]).join(", ")})`
      : `Không phạm Tam Tai năm ${targetYear}`,
  };
}

export function checkKimLau(birthYear: number, targetYear: number): { isKimLau: boolean; type: string; detail: string } {
  const tuoiMu = targetYear - birthYear + 1;
  const rem = ((tuoiMu % 9) + 9) % 9;
  const map: Record<number, string> = {
    1: "Kim Lâu Thân (hại bản thân)",
    3: "Kim Lâu Thê (hại vợ/chồng)",
    6: "Kim Lâu Tử (hại con cái)",
    8: "Kim Lâu Lục Súc (hại tài sản/vật nuôi)",
  };
  if (map[rem]) {
    return { isKimLau: true, type: map[rem], detail: `Tuổi mụ ${tuoiMu} phạm ${map[rem]}` };
  }
  return { isKimLau: false, type: "Không phạm", detail: `Tuổi mụ ${tuoiMu} không phạm Kim Lâu` };
}

const HOANG_OC_6 = [
  { name: "Nhất Cát", isBad: false, desc: "Làm nhà có chốn an cư, mọi việc hanh thông." },
  { name: "Nhì Nghi", isBad: false, desc: "Làm nhà hưng vượng, giàu có bền lâu." },
  { name: "Tam Địa Sát", isBad: true, desc: "Phạm Hoang Ốc xấu, gia chủ dễ gặp bệnh tật." },
  { name: "Tứ Tấn Tài", isBad: false, desc: "Phúc lộc tới, làm ăn phát đạt." },
  { name: "Ngũ Thọ Tử", isBad: true, desc: "Phạm Hoang Ốc xấu, gia đạo bất hòa chia ly." },
  { name: "Lục Hoang Ốc", isBad: true, desc: "Phạm Hoang Ốc xấu, khó thành đạt." },
];

export function checkHoangOc(birthYear: number, targetYear: number): { isHoangOc: boolean; cung: string; detail: string } {
  const tuoiMu = targetYear - birthYear + 1;
  const tens = Math.floor(tuoiMu / 10);
  const units = tuoiMu % 10;
  // Standard Hoang Oc counting: 10=0(Nhat Cat), 20=1, 30=2, 40=3, 50=4, 60=5, 70=0...
  const idx = (((tens - 1) + units) % 6 + 6) % 6;
  const ho = HOANG_OC_6[idx];
  return {
    isHoangOc: ho.isBad,
    cung: ho.name,
    detail: `Tuổi mụ ${tuoiMu} rơi vào cung ${ho.name} — ${ho.desc}`,
  };
}

const NGU_HANH_SINH: Record<string, string> = {
  Kim: "Thủy",
  Thủy: "Mộc",
  Mộc: "Hỏa",
  Hỏa: "Thổ",
  Thổ: "Kim",
};

const THO_TU_BY_LUNAR_MONTH: Record<number, string> = {
  1: "Bính Tuất",
  2: "Nhâm Thìn",
  3: "Tân Hợi",
  4: "Đinh Tỵ",
  5: "Mậu Tý",
  6: "Bính Ngọ",
  7: "Ất Sửu",
  8: "Quý Mùi",
  9: "Giáp Dần",
  10: "Mậu Thân",
  11: "Tân Mão",
  12: "Tân Dậu",
};

export function getAnnualAgeCheck(birthYear: number, targetYear: number) {
  const tamTai = checkTamTai(birthYear, targetYear);
  const kimLau = checkKimLau(birthYear, targetYear);
  const hoangOc = checkHoangOc(birthYear, targetYear);
  const canSelfBuild = !tamTai.isTamTai && !kimLau.isKimLau && !hoangOc.isHoangOc;
  const hostCanChi = getCanChiYear(birthYear);
  const hostElement = hostCanChi.napAm.element;

  // Recommend best borrow ages (Mượn Tuổi) within age 25..65, prioritizing Ngũ hành Tương Sinh
  const rawCandidates: Array<{
    birthYear: number;
    canChi: string;
    age: number;
    napAm: string;
    hoangOcCung: string;
    relationNote: string;
    priority: number;
  }> = [];

  for (let y = targetYear - 25; y >= targetYear - 65; y--) {
    const tt = checkTamTai(y, targetYear);
    const kl = checkKimLau(y, targetYear);
    const ho = checkHoangOc(y, targetYear);
    if (!tt.isTamTai && !kl.isKimLau && !ho.isHoangOc) {
      const cc = getCanChiYear(y);
      const candEl = cc.napAm.element;
      const isSinh = NGU_HANH_SINH[candEl] === hostElement;
      const isBinhHoa = candEl === hostElement;
      const relationNote = isSinh
        ? `Mệnh ${candEl} Tương Sinh với gia chủ (${hostElement})`
        : isBinhHoa
        ? `Mệnh ${candEl} Bình Hòa, sạch cả 3 hạn Tam Tai – Kim Lâu – Hoang Ốc`
        : "Tuổi đẹp, sạch cả 3 hạn Tam Tai – Kim Lâu – Hoang Ốc";
      rawCandidates.push({
        birthYear: y,
        canChi: cc.name,
        age: targetYear - y + 1,
        napAm: `${cc.napAm.name} (${candEl})`,
        hoangOcCung: ho.cung,
        relationNote,
        priority: (isSinh ? 20 : isBinhHoa ? 10 : 0) + (ho.cung === "Nhất Cát" ? 5 : 0),
      });
    }
  }

  const borrowCandidates = rawCandidates
    .sort((a, b) => b.priority - a.priority || a.age - b.age)
    .slice(0, 4);

  // Next safe years for self with Can Chi & Hoang Oc cung
  const nextSafeYears: Array<{ year: number; canChi: string; hoangOcCung: string }> = [];
  for (let y = targetYear + 1; y <= targetYear + 18; y++) {
    const ho = checkHoangOc(birthYear, y);
    if (!checkTamTai(birthYear, y).isTamTai && !checkKimLau(birthYear, y).isKimLau && !ho.isHoangOc) {
      nextSafeYears.push({
        year: y,
        canChi: getCanChiYear(y).name,
        hoangOcCung: ho.cung,
      });
      if (nextSafeYears.length >= 3) break;
    }
  }

  return {
    birthYear,
    targetYear,
    targetYearCanChi: getCanChiYear(targetYear).name,
    tuoiMu: targetYear - birthYear + 1,
    hostCanChi,
    tamTai,
    kimLau,
    hoangOc,
    canSelfBuild,
    borrowCandidates,
    nextSafeYears,
  };
}

function getTabooWarnings(dayInfo: FullDayCalendarInfo, birthYear: number): string[] {
  const warnings: string[] = [];
  const lDay = dayInfo.lunar.day;
  const lMonth = dayInfo.lunar.month;
  if ([5, 14, 23].includes(lDay)) {
    warnings.push("Ngày Nguyệt Kỵ: Mùng 5, 14, 23 Âm lịch — dân gian kiêng khởi sự lớn, xuất hành xa.");
  }
  if ([3, 7, 13, 18, 22, 27].includes(lDay)) {
    warnings.push(
      `Ngày Tam Nương: Mùng ${lDay} Âm lịch phạm ngày Tam Nương (3, 7, 13, 18, 22, 27) — dân gian kiêng khởi công động thổ, cất nóc, cưới hỏi, mở hàng.`
    );
  }
  // Sat Chu by lunar month -> Chi
  const satChuChi = [0, 5, 0, 7, 3, 8, 10, 1, 11, 6, 4, 2, 9];
  if (satChuChi[lMonth] === dayInfo.dayChi) {
    warnings.push(`Ngày Sát Chủ Âm lịch tháng ${lMonth}: Kỵ động thổ, xây dựng, cưới hỏi.`);
  }
  // Tho Tu by lunar month -> exact Can Chi
  if (THO_TU_BY_LUNAR_MONTH[lMonth] === dayInfo.lunar.dayName) {
    warnings.push(`Ngày Thọ Tử (${dayInfo.lunar.dayName} tháng ${lMonth} ÂL): Đại kỵ trăm sự trọng đại.`);
  }
  // Xung tuoi (Luc Xung: |chi1 - chi2| == 6)
  const hostChi = (birthYear + 8) % 12;
  if (Math.abs(hostChi - dayInfo.dayChi) === 6) {
    warnings.push(
      `Ngày Lục Xung trực tiếp với tuổi ${CHI[hostChi]} (${birthYear}) — nên tránh tự đứng lễ.`
    );
  }
  return warnings;
}

const RITUAL_STEPS_BY_EVENT: Record<string, string[]> = {
  "dong-tho": [
    "Nếu gia chủ hợp tuổi: Tự tay thắp hương khấn Thần linh Thổ địa rồi bổ 5 hoặc 7 nhát cuốc đầu tiên tại góc hướng Cát.",
    "Nếu mượn tuổi làm nhà: Người được mượn tuổi vào khấn và động thổ thay; gia chủ tạm lánh mặt khỏi khu đất trong lúc làm lễ.",
    "Sau khi hương tàn 2/3, hóa vàng mã, rải gạo muối ra bốn phía và dọn mâm lễ thụ lộc cùng đội thợ.",
  ],
  "cat-noc": [
    "Đặt mâm lễ hướng ra mặt tiền hoặc hướng Cát Thần của ngày, thắp hương khấn Thổ Công và Tiên Sư nghề mộc/xây dựng.",
    "Đặt thanh đòn dông / đổ mẻ bê tông đầu tiên đúng vào khung giờ Hoàng Đạo đã chọn.",
    "Đợi hương tàn, hóa giấy tiền vàng bạc và mời thợ thụ lộc cầu công trình thuận lợi.",
  ],
  "nhap-trach": [
    "Gia chủ cầm bát hương gia tiên và bài vị bước vào trước, người nhà mang theo bếp lửa, nước sạch, gạo muối và vật dụng may mắn.",
    "Bật sáng toàn bộ đèn điện, mở cửa sổ đón sinh khí, đun một ấm nước sôi pha trà dâng Thần Linh & Gia Tiên để khai hỏa tụ khí.",
    "Đọc văn khấn Nhập Trạch trang nghiêm, xong lễ nên ở lại nhà mới ít nhất đêm đầu tiên để tụ nhân khí.",
  ],
  "cuoi-hoi": [
    "Nhà trai khởi hành đúng giờ Hoàng Đạo theo hướng Hỷ Thần; đại diện hai họ trao nhận sính lễ trang trọng.",
    "Cô dâu chú rể làm lễ gia tiên hai bên để báo cáo tổ tiên chứng giám hôn nhân bền vững.",
    "Giữ hòa khí vui tươi suốt buổi lễ, tránh làm đổ vỡ đồ đạc để vẹn tròn điềm lành.",
  ],
  "khai-truong": [
    "Bày mâm lễ trước cửa chính quay về hướng Tài Thần hoặc Hỷ Thần, thắp 3 hoặc 5 nén hương khấn Thần Linh & Thổ Địa.",
    "Đợi hương cháy gần hết thì hóa vàng, rải gạo muối và mời người hợp tuổi vào mở hàng giao dịch đầu tiên.",
    "Mở cửa thông thoáng, bật đèn sáng trưng để chiêu tài nạp lộc suốt năm.",
  ],
  "mua-xe": [
    "Chọn khung giờ Hoàng Đạo để nhận xe / ký kết hợp đồng và làm lễ cúng nhỏ cầu thượng lộ bình an.",
    "Đặt lễ ngay đầu xe hướng ra ngoài, khấn Thổ Công và Thần Linh lộ trình, xong lễ khởi hành vòng đầu tiên theo hướng Cát.",
  ],
  "xuat-hanh": [
    "Thắp hương bàn thờ gia tiên trước khi rời nhà, bước chân ra cửa đúng khung giờ Hoàng Đạo (ưu tiên giờ Đại An, Tiểu Cát, Tốc Hỷ).",
    "Khởi hành hướng về phía Hỷ Thần (cầu may mắn, hỷ sự) hoặc Tài Thần (cầu tài lộc, ký kết).",
  ],
  "cung-te": [
    "Bao sái bàn thờ / dọn dẹp phần mộ sạch sẽ trước giờ hành lễ, sắp lễ vật ngay ngắn trang nghiêm.",
    "Đọc văn khấn thành tâm, giữ không gian thanh tịnh và hóa vàng khi hương đã cháy được 2/3.",
  ],
  "sua-nha": [
    "Thắp hương xin phép Thổ Công & Gia Tiên trước khi đục phá hoặc thay đổi kết cấu trong nhà.",
    "Tiến hành nhát búa / nét sơn đầu tiên đúng vào khung giờ Hoàng Đạo, tránh làm vào ngày Sát Chủ hoặc Tam Nương.",
  ],
  "an-ban-tho": [
    "Dùng nước ngũ vị hương hoặc rượu gừng lau dọn sạch sẽ bàn thờ mới trước giờ an vị.",
    "Bốc bát hương bằng tay sạch (hoặc nhờ thầy/trưởng tộc hợp tuổi), đặt ngay ngắn chính giữa và thắp 3 tuần hương liên tục trong 3 ngày đầu để tụ linh khí.",
  ],
  "dam-ngo": [
    "Nhà trai cử đại diện mang lễ vật sang nhà gái đúng giờ Hoàng Đạo, thưa chuyện trang trọng và dâng lễ lên bàn thờ tổ tiên nhà gái.",
    "Hai họ thống nhất ngày cưới hỏi và chia lại một phần lễ lại quả theo phong tục địa phương.",
  ],
  "sinh-con": [
    "Bày 2 mâm lễ (mâm trên cúng 12 Bà Mụ & 3 Đức Ông, mâm dưới cúng Gia Tiên) theo nguyên tắc 'Đông bình Tây quả'.",
    "Sau khi khấn xong, làm nghi thức khai hoa (bắt miếng) chúc bé mau ăn chóng lớn; với lễ Thôi Nôi cho bé tự chọn vật phẩm trên mâm đồ chơi.",
  ],
  "ky-hop-dong": [
    "Rà soát kỹ điều khoản văn bản từ hôm trước, tiến hành đặt bút ký chính thức vào đúng khung giờ Hoàng Đạo (Đại An / Tốc Hỷ / Tiểu Cát).",
    "Nếu giao dịch tại văn phòng đối tác, xuất phát hướng về Tài Thần hoặc Hỷ Thần trong ngày.",
  ],
  "thi-cu": [
    "Chuẩn bị giấy tờ, bút viết từ tối hôm trước; sáng hôm thi thắp hương gia tiên cầu trí tuệ minh mẫn.",
    "Bước chân ra cửa đúng giờ tốt, giữ tâm thế bình tĩnh tự tin; nếu khai bút nên viết những lời chúc thiện lành đầu trang.",
  ],
  "chua-benh": [
    "Ưu tiên ngày Trực Trừ hoặc ngày Hoàng Đạo để bắt đầu phác đồ mới, thăm khám chuyên khoa hoặc phẫu thuật nhỏ.",
    "Tuân thủ đầy đủ hướng dẫn của bác sĩ kết hợp giữ tinh thần lạc quan, ăn uống thanh đạm.",
  ],
  "tang-le": [
    "Làm lễ xin phép Thần Linh Thổ Địa tại khu nghĩa trang trước giờ hành lễ, chú ý kiêng các tuổi Lục Xung trực tiếp với ngày và người quá cố đứng sát huyệt.",
    "Tiến hành an táng / sang cát đúng khung giờ Hoàng Đạo đã định, giữ không khí trang nghiêm thành kính.",
  ],
};

export function evaluateAuspiciousDay(
  year: number,
  month: number,
  day: number,
  eventId: string,
  birthYear: number,
  region = "TRUNG"
) {
  const dayInfo = getFullDayInfo(year, month, day);
  const category = EVENT_CATEGORIES.find((e) => e.id === eventId) ?? EVENT_CATEGORIES[0];
  const ageCheck = getAnnualAgeCheck(birthYear, year);
  const tabooWarnings = getTabooWarnings(dayInfo, birthYear);
  const warnings: string[] = [];

  let score = 62;
  const goodFactors: string[] = [];

  if (dayInfo.dayStatus.isHoangDao) {
    score += 18;
    goodFactors.push(`Ngày ${dayInfo.dayStatus.starName} (Hoàng Đạo): Cát tinh chiếu rọi, vượng khí hanh thông.`);
  } else {
    score -= 12;
    warnings.push(`${dayInfo.dayStatus.starName}: Ngày Hắc Đạo, dễ gặp trở ngại nhẹ nếu không chọn đúng giờ Hoàng Đạo.`);
  }

  if (category.goodTrucs.includes(dayInfo.truc.name)) {
    score += 12;
    goodFactors.push(`Trực ${dayInfo.truc.name} (${dayInfo.truc.quality}): Rất hợp cho việc ${category.shortName}.`);
  } else if (dayInfo.truc.quality === "Xấu") {
    score -= 12;
    warnings.push(`Trực ${dayInfo.truc.name} (${dayInfo.truc.quality}): ${dayInfo.truc.bad}.`);
  }

  if (category.goodSaos.includes(dayInfo.sao.name)) {
    score += 10;
    goodFactors.push(`Sao ${dayInfo.sao.name} (${dayInfo.sao.quality}): ${dayInfo.sao.good}.`);
  } else if (dayInfo.sao.quality === "Xấu") {
    score -= 10;
    warnings.push(`Sao ${dayInfo.sao.name} (${dayInfo.sao.quality}): Kiêng ${dayInfo.sao.bad}.`);
  }

  // Tam Hop / Binh Hoa with host birthYear
  const hostChi = (birthYear + 8) % 12;
  const isXung = Math.abs(hostChi - dayInfo.dayChi) === 6;
  if ((dayInfo.dayChi - hostChi + 12) % 4 === 0 && dayInfo.dayChi !== hostChi) {
    score += 8;
    goodFactors.push(`Ngày ${dayInfo.lunar.dayName} Tam Hợp với tuổi ${ageCheck.hostCanChi.name} của gia chủ.`);
  } else if (!isXung) {
    goodFactors.push(`Ngày ${dayInfo.lunar.dayName} bình hòa, không xung khắc với tuổi ${ageCheck.hostCanChi.name} của gia chủ.`);
  }

  warnings.push(...tabooWarnings);

  // Penalties for taboos
  for (const w of tabooWarnings) {
    if (w.includes("Lục Xung")) score -= 24;
    else if (w.includes("Thọ Tử")) score -= 24;
    else if (w.includes("Sát Chủ")) score -= 22;
    else if (w.includes("Nguyệt Kỵ")) score -= 18;
    else if (w.includes("Tam Nương")) score -= 16;
  }

  score = Math.max(15, Math.min(99, score));

  let verdict = `NGÀY BÌNH THƯỜNG — CÓ THỂ CÂN NHẮC ${category.shortName.toUpperCase()}`;
  let verdictLevel: "EXCELLENT" | "GOOD" | "AVERAGE" | "BAD" = "AVERAGE";
  if (score >= 82 && tabooWarnings.length === 0) {
    verdict = `ĐẠI CÁT — RẤT TỐT ĐỂ ${category.shortName.toUpperCase()}`;
    verdictLevel = "EXCELLENT";
  } else if (score >= 66 && tabooWarnings.length === 0) {
    verdict = `NGÀY TỐT — NÊN DÙNG CHO ${category.shortName.toUpperCase()}`;
    verdictLevel = "GOOD";
  } else if (score < 50 || tabooWarnings.length > 0) {
    verdict = `NGÀY KỴ / XUNG TUỔI — KHÔNG NÊN ${category.shortName.toUpperCase()}`;
    verdictLevel = "BAD";
  }

  // Tam Hop + Luc Hop with the DAY's Chi for remediation
  const dayTamHop = [(dayInfo.dayChi + 4) % 12, (dayInfo.dayChi + 8) % 12];
  const lucHopPairs = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  const dayLucHop = lucHopPairs[dayInfo.dayChi];
  const helperDayChis = Array.from(new Set([...dayTamHop, dayLucHop])).map((c) => CHI[c]);

  return {
    dayInfo,
    category: { id: category.id, name: category.name, shortName: category.shortName },
    score,
    verdict,
    verdictLevel,
    goodFactors,
    warnings,
    ageCheck,
    remediation: [
      `Lấy Giờ Tốt thắng Ngày Xấu (Thần sát chế hóa): Bắt buộc tiến hành đúng vào khung Giờ Hoàng Đạo đẹp nhất trong ngày là ${dayInfo.gioHoangDao
        .slice(0, 2)
        .map((g) => `${g.canChi} (${g.timeRange})`)
        .join(" hoặc ")}.`,
      `Nhờ người hợp tuổi khởi sự đầu tiên: Nếu gia chủ bị xung tuổi với ngày ${dayInfo.lunar.dayName}, nên nhờ người tuổi ${helperDayChis.join(
        ", "
      )} (Tam Hợp / Lục Hợp với ngày) mở hàng, đặt viên gạch đầu tiên hoặc bước chân vào trước.`,
      `Đón hướng Cát Thần: Khi xuất phát hoặc đặt bàn lễ, nên quay mặt về hướng ${dayInfo.directions.hyThan} (đón Hỷ Thần) hoặc hướng ${dayInfo.directions.taiThan} (đón Tài Thần).`,
    ],
    offerings: category.offeringsByRegion[region.toUpperCase()] ?? category.offeringsByRegion.BAC,
    ritualSteps: RITUAL_STEPS_BY_EVENT[category.id] ?? RITUAL_STEPS_BY_EVENT["dong-tho"],
  };
}

export function getUpcomingBestDates(
  year: number,
  month: number,
  day: number,
  eventId: string,
  birthYear: number
) {
  const list = [];
  const start = new Date(year, month - 1, day);
  for (let offset = 1; offset <= 60; offset++) {
    const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
    const ev = evaluateAuspiciousDay(dt.getFullYear(), dt.getMonth() + 1, dt.getDate(), eventId, birthYear);
    const hasHardTaboo = ev.warnings.some(
      (w) =>
        w.includes("Tam Nương") ||
        w.includes("Nguyệt Kỵ") ||
        w.includes("Sát Chủ") ||
        w.includes("Thọ Tử") ||
        w.includes("Lục Xung")
    );
    if (hasHardTaboo) continue;
    list.push({
      solarDate: ev.dayInfo.solar.date,
      solarDay: dt.getDate(),
      solarMonth: dt.getMonth() + 1,
      solarYear: dt.getFullYear(),
      weekdayName: ev.dayInfo.solar.weekdayName,
      lunarLabel: `${ev.dayInfo.lunar.day}/${ev.dayInfo.lunar.month} (${ev.dayInfo.lunar.dayName})`,
      dayCanChi: ev.dayInfo.lunar.dayName,
      starName: ev.dayInfo.dayStatus.starName.replace(" Hoàng Đạo", "").replace(" Hắc Đạo", ""),
      trucName: ev.dayInfo.truc.name,
      saoName: ev.dayInfo.sao.name,
      score: ev.score,
      verdict: ev.verdict,
      verdictLevel: ev.verdictLevel,
    });
  }
  return list.sort((a, b) => b.score - a.score || a.solarDate.localeCompare(b.solarDate)).slice(0, 6);
}

export function getTopDatesInMonth(year: number, month: number, eventId: string, birthYear: number) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const list = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const ev = evaluateAuspiciousDay(year, month, d, eventId, birthYear);
    list.push({
      solarDate: ev.dayInfo.solar.date,
      solarDay: d,
      weekdayName: ev.dayInfo.solar.weekdayName,
      lunarLabel: `${ev.dayInfo.lunar.day}/${ev.dayInfo.lunar.month} ÂL`,
      dayCanChi: ev.dayInfo.lunar.dayName,
      starName: ev.dayInfo.dayStatus.starName,
      trucName: ev.dayInfo.truc.name,
      saoName: ev.dayInfo.sao.name,
      score: ev.score,
      verdict: ev.verdict,
      verdictLevel: ev.verdictLevel,
    });
  }
  return list.sort((a, b) => b.score - a.score).slice(0, 6);
}

// ==========================================
// TỬ VI (Daily & Yearly Horoscope)
// ==========================================

const ELEMENT_COLORS: Record<string, { lucky: string[]; avoid: string[] }> = {
  Kim: { lucky: ["Trắng", "Vàng kim", "Nâu đất"], avoid: ["Đỏ", "Cam cháy"] },
  Mộc: { lucky: ["Xanh lá", "Xanh dương", "Đen"], avoid: ["Trắng bạc", "Xám ghi"] },
  Thủy: { lucky: ["Xanh dương", "Đen", "Trắng"], avoid: ["Vàng đất", "Nâu đậm"] },
  Hỏa: { lucky: ["Đỏ son", "Tím", "Xanh lá"], avoid: ["Đen", "Xanh nước biển"] },
  Thổ: { lucky: ["Vàng ấm", "Nâu đất", "Đỏ son"], avoid: ["Xanh lá cây"] },
};

const CUU_DIEU_NAM = [
  "La Hầu (Hung — kỵ tháng 1, 7)",
  "Thổ Tú (Trung bình — kỵ tháng 4, 8)",
  "Thủy Diệu (Cát — lợi tài lộc, kỵ tháng 4, 8)",
  "Thái Bạch (Hung — hao tài, kỵ tháng 2, 5, 8)",
  "Thái Dương (Đại Cát — công danh rực rỡ)",
  "Vân Hớn (Trung bình — giữ lời ăn tiếng nói)",
  "Kế Đô (Hung — cẩn trọng xuất hành)",
  "Thái Âm (Cát — thuận bất động sản, hỷ sự)",
  "Mộc Đức (Đại Cát — gia đạo an vui, tài lộc)",
];

const CUU_DIEU_NU = [
  "Kế Đô (Hung — kỵ tháng 3, 9)",
  "Vân Hớn (Trung bình — cẩn trọng sức khỏe)",
  "Mộc Đức (Đại Cát — hỷ sự, thuận lợi)",
  "Thái Âm (Đại Cát — tài lộc dồi dào)",
  "Thổ Tú (Trung bình — đề phòng tiểu nhân)",
  "La Hầu (Hung — giữ hòa khí gia đạo)",
  "Thái Dương (Cát — công việc hanh thông)",
  "Thái Bạch (Hung — tiết chế chi tiêu)",
  "Thủy Diệu (Cát — quý nhân phù trợ)",
];

const HAN_TUOI_8 = [
  { name: "Huỳnh Tuyền", desc: "Chú trọng sức khỏe, tránh đi sông nước đường xa." },
  { name: "Tam Kheo", desc: "Cẩn thận tay chân, xương khớp, tránh nơi đông người xô bồ." },
  { name: "Ngũ Mộ", desc: "Chú ý tài sản, mua bán có hóa đơn rõ ràng." },
  { name: "Thiên Tinh", desc: "Đề phòng rối loạn tiêu hóa và thị phi lời nói." },
  { name: "Tán Tận", desc: "Cẩn trọng tiền bạc, không nên cho vay mượn lớn." },
  { name: "Thiên La", desc: "Giữ tinh thần lạc quan, ngủ đủ giấc, tránh lo âu." },
  { name: "Địa Võng", desc: "Hạn chế đi khuya, giữ hòa khí trong gia đình." },
  { name: "Diêm Vương", desc: "Quan tâm sức khỏe người thân, việc làm ăn lại có cơ hội tốt." },
];

const VAN_NIEN_12 = [
  "Khuyển Phệ Hùng (Chó gặp gấu — cẩn trọng quyết định lớn)",
  "Hầu Thực Quả (Khỉ ăn trái — tài lộc sung túc, dễ thăng tiến)",
  "Long Đắc Vũ (Rồng gặp mây — cơ hội lớn, làm ăn phát đạt)",
  "Mã Bị Đao (Ngựa trúng thương — nên giữ ổn định, tránh mạo hiểm)",
  "Dương Thảo Ngạn (Dê ăn cỏ — bình an, công việc thuận hòa)",
  "Xà Hãm Tỉnh (Rắn bị nhốt — kiên nhẫn chờ thời, tránh nóng vội)",
  "Trư Phùng Hỏa (Heo gặp lửa — chú ý chi tiêu, đề phòng tiểu nhân)",
  "Thử Quy Điền (Chuột về đồng — no đủ, gặp nhiều quý nhân)",
  "Ngưu Hồi Sơn (Trâu về núi — thuận lợi tích lũy, gia đạo ấm êm)",
  "Hổ Nhập Nội (Hổ vào rừng — phát huy năng lực, công danh tiến tới)",
  "Thỏ Lộng Nguyệt (Thỏ giỡn trăng — vui vẻ, nhân duyên tốt đẹp)",
  "Kê Giáp Viên (Gà vào vườn — công sức được đền đáp xứng đáng)",
];

const CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

// Authentic 60 Hoa Giap poetic animal epithets (by Can index 0..9 + Chi index 0..11)
const HOA_GIAP_EPITHETS: Record<string, string> = {
  "Giáp Tý": "Ốc Thượng Chi Thử (Chuột ở nóc nhà)",
  "Ất Sửu": "Hải Nội Chi Ngưu (Trâu trong biển)",
  "Bính Dần": "Sơn Lâm Chi Hổ (Hổ trong rừng)",
  "Đinh Mão": "Vọng Nguyệt Chi Thố (Thỏ ngắm trăng)",
  "Mậu Thìn": "Thanh Ôn Chi Long (Rồng ôn hòa)",
  "Kỷ Tỵ": "Phúc Khí Chi Xà (Rắn có phúc)",
  "Canh Ngọ": "Thất Lý Chi Mã (Ngựa trong nhà)",
  "Tân Mùi": "Đắc Lộc Chi Dương (Dê có lộc)",
  "Nhâm Thân": "Thanh Tú Chi Hầu (Khỉ thanh tú)",
  "Quý Dậu": "Lâu Túc Chi Kê (Gà nhà gác)",
  "Giáp Tuất": "Thủ Thân Chi Cẩu (Chó giữ mình)",
  "Ất Hợi": "Quá Vãng Chi Trư (Lợn hay đi)",
  "Bính Tý": "Điền Nội Chi Thử (Chuột trong ruộng)",
  "Đinh Sửu": "Hồ Nội Chi Ngưu (Trâu trong hồ)",
  "Mậu Dần": "Quá Sơn Chi Hổ (Hổ qua rừng)",
  "Kỷ Mão": "Sơn Lâm Chi Thố (Thỏ ở rừng)",
  "Canh Thìn": "Thứ Tính Chi Long (Rồng khoan dung)",
  "Tân Tỵ": "Đông Tàng Chi Xà (Rắn ngủ đông)",
  "Nhâm Ngọ": "Quân Trung Chi Mã (Ngựa chiến)",
  "Quý Mùi": "Quần Nội Chi Dương (Dê trong đàn)",
  "Giáp Thân": "Quá Thụ Chi Hầu (Khỉ leo cây)",
  "Ất Dậu": "Xướng Ngọ Chi Kê (Gà gáy trưa)",
  "Bính Tuất": "Tự Miên Chi Cẩu (Chó đang ngủ)",
  "Đinh Hợi": "Quá Sơn Chi Trư (Lợn qua núi)",
  "Mậu Tý": "Thương Nội Chi Thử (Chuột trong kho)",
  "Kỷ Sửu": "Lâm Nội Chi Ngưu (Trâu trong chuồng)",
  "Canh Dần": "Xuất Sơn Chi Hổ (Hổ xuống núi)",
  "Tân Mão": "Ẩn Huyệt Chi Thố (Thỏ trong hang)",
  "Nhâm Thìn": "Hành Vũ Chi Long (Rồng phun mưa)",
  "Quý Tỵ": "Thảo Trung Chi Xà (Rắn trong cỏ)",
  "Giáp Ngọ": "Vân Trung Chi Mã (Ngựa trong mây)",
  "Ất Mùi": "Kính Trọng Chi Dương (Dê được quý mến)",
  "Bính Thân": "Sơn Thượng Chi Hầu (Khỉ trên núi)",
  "Đinh Dậu": "Độc Lập Chi Kê (Gà độc lập)",
  "Mậu Tuất": "Tiến Sơn Chi Cẩu (Chó vào núi)",
  "Kỷ Hợi": "Đạo Viện Chi Trư (Lợn trong tu viện)",
  "Canh Tý": "Lương Thượng Chi Thử (Chuột trên xà)",
  "Tân Sửu": "Lộ Đồ Chi Ngưu (Trâu trên đường)",
  "Nhâm Dần": "Quá Lâm Chi Hổ (Hổ qua rừng)",
  "Quý Mão": "Quá Lâm Chi Thố (Thỏ qua rừng)",
  "Giáp Thìn": "Phục Đầm Chi Long (Rồng ẩn đầm)",
  "Ất Tỵ": "Xuất Huyệt Chi Xà (Rắn rời hang)",
  "Bính Ngọ": "Hành Lộ Chi Mã (Ngựa chạy đường xa)",
  "Đinh Mùi": "Thất Quần Chi Dương (Dê lạc đàn)",
  "Mậu Thân": "Độc Lập Chi Hầu (Khỉ độc lập)",
  "Kỷ Dậu": "Báo Hiệu Chi Kê (Gà gáy sáng)",
  "Canh Tuất": "Tự Quan Chi Cẩu (Chó nhà chùa)",
  "Tân Hợi": "Khuyên Dưỡng Chi Trư (Lợn nuôi nhốt)",
  "Nhâm Tý": "Sơn Thượng Chi Thử (Chuột trên núi)",
  "Quý Sửu": "Lan Ngoại Chi Ngưu (Trâu ngoài chuồng)",
  "Giáp Dần": "Lập Định Chi Hổ (Hổ tự lập)",
  "Ất Mão": "Đắc Đạo Chi Thố (Thỏ đắc đạo)",
  "Bính Thìn": "Thiên Thượng Chi Long (Rồng trên trời)",
  "Đinh Tỵ": "Đầm Nội Chi Xà (Rắn trong đầm)",
  "Mậu Ngọ": "Cứu Nội Chi Mã (Ngựa trong chuồng)",
  "Kỷ Mùi": "Thảo Dã Chi Dương (Dê đồng cỏ)",
  "Canh Thân": "Thực Quả Chi Hầu (Khỉ ăn trái)",
  "Tân Dậu": "Long Tàng Chi Kê (Gà trong lồng)",
  "Nhâm Tuất": "Cố Gia Chi Cẩu (Chó về nhà)",
  "Quý Hợi": "Lâm Hạ Chi Trư (Lợn trong rừng)",
};

const ELEMENT_SINH_DETAIL: Record<string, string> = {
  Kim: "Vàng, Nâu Đất, Trắng Bạc (Thổ sinh Kim)",
  Mộc: "Xanh Lá, Xanh Dương, Đen (Thủy sinh Mộc)",
  Thủy: "Xanh Dương, Trắng Bạc, Ánh Kim (Kim sinh Thủy)",
  Hỏa: "Đỏ Son, Tím, Xanh Lá (Mộc sinh Hỏa)",
  Thổ: "Vàng Ấm, Nâu Đất, Đỏ Son (Hỏa sinh Thổ)",
};

const LUC_HOP_MAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

export function getDailyHoroscope(year: number, month: number, day: number, birthYear: number, gender: string) {
  const dayInfo = getFullDayInfo(year, month, day);
  const host = getCanChiYear(birthYear);
  const diff = (dayInfo.dayChi - host.chi + 12) % 12;
  const isLucHop = LUC_HOP_MAP[host.chi] === dayInfo.dayChi;
  const isTamHop = [4, 8].includes(diff);
  const isLucXung = diff === 6;
  const isTuHanhXung = diff === 3 || diff === 9;

  let catKhi = 76;
  let chiRelation = "Địa Chi Bình Hòa • Ổn Định";
  if (isLucHop) {
    catKhi = 92;
    chiRelation = "Địa Chi Lục Hợp • Quý Nhân";
  } else if (isTamHop) {
    catKhi = 90;
    chiRelation = "Địa Chi Tam Hợp • Đại Cát";
  } else if (isLucXung) {
    catKhi = 58;
    chiRelation = "Địa Chi Lục Xung • Thận Trọng";
  } else if (isTuHanhXung) {
    catKhi = 67;
    chiRelation = "Địa Chi Tương Hình • Lưu Tâm";
  }
  if (dayInfo.dayStatus.isHoangDao) catKhi = Math.min(97, catKhi + 5);

  // Real Ngũ Hành sinh khắc between Host's Mệnh & Day's Mệnh
  const hostEl = host.napAm.element;
  const dayEl = dayInfo.lunar.napAm.element;
  let elementRelation = `Tỷ Kiên Đồng Hành (${hostEl} hòa ${dayEl} • Ổn Định)`;
  if (NGU_HANH_SINH[dayEl] === hostEl) {
    elementRelation = `Ấn Tinh Tương Sinh (${dayEl} sinh ${hostEl} • Quý Nhân)`;
    catKhi = Math.min(98, catKhi + 4);
  } else if (NGU_HANH_SINH[hostEl] === dayEl) {
    elementRelation = `Thực Thương Phát Huy (${hostEl} sinh ${dayEl} • Sáng Tạo)`;
    catKhi = Math.min(97, catKhi + 3);
  } else if (hostEl !== dayEl) {
    const khacMap: Record<string, string> = { Kim: "Mộc", Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim" };
    if (khacMap[hostEl] === dayEl) {
      elementRelation = `Tài Tinh Vượng Khí (${hostEl} khắc ${dayEl} • Cầu Tài)`;
      catKhi = Math.min(96, catKhi + 2);
    } else {
      elementRelation = `Quan Sát Thử Thách (${dayEl} khắc ${hostEl} • Bản Lĩnh)`;
      catKhi = Math.max(52, catKhi - 3);
    }
  }

  const colors = ELEMENT_COLORS[hostEl] ?? ELEMENT_COLORS.Thổ;
  const xungChiWithHost = (host.chi + 6) % 12;
  const gioHoangDaoHopTuoi = dayInfo.gioHoangDao.filter((g) => g.chiIndex !== xungChiWithHost);

  const zodiacSummary = CHI.map((chiName, idx) => {
    const d = (dayInfo.dayChi - idx + 12) % 12;
    const zLucHop = LUC_HOP_MAP[idx] === dayInfo.dayChi;
    const zTamHop = [4, 8].includes(d);
    const zLucXung = d === 6;
    const zHinh = d === 3 || d === 9;
    let s = 72 + ((dayInfo.jd + idx * 5) % 15);
    let status = "Bình Hòa";
    if (zLucHop) {
      s = 97;
      status = "Lục Hợp";
    } else if (zTamHop) {
      s = 96 + (idx % 2);
      status = "Tam Hợp";
    } else if (zLucXung) {
      s = 67;
      status = "Lưu Tâm";
    } else if (zHinh) {
      s = 71;
      status = "Thận Trọng";
    }
    return {
      chiIndex: idx,
      chi: chiName,
      animal: CHI_ANIMAL[idx],
      score: Math.min(98, s),
      status,
    };
  });

  const pad2 = (n: number) => String(n).padStart(2, "0");

  return {
    date: dayInfo.solar.date,
    weekdayName: dayInfo.solar.weekdayName,
    lunarShort: `${pad2(dayInfo.lunar.day)}/${pad2(dayInfo.lunar.month)} Âm lịch • Ngày ${dayInfo.lunar.dayName}`,
    dayCanChi: dayInfo.lunar.dayName,
    lunarLabel: `${dayInfo.lunar.day}/${dayInfo.lunar.month} ÂL (${dayInfo.lunar.dayName})`,
    host: {
      birthYear,
      tuoiMu: year - birthYear + 1,
      gender: gender === "FEMALE" ? "Nữ Mạng" : "Nam Mạng",
      canChi: host.name,
      chiIndex: host.chi,
      chiName: CHI[host.chi],
      chiHan: CHI_HAN[host.chi],
      animal: CHI_ANIMAL[host.chi],
      epithet: HOA_GIAP_EPITHETS[host.name] || `Tuổi ${host.name} (${CHI_ANIMAL[host.chi]})`,
      napAm: host.napAm,
    },
    catKhi,
    chiRelation,
    elementRelation,
    forecasts: {
      work:
        catKhi >= 85
          ? "Vận trình công việc hôm nay rất hanh thông, dễ được cấp trên và đối tác ghi nhận. Thích hợp ký kết, đề xuất ý tưởng sáng tạo hoặc khởi động kế hoạch mới."
          : catKhi >= 72
          ? "Vận trình công việc hôm nay bình ổn, có lợi cho việc hoàn tất kế hoạch đang dang dở và củng cố uy tín chuyên môn."
          : "Có chút trở ngại nhỏ trong giao tiếp hoặc tiến độ, nên kiểm tra kỹ văn bản và giữ thái độ bình tĩnh, tránh tranh luận nóng vội.",
      finance:
        catKhi >= 85
          ? "Tài lộc khởi sắc rõ rệt, dễ có khoản thu bất ngờ, chốt đơn thuận lợi hoặc thu hồi được công nợ cũ."
          : catKhi >= 72
          ? "Tài lộc ở mức điều hòa; giữ kế hoạch chi tiêu chừng mực sẽ giúp tích lũy bền vững."
          : "Cẩn trọng các khoản chi phát sinh ngoài dự kiến, tránh đầu tư mạo hiểm hoặc cho vay mượn lớn trong hôm nay.",
      family:
        catKhi >= 85
          ? "Gia đạo ấm êm, nhân duyên hài hòa; rất đẹp cho buổi họp mặt gia đình, thăm hỏi trưởng bối hoặc bày tỏ tình cảm."
          : "Gia đạo yên vui; một bữa cơm ấm cúng hoặc lời hỏi thăm cha mẹ, người thân hôm nay sẽ bồi đắp phúc khí rất tốt.",
    },
    luckyColors: colors.lucky,
    luckyColorDetail: ELEMENT_SINH_DETAIL[hostEl] || colors.lucky.join(", "),
    avoidColors: colors.avoid,
    gioHoangDao: dayInfo.gioHoangDao,
    gioHoangDaoHopTuoi,
    directions: dayInfo.directions,
    zodiacSummary,
  };
}

export function getYearlyHoroscope(targetYear: number, birthYear: number, gender: string) {
  const host = getCanChiYear(birthYear);
  const yearCC = getCanChiYear(targetYear);
  const tuoiMu = targetYear - birthYear + 1;
  const saoIdx = ((tuoiMu - 1) % 9 + 9) % 9;
  const saoChieuMenh = gender === "FEMALE" ? CUU_DIEU_NU[saoIdx] : CUU_DIEU_NAM[saoIdx];
  const hanTuoi = HAN_TUOI_8[((tuoiMu - 1) % 8 + 8) % 8];
  const vanNien = VAN_NIEN_12[((birthYear + targetYear) % 12 + 12) % 12];
  const ageCheck = getAnnualAgeCheck(birthYear, targetYear);
  const colors = ELEMENT_COLORS[host.napAm.element] ?? ELEMENT_COLORS.Thổ;

  const canMatch = (host.can + yearCC.can) % 2 === 0 ? 8.5 : 7.8;
  const chiMatch = Math.abs(host.chi - yearCC.chi) === 6 ? 5.5 : [4, 8].includes((yearCC.chi - host.chi + 12) % 12) ? 9.5 : 8.0;
  const overallScore = Number(((canMatch + chiMatch + 8.4) / 3).toFixed(1));

  return {
    targetYear,
    yearCanChi: yearCC.name,
    yearNapAm: yearCC.napAm,
    host: {
      birthYear,
      tuoiMu,
      gender: gender === "FEMALE" ? "Nữ Mạng" : "Nam Mạng",
      canChi: host.name,
      napAm: host.napAm,
    },
    saoChieuMenh,
    hanTuoi,
    vanNien,
    compatibilityScore: overallScore,
    colors,
    ageCheck: {
      tamTai: ageCheck.tamTai,
      kimLau: ageCheck.kimLau,
      hoangOc: ageCheck.hoangOc,
    },
  };
}

// ==========================================
// PHONG THỦY BÁT TRẠCH (Cung Phi)
// ==========================================

const CUNG_PHI_INFO: Record<
  number,
  {
    name: string;
    group: "Đông Tứ Mệnh" | "Tây Tứ Mệnh";
    element: string;
    goodDirs: Array<{ dir: string; meaning: string; desc: string }>;
    badDirs: Array<{ dir: string; meaning: string; desc: string }>;
  }
> = {
  1: {
    name: "Khảm",
    group: "Đông Tứ Mệnh",
    element: "Thủy",
    goodDirs: [
      { dir: "Đông Nam", meaning: "Sinh Khí", desc: "Thu hút tài lộc, danh tiếng, thăng tiến" },
      { dir: "Đông", meaning: "Thiên Y", desc: "Cải thiện sức khỏe, trường thọ" },
      { dir: "Nam", meaning: "Diên Niên", desc: "Củng cố tình cảm gia đình, hòa thuận" },
      { dir: "Bắc", meaning: "Phục Vị", desc: "Vững tâm lý, may mắn thi cử" },
    ],
    badDirs: [
      { dir: "Tây Nam", meaning: "Tuyệt Mệnh", desc: "Nên đặt nhà vệ sinh, kho chứa" },
      { dir: "Đông Bắc", meaning: "Ngũ Quỷ", desc: "Tọa bếp tại đây để trấn áp hung khí" },
      { dir: "Tây Bắc", meaning: "Lục Sát", desc: "Tránh đặt cửa chính, phòng ngủ" },
      { dir: "Tây", meaning: "Họa Hại", desc: "Hạn chế kê giường ngủ quay về hướng này" },
    ],
  },
  2: {
    name: "Khôn",
    group: "Tây Tứ Mệnh",
    element: "Thổ",
    goodDirs: [
      { dir: "Đông Bắc", meaning: "Sinh Khí", desc: "Thu hút tài lộc, phát đạt" },
      { dir: "Tây", meaning: "Thiên Y", desc: "Sức khỏe dồi dào, quý nhân giúp đỡ" },
      { dir: "Tây Bắc", meaning: "Diên Niên", desc: "Gia đạo bền vững, hòa khí" },
      { dir: "Tây Nam", meaning: "Phục Vị", desc: "Bình an, thuận lợi học hành" },
    ],
    badDirs: [
      { dir: "Bắc", meaning: "Tuyệt Mệnh", desc: "Tránh đặt cửa chính, bàn thờ" },
      { dir: "Đông Nam", meaning: "Ngũ Quỷ", desc: "Tọa bếp hướng về Tây Bắc / Đông Bắc" },
      { dir: "Nam", meaning: "Lục Sát", desc: "Tránh kê bàn làm việc" },
      { dir: "Đông", meaning: "Họa Hại", desc: "Nên hóa giải bằng cây xanh, phong thủy" },
    ],
  },
  3: {
    name: "Chấn",
    group: "Đông Tứ Mệnh",
    element: "Mộc",
    goodDirs: [
      { dir: "Nam", meaning: "Sinh Khí", desc: "Vượng tài, công danh rạng rỡ" },
      { dir: "Bắc", meaning: "Thiên Y", desc: "Sức khỏe tốt, gặp thầy gặp thuốc" },
      { dir: "Đông Nam", meaning: "Diên Niên", desc: "Hòa thuận, quan hệ xã giao tốt" },
      { dir: "Đông", meaning: "Phục Vị", desc: "Ổn định tinh thần, sự nghiệp vững" },
    ],
    badDirs: [
      { dir: "Tây", meaning: "Tuyệt Mệnh", desc: "Tránh mở cổng chính" },
      { dir: "Tây Bắc", meaning: "Ngũ Quỷ", desc: "Tọa hung hướng cát cho khu bếp" },
      { dir: "Đông Bắc", meaning: "Lục Sát", desc: "Hạn chế đặt phòng ngủ chính" },
      { dir: "Tây Nam", meaning: "Họa Hại", desc: "Nên đặt khu phụ" },
    ],
  },
  4: {
    name: "Tốn",
    group: "Đông Tứ Mệnh",
    element: "Mộc",
    goodDirs: [
      { dir: "Bắc", meaning: "Sinh Khí", desc: "Tài lộc dồi dào, thăng chức" },
      { dir: "Nam", meaning: "Thiên Y", desc: "Sức khỏe, an khang" },
      { dir: "Đông", meaning: "Diên Niên", desc: "Tình cảm gia đình gắn kết" },
      { dir: "Đông Nam", meaning: "Phục Vị", desc: "May mắn, vững vàng" },
    ],
    badDirs: [
      { dir: "Đông Bắc", meaning: "Tuyệt Mệnh", desc: "Tránh đặt cửa chính, bàn thờ" },
      { dir: "Tây Nam", meaning: "Ngũ Quỷ", desc: "Đặt bếp tọa Tây Nam nhìn về Bắc/Đông" },
      { dir: "Tây", meaning: "Lục Sát", desc: "Tránh kê đầu giường" },
      { dir: "Tây Bắc", meaning: "Họa Hại", desc: "Nên đặt kho hoặc nhà vệ sinh" },
    ],
  },
  6: {
    name: "Càn",
    group: "Tây Tứ Mệnh",
    element: "Kim",
    goodDirs: [
      { dir: "Tây", meaning: "Sinh Khí", desc: "Phú quý, công danh hiển đạt" },
      { dir: "Đông Bắc", meaning: "Thiên Y", desc: "Khỏe mạnh, ít ốm đau" },
      { dir: "Tây Nam", meaning: "Diên Niên", desc: "Gia đình hạnh phúc, bền lâu" },
      { dir: "Tây Bắc", meaning: "Phục Vị", desc: "Tăng cường năng lượng tích cực" },
    ],
    badDirs: [
      { dir: "Nam", meaning: "Tuyệt Mệnh", desc: "Tránh cửa chính" },
      { dir: "Đông", meaning: "Ngũ Quỷ", desc: "Tọa bếp hóa sát" },
      { dir: "Bắc", meaning: "Lục Sát", desc: "Hạn chế đặt phòng làm việc" },
      { dir: "Đông Nam", meaning: "Họa Hại", desc: "Đặt công trình phụ" },
    ],
  },
  7: {
    name: "Đoài",
    group: "Tây Tứ Mệnh",
    element: "Kim",
    goodDirs: [
      { dir: "Tây Bắc", meaning: "Sinh Khí", desc: "Tài lộc, danh vọng" },
      { dir: "Tây Nam", meaning: "Thiên Y", desc: "Sức khỏe, bình an" },
      { dir: "Đông Bắc", meaning: "Diên Niên", desc: "Hòa hợp nhân duyên" },
      { dir: "Tây", meaning: "Phục Vị", desc: "Tĩnh tâm, học tập tiến bộ" },
    ],
    badDirs: [
      { dir: "Đông", meaning: "Tuyệt Mệnh", desc: "Tránh hướng cửa chính" },
      { dir: "Nam", meaning: "Ngũ Quỷ", desc: "Tọa bếp tại đây nhìn về Tây Bắc" },
      { dir: "Đông Nam", meaning: "Lục Sát", desc: "Tránh đặt bàn thờ" },
      { dir: "Bắc", meaning: "Họa Hại", desc: "Đặt khu phụ trợ" },
    ],
  },
  8: {
    name: "Cấn",
    group: "Tây Tứ Mệnh",
    element: "Thổ",
    goodDirs: [
      { dir: "Tây Nam", meaning: "Sinh Khí", desc: "Thu hút tiền tài, vượng khí" },
      { dir: "Tây Bắc", meaning: "Thiên Y", desc: "Sức khỏe tốt, trường thọ" },
      { dir: "Tây", meaning: "Diên Niên", desc: "Gia đạo yên vui" },
      { dir: "Đông Bắc", meaning: "Phục Vị", desc: "Vững vàng, nhiều may mắn" },
    ],
    badDirs: [
      { dir: "Đông Nam", meaning: "Tuyệt Mệnh", desc: "Tránh mở cửa chính" },
      { dir: "Bắc", meaning: "Ngũ Quỷ", desc: "Tọa bếp hướng về Tây Nam / Tây" },
      { dir: "Đông", meaning: "Lục Sát", desc: "Tránh kê bàn làm việc" },
      { dir: "Nam", meaning: "Họa Hại", desc: "Bố trí nhà vệ sinh, kho" },
    ],
  },
  9: {
    name: "Ly",
    group: "Đông Tứ Mệnh",
    element: "Hỏa",
    goodDirs: [
      { dir: "Đông", meaning: "Sinh Khí", desc: "Thăng tiến, tài lộc hanh thông" },
      { dir: "Đông Nam", meaning: "Thiên Y", desc: "Sức khỏe, phúc lộc" },
      { dir: "Bắc", meaning: "Diên Niên", desc: "Hòa thuận, bền chặt" },
      { dir: "Nam", meaning: "Phục Vị", desc: "Củng cố tinh thần, học hành" },
    ],
    badDirs: [
      { dir: "Tây Bắc", meaning: "Tuyệt Mệnh", desc: "Tránh cửa chính, bàn thờ" },
      { dir: "Tây", meaning: "Ngũ Quỷ", desc: "Tọa bếp hướng về Đông / Đông Nam" },
      { dir: "Tây Nam", meaning: "Lục Sát", desc: "Tránh đặt giường ngủ" },
      { dir: "Đông Bắc", meaning: "Họa Hại", desc: "Bố trí công trình phụ" },
    ],
  },
};

export function getBatTrach(birthYear: number, gender: string) {
  const digitsSum = String(birthYear)
    .split("")
    .reduce((acc, d) => acc + Number(d), 0);
  let rem = digitsSum % 9;
  if (rem === 0) rem = 9;

  let quai: number;
  if (gender === "FEMALE") {
    quai = ((rem + 4) % 9) || 9;
    if (birthYear >= 2000) quai = ((rem + 5) % 9) || 9;
    if (quai === 5) quai = 8;
  } else {
    quai = 11 - rem;
    if (birthYear >= 2000) quai = 10 - rem;
    quai = ((quai - 1) % 9 + 9) % 9 + 1;
    if (quai === 5) quai = 2;
  }

  const info = CUNG_PHI_INFO[quai] ?? CUNG_PHI_INFO[9];
  const cc = getCanChiYear(birthYear);

  return {
    birthYear,
    gender: gender === "FEMALE" ? "Nữ Mạng" : "Nam Mạng",
    canChi: cc.name,
    napAm: cc.napAm,
    cungPhi: info.name,
    group: info.group,
    element: info.element,
    goodDirs: info.goodDirs,
    badDirs: info.badDirs,
    kitchenAdvice: `Theo nguyên tắc "Tọa Hung Hướng Cát", gia chủ cung ${info.name} (${info.group}) nên đặt bếp tọa tại ${info.badDirs[1].dir} (${info.badDirs[1].meaning}) hoặc ${info.badDirs[3].dir} (${info.badDirs[3].meaning}) và quay mặt bếp về hướng ${info.goodDirs[0].dir} (${info.goodDirs[0].meaning}) hoặc ${info.goodDirs[1].dir} (${info.goodDirs[1].meaning}).`,
  };
}

// ==========================================
// THƯỚC LỖ BAN 3 LOẠI (52.2cm, 42.9cm, 38.8cm)
// ==========================================

const LOBAN_522 = [
  { name: "Quý Nhân", isGood: true, subs: ["Quyền Lộc", "Trung Tín", "Tác Quan", "Phát Đạt", "Thông Minh"] },
  { name: "Hiểm Họa", isGood: false, subs: ["Án Thành", "Hỗn Nhân", "Thất Hiếu", "Tai Họa", "Thường Bệnh"] },
  { name: "Thiên Tai", isGood: false, subs: ["Hoàn Tử", "Quan Tài", "Thân Tàn", "Thất Tài", "Hệ Quả"] },
  { name: "Thiên Tài", isGood: true, subs: ["Thi Thơ", "Văn Học", "Thanh Quý", "Tác Lộc", "Thiên Lộc"] },
  { name: "Nhân Lộc", isGood: true, subs: ["Trí Tồn", "Phú Quý", "Tiến Bửu", "Thập Thiện", "Văn Chương"] },
  { name: "Cô Độc", isGood: false, subs: ["Bạc Nghịch", "Vô Vọng", "Ly Tán", "Tửu Thục", "Dâm Dục"] },
  { name: "Thiên Tặc", isGood: false, subs: ["Phong Bệnh", "Chiêu Ôn", "Ôn Tài", "Ngục Tù", "Quang Tài"] },
  { name: "Tể Tướng", isGood: true, subs: ["Đại Tài", "Thi Thơ", "Hoạch Tài", "Hiếu Tử", "Quý Nhân"] },
];

const LOBAN_429 = [
  { name: "Tài", isGood: true, subs: ["Tài Đức", "Báo Khố", "Lục Hợp", "Nghênh Phúc"] },
  { name: "Bệnh", isGood: false, subs: ["Thoái Tài", "Công Sự", "Lao Chấp", "Cô Quả"] },
  { name: "Ly", isGood: false, subs: ["Trưởng Khố", "Kiếp Tài", "Quan Quỷ", "Thất Thoát"] },
  { name: "Nghĩa", isGood: true, subs: ["Thêm Đinh", "Ích Lợi", "Quý Tử", "Đại Cát"] },
  { name: "Quan", isGood: true, subs: ["Thuận Khoa", "Hoành Tài", "Tiến Ích", "Phú Quý"] },
  { name: "Kiếp", isGood: false, subs: ["Tử Biệt", "Thoái Khẩu", "Ly Hương", "Tài Thất"] },
  { name: "Hại", isGood: false, subs: ["Tai Chí", "Tử Tuyệt", "Bệnh Lâm", "Khẩu Thiệt"] },
  { name: "Bản", isGood: true, subs: ["Tài Chí", "Đăng Khoa", "Tiến Bảo", "Hưng Vượng"] },
];

const LOBAN_388 = [
  { name: "Đinh", isGood: true, subs: ["Phúc Tinh", "Cập Đệ", "Tài Vượng", "Đăng Khoa"] },
  { name: "Hại", isGood: false, subs: ["Khẩu Thiệt", "Lâm Bệnh", "Tử Tuyệt", "Tai Chí"] },
  { name: "Vượng", isGood: true, subs: ["Thiên Đức", "Hỷ Sự", "Tiến Bảo", "Nạp Phúc"] },
  { name: "Khổ", isGood: false, subs: ["Thất Thoát", "Quan Quỷ", "Kiếp Tài", "Vô Tự"] },
  { name: "Nghĩa", isGood: true, subs: ["Đại Cát", "Tài Vượng", "Ích Lợi", "Thiên Khố"] },
  { name: "Quan", isGood: true, subs: ["Phú Quý", "Tiến Bảo", "Tài Lộc", "Thuận Khoa"] },
  { name: "Tử", isGood: false, subs: ["Ly Hương", "Tử Biệt", "Thoái Đinh", "Thất Tài"] },
  { name: "Hưng", isGood: true, subs: ["Đăng Khoa", "Quý Tử", "Thêm Đinh", "Hưng Vượng"] },
  { name: "Thất", isGood: false, subs: ["Cô Quả", "Lao Chấp", "Công Sự", "Thoái Tài"] },
  { name: "Tài", isGood: true, subs: ["Nghênh Phúc", "Lục Hợp", "Tiến Bảo", "Tài Đức"] },
];

function evalRuler(
  mm: number,
  cycleMm: number,
  table: Array<{ name: string; isGood: boolean; subs: string[] }>
) {
  const pos = ((mm % cycleMm) + cycleMm) % cycleMm;
  const cungLen = cycleMm / table.length;
  const cungIdx = Math.min(table.length - 1, Math.floor(pos / cungLen));
  const cung = table[cungIdx];
  const subLen = cungLen / cung.subs.length;
  const subIdx = Math.min(cung.subs.length - 1, Math.floor((pos - cungIdx * cungLen) / subLen));
  return {
    cung: cung.name,
    subCung: cung.subs[subIdx],
    isGood: cung.isGood,
  };
}

export function evaluateLoBan(mm: number) {
  const safeMm = Math.max(1, Math.min(20000, Math.round(mm)));
  return {
    mm: safeMm,
    cm: Number((safeMm / 10).toFixed(1)),
    rulers: {
      thongThuy522: {
        label: "Thước Lỗ Ban 52.2 cm",
        usage: "Thông thủy (cửa chính, cửa sổ, giếng trời, khoảng thông gió)",
        ...evalRuler(safeMm, 522, LOBAN_522),
      },
      duongTrach429: {
        label: "Thước Lỗ Ban 42.9 cm",
        usage: "Dương trạch (bếp, bậc tam cấp, bàn ghế, giường tủ)",
        ...evalRuler(safeMm, 429, LOBAN_429),
      },
      amPhan388: {
        label: "Thước Lỗ Ban 38.8 cm",
        usage: "Âm phần & Đồ thờ (bàn thờ gia tiên, tủ thờ, khung ảnh, mộ phần)",
        ...evalRuler(safeMm, 388, LOBAN_388),
      },
    },
  };
}
