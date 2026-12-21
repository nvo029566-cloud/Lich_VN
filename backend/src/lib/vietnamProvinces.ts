export interface VietnamProvince {
  id: string;
  name: string;
  region: "Miền Bắc" | "Miền Trung" | "Tây Nguyên" | "Miền Nam";
  lat: number;
  lon: number;
}

// Đầy đủ 63 Tỉnh / Thành phố trực thuộc Trung ương của Việt Nam (tọa độ trung tâm chuẩn)
export const VIETNAM_63_PROVINCES: VietnamProvince[] = [
  // 5 Thành phố trực thuộc Trung ương
  { id: "ha-noi", name: "Hà Nội", region: "Miền Bắc", lat: 21.0285, lon: 105.8542 },
  { id: "tp-hcm", name: "TP. Hồ Chí Minh", region: "Miền Nam", lat: 10.7769, lon: 106.7009 },
  { id: "da-nang", name: "Đà Nẵng", region: "Miền Trung", lat: 16.0544, lon: 108.2022 },
  { id: "hai-phong", name: "Hải Phòng", region: "Miền Bắc", lat: 20.8449, lon: 106.6881 },
  { id: "can-tho", name: "Cần Thơ", region: "Miền Nam", lat: 10.0452, lon: 105.7469 },

  // 58 Tỉnh (sắp xếp theo bảng chữ cái A -> Y)
  { id: "an-giang", name: "An Giang", region: "Miền Nam", lat: 10.3864, lon: 105.4352 },
  { id: "ba-ria-vung-tau", name: "Bà Rịa – Vũng Tàu", region: "Miền Nam", lat: 10.4114, lon: 107.1362 },
  { id: "bac-giang", name: "Bắc Giang", region: "Miền Bắc", lat: 21.2731, lon: 106.1946 },
  { id: "bac-kan", name: "Bắc Kạn", region: "Miền Bắc", lat: 22.147, lon: 105.8348 },
  { id: "bac-lieu", name: "Bạc Liêu", region: "Miền Nam", lat: 9.294, lon: 105.7216 },
  { id: "bac-ninh", name: "Bắc Ninh", region: "Miền Bắc", lat: 21.1861, lon: 106.0763 },
  { id: "ben-tre", name: "Bến Tre", region: "Miền Nam", lat: 10.2434, lon: 106.3756 },
  { id: "binh-dinh", name: "Bình Định (Quy Nhơn)", region: "Miền Trung", lat: 13.783, lon: 109.2197 },
  { id: "binh-duong", name: "Bình Dương", region: "Miền Nam", lat: 10.9804, lon: 106.6519 },
  { id: "binh-phuoc", name: "Bình Phước", region: "Miền Nam", lat: 11.535, lon: 106.8935 },
  { id: "binh-thuan", name: "Bình Thuận (Phan Thiết)", region: "Miền Trung", lat: 10.9289, lon: 108.1021 },
  { id: "ca-mau", name: "Cà Mau", region: "Miền Nam", lat: 9.1768, lon: 105.1524 },
  { id: "cao-bang", name: "Cao Bằng", region: "Miền Bắc", lat: 22.6657, lon: 106.2579 },
  { id: "dak-lak", name: "Đắk Lắk (Buôn Ma Thuột)", region: "Tây Nguyên", lat: 12.6667, lon: 108.05 },
  { id: "dak-nong", name: "Đắk Nông", region: "Tây Nguyên", lat: 12.0042, lon: 107.6907 },
  { id: "dien-bien", name: "Điện Biên", region: "Miền Bắc", lat: 21.386, lon: 103.023 },
  { id: "dong-nai", name: "Đồng Nai (Biên Hòa)", region: "Miền Nam", lat: 10.9574, lon: 106.8427 },
  { id: "dong-thap", name: "Đồng Tháp", region: "Miền Nam", lat: 10.4573, lon: 105.6325 },
  { id: "gia-lai", name: "Gia Lai (Pleiku)", region: "Tây Nguyên", lat: 13.9833, lon: 108.0 },
  { id: "ha-giang", name: "Hà Giang", region: "Miền Bắc", lat: 22.8233, lon: 104.9836 },
  { id: "ha-nam", name: "Hà Nam", region: "Miền Bắc", lat: 20.5411, lon: 105.9229 },
  { id: "ha-tinh", name: "Hà Tĩnh", region: "Miền Trung", lat: 18.3428, lon: 105.9057 },
  { id: "hai-duong", name: "Hải Dương", region: "Miền Bắc", lat: 20.9373, lon: 106.3146 },
  { id: "hau-giang", name: "Hậu Giang", region: "Miền Nam", lat: 9.7845, lon: 105.4701 },
  { id: "hoa-binh", name: "Hòa Bình", region: "Miền Bắc", lat: 20.8133, lon: 105.3383 },
  { id: "hung-yen", name: "Hưng Yên", region: "Miền Bắc", lat: 20.6464, lon: 106.0511 },
  { id: "khanh-hoa", name: "Khánh Hòa (Nha Trang)", region: "Miền Trung", lat: 12.2388, lon: 109.1967 },
  { id: "kien-giang", name: "Kiên Giang (Rạch Giá / Phú Quốc)", region: "Miền Nam", lat: 10.0125, lon: 105.0809 },
  { id: "kon-tum", name: "Kon Tum", region: "Tây Nguyên", lat: 14.3545, lon: 108.0076 },
  { id: "lai-chau", name: "Lai Châu", region: "Miền Bắc", lat: 22.3964, lon: 103.4582 },
  { id: "lam-dong", name: "Lâm Đồng (Đà Lạt)", region: "Tây Nguyên", lat: 11.9404, lon: 108.4583 },
  { id: "lang-son", name: "Lạng Sơn", region: "Miền Bắc", lat: 21.8537, lon: 106.7615 },
  { id: "lao-cai", name: "Lào Cai (Sa Pa)", region: "Miền Bắc", lat: 22.4856, lon: 103.9707 },
  { id: "long-an", name: "Long An", region: "Miền Nam", lat: 10.5359, lon: 106.4137 },
  { id: "nam-dinh", name: "Nam Định", region: "Miền Bắc", lat: 20.4388, lon: 106.1621 },
  { id: "nghe-an", name: "Nghệ An (Vinh)", region: "Miền Trung", lat: 18.6796, lon: 105.6813 },
  { id: "ninh-binh", name: "Ninh Bình", region: "Miền Bắc", lat: 20.2506, lon: 105.9745 },
  { id: "ninh-thuan", name: "Ninh Thuận", region: "Miền Trung", lat: 11.5643, lon: 108.9886 },
  { id: "phu-tho", name: "Phú Thọ", region: "Miền Bắc", lat: 21.3227, lon: 105.402 },
  { id: "phu-yen", name: "Phú Yên (Tuy Hòa)", region: "Miền Trung", lat: 13.0955, lon: 109.3209 },
  { id: "quang-binh", name: "Quảng Bình (Đồng Hới)", region: "Miền Trung", lat: 17.4689, lon: 106.6223 },
  { id: "quang-nam", name: "Quảng Nam (Hội An)", region: "Miền Trung", lat: 15.5736, lon: 108.474 },
  { id: "quang-ngai", name: "Quảng Ngãi", region: "Miền Trung", lat: 15.1214, lon: 108.8044 },
  { id: "quang-ninh", name: "Quảng Ninh (Hạ Long)", region: "Miền Bắc", lat: 20.9599, lon: 107.0425 },
  { id: "quang-tri", name: "Quảng Trị", region: "Miền Trung", lat: 16.8163, lon: 107.1003 },
  { id: "soc-trang", name: "Sóc Trăng", region: "Miền Nam", lat: 9.6037, lon: 105.98 },
  { id: "son-la", name: "Sơn La", region: "Miền Bắc", lat: 21.3256, lon: 103.9188 },
  { id: "tay-ninh", name: "Tây Ninh", region: "Miền Nam", lat: 11.3107, lon: 106.0983 },
  { id: "thai-binh", name: "Thái Bình", region: "Miền Bắc", lat: 20.4463, lon: 106.3366 },
  { id: "thai-nguyen", name: "Thái Nguyên", region: "Miền Bắc", lat: 21.5942, lon: 105.8482 },
  { id: "thanh-hoa", name: "Thanh Hóa", region: "Miền Trung", lat: 19.8067, lon: 105.7852 },
  { id: "thua-thien-hue", name: "Thừa Thiên Huế", region: "Miền Trung", lat: 16.4637, lon: 107.5909 },
  { id: "tien-giang", name: "Tiền Giang (Mỹ Tho)", region: "Miền Nam", lat: 10.36, lon: 106.36 },
  { id: "tra-vinh", name: "Trà Vinh", region: "Miền Nam", lat: 9.9347, lon: 106.3453 },
  { id: "tuyen-quang", name: "Tuyên Quang", region: "Miền Bắc", lat: 21.8236, lon: 105.2142 },
  { id: "vinh-long", name: "Vĩnh Long", region: "Miền Nam", lat: 10.2537, lon: 105.9722 },
  { id: "vinh-phuc", name: "Vĩnh Phúc", region: "Miền Bắc", lat: 21.3089, lon: 105.6049 },
  { id: "yen-bai", name: "Yên Bái", region: "Miền Bắc", lat: 21.7229, lon: 104.9113 },
];

export const PROVINCE_BY_ID: Record<string, VietnamProvince> = Object.fromEntries(
  VIETNAM_63_PROVINCES.map((p) => [p.id, p])
);

export function findNearestProvince(lat: number, lon: number): VietnamProvince {
  let best = VIETNAM_63_PROVINCES[0];
  let bestDist = Infinity;
  for (const p of VIETNAM_63_PROVINCES) {
    const dLat = p.lat - lat;
    const dLon = p.lon - lon;
    const distSq = dLat * dLat + dLon * dLon;
    if (distSq < bestDist) {
      bestDist = distSq;
      best = p;
    }
  }
  return best;
}
