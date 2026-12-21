import {
  convertLunar2Solar,
  convertSolar2Lunar,
  getCanChiYear,
  getFullDayInfo,
  jdFromDate,
} from "./engine/lunar";
import {
  EVENT_CATEGORIES,
  evaluateAuspiciousDay,
  evaluateLoBan,
  getBatTrach,
  getDailyHoroscope,
  getTopDatesInMonth,
  getUpcomingBestDates,
  getYearlyHoroscope,
} from "./engine/fengshui";
import {
  WESTERN_ZODIACS,
  calculateBiorhythm,
  calculateThoMai,
  drawFortuneStick,
  drawTarot,
  evaluateCoupleAndChild,
  getFengShuiItems,
  getKinshipLookup,
  getLifetimeHoroscope,
  getXongDatList,
  suggestBabyNames,
} from "./engine/utilities";
import {
  VIETNAM_63_PROVINCES,
  PROVINCE_BY_ID,
  findNearestProvince,
} from "./engine/vietnamProvinces";

const pad2 = (n: number) => String(n).padStart(2, "0");

const STORAGE_PROFILE = "lv_standalone_profile";
const STORAGE_NOTES = "lv_standalone_notes";
const STORAGE_LEDGER = "lv_standalone_ledger";
const STORAGE_WEATHER_CACHE = "lv_standalone_weather_cache";

interface StoredProfile {
  id: string;
  ownerName: string;
  spouseName: string;
  birthYear: number;
  gender: "MALE" | "FEMALE";
  region: "BAC" | "TRUNG" | "NAM";
  roleInFamily: string;
  address: string;
  uiSkin: "traditional" | "youth-jade" | "royal-hue";
  fontScale: number;
}

interface StoredNote {
  id: string;
  title: string;
  content: string;
  category: string;
  dateType: "SOLAR" | "LUNAR";
  solarDate: string;
  lunarDay: number | null;
  lunarMonth: number | null;
  isRecurring: boolean;
  priority: "NORMAL" | "HIGH";
  completed: boolean;
  createdAt: string;
}

interface StoredLedger {
  id: string;
  eventType: "CUOI_HOI" | "TANG_LE" | "LI_XI" | "TAN_GIA";
  direction: "GIVEN" | "RECEIVED";
  personName: string;
  relation: string;
  amount: number;
  eventDate: string;
  eventTitle: string;
  returned: boolean;
  notes: string;
  createdAt: string;
}

const DEFAULT_PROFILE: StoredProfile = {
  id: "local-profile",
  ownerName: "Nguyễn Văn An",
  spouseName: "",
  birthYear: 2005,
  gender: "MALE",
  region: "BAC",
  roleInFamily: "Gia Chủ",
  address: "Cầu Giấy, Hà Nội",
  uiSkin: "traditional",
  fontScale: 1.0,
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function parseDateParam(dateStr?: string | null): { year: number; month: number; day: number } {
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [y, m, d] = dateStr.split("-").map(Number);
    if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { year: y, month: m, day: d };
    }
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

function nthWeekdayOfMonth(year: number, month: number, weekday: number, nth: number): string {
  let count = 0;
  for (let d = 1; d <= 31; d++) {
    const dt = new Date(year, month - 1, d);
    if (dt.getMonth() !== month - 1) break;
    if (dt.getDay() === weekday) {
      count++;
      if (count === nth) return `${year}-${pad2(month)}-${pad2(d)}`;
    }
  }
  return `${year}-${pad2(month)}-01`;
}

function getNationalHolidays(year: number) {
  const items: [number, number, string][] = [
    [1, 1, "Tết Dương Lịch"],
    [9, 1, "Ngày Học Sinh – Sinh Viên Việt Nam"],
    [3, 2, "Ngày Thành Lập Đảng Cộng Sản Việt Nam"],
    [27, 2, "Ngày Thầy Thuốc Việt Nam"],
    [8, 3, "Ngày Quốc Tế Phụ Nữ"],
    [26, 3, "Ngày Thành Lập Đoàn TNCS Hồ Chí Minh"],
    [21, 4, "Ngày Sách & Văn Hóa Đọc Việt Nam"],
    [30, 4, "Ngày Giải Phóng Miền Nam, Thống Nhất Đất Nước"],
    [1, 5, "Ngày Quốc Tế Lao Động"],
    [7, 5, "Ngày Chiến Thắng Điện Biên Phủ"],
    [19, 5, "Ngày Sinh Chủ Tịch Hồ Chí Minh"],
    [1, 6, "Ngày Quốc Tế Thiếu Nhi"],
    [21, 6, "Ngày Báo Chí Cách Mạng Việt Nam"],
    [28, 6, "Ngày Gia Đình Việt Nam"],
    [27, 7, "Ngày Thương Binh – Liệt Sĩ"],
    [19, 8, "Ngày Cách Mạng Tháng Tám Thành Công"],
    [2, 9, "Ngày Quốc Khánh Nước CHXHCN Việt Nam"],
    [10, 10, "Ngày Giải Phóng Thủ Đô Hà Nội"],
    [13, 10, "Ngày Doanh Nhân Việt Nam"],
    [20, 10, "Ngày Phụ Nữ Việt Nam"],
    [20, 11, "Ngày Nhà Giáo Việt Nam"],
    [22, 12, "Ngày Thành Lập Quân Đội Nhân Dân Việt Nam"],
  ];
  return items.map(([d, m, title]) => ({
    solarDate: `${year}-${pad2(m)}-${pad2(d)}`,
    title,
    category: "Ngày lễ VN",
    dateType: "SOLAR" as const,
    lunarDay: null as number | null,
    lunarMonth: null as number | null,
  }));
}

function getTraditionalLunarHolidays(year: number) {
  const lunarItems: [number, number, string][] = [
    [1, 1, "Mùng 1 Tết Nguyên Đán"],
    [2, 1, "Mùng 2 Tết Nguyên Đán"],
    [3, 1, "Mùng 3 Tết Nguyên Đán"],
    [15, 1, "Tết Nguyên Tiêu (Rằm Tháng Giêng)"],
    [3, 3, "Tết Hàn Thực (Bánh Trôi – Bánh Chay)"],
    [10, 3, "Giỗ Tổ Hùng Vương (10/3 ÂL)"],
    [15, 4, "Lễ Phật Đản (15/4 ÂL)"],
    [5, 5, "Tết Đoan Ngọ (5/5 ÂL)"],
    [15, 7, "Lễ Vu Lan Báo Hiếu (Rằm Tháng 7)"],
    [15, 8, "Tết Trung Thu (Rằm Tháng 8)"],
  ];
  const out: Array<{
    solarDate: string;
    title: string;
    category: string;
    dateType: "LUNAR";
    lunarDay: number;
    lunarMonth: number;
  }> = [];
  for (const [ld, lm, title] of lunarItems) {
    const conv = convertLunar2Solar(ld, lm, year, false);
    if (conv.year > 0) {
      out.push({
        solarDate: `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}`,
        title,
        category: "Lễ Tết ÂL",
        dateType: "LUNAR",
        lunarDay: ld,
        lunarMonth: lm,
      });
    }
  }
  return out;
}

function getInternationalHolidays(year: number) {
  return [
    { solarDate: `${year}-02-14`, title: "Lễ Tình Nhân (Valentine)" },
    { solarDate: `${year}-03-20`, title: "Ngày Quốc Tế Hạnh Phúc" },
    { solarDate: `${year}-04-01`, title: "Ngày Cá Tháng Tư" },
    { solarDate: nthWeekdayOfMonth(year, 5, 0, 2), title: "Ngày Của Mẹ (Mother's Day)" },
    { solarDate: nthWeekdayOfMonth(year, 6, 0, 3), title: "Ngày Của Cha (Father's Day)" },
    { solarDate: `${year}-10-31`, title: "Lễ Hội Hóa Trang (Halloween)" },
    { solarDate: nthWeekdayOfMonth(year, 11, 4, 4), title: "Lễ Tạ Ơn (Thanksgiving)" },
    { solarDate: `${year}-12-24`, title: "Đêm Giáng Sinh (Christmas Eve)" },
    { solarDate: `${year}-12-25`, title: "Lễ Giáng Sinh (Noel)" },
  ].map((item) => ({
    ...item,
    category: "Lễ Quốc tế",
    dateType: "SOLAR" as const,
    lunarDay: null as number | null,
    lunarMonth: null as number | null,
  }));
}

function parseIcsEvents(icsText: string) {
  const unfolded = icsText.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
  const blocks = unfolded.split("BEGIN:VEVENT").slice(1);
  const events: Array<{ solarDate: string; title: string; content: string }> = [];
  for (const block of blocks) {
    const dtMatch = block.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})/);
    const sumMatch = block.match(/SUMMARY[^:]*:([^\r\n]+)/);
    if (!dtMatch || !sumMatch) continue;
    const descMatch = block.match(/DESCRIPTION[^:]*:([^\r\n]+)/);
    events.push({
      solarDate: `${dtMatch[1]}-${dtMatch[2]}-${dtMatch[3]}`,
      title: sumMatch[1].replace(/\\,/g, ",").replace(/\\n/g, " ").trim(),
      content: descMatch ? descMatch[1].replace(/\\,/g, ",").replace(/\\n/g, "\n").trim() : "",
    });
  }
  return events;
}

const LEGACY_REGION_MAP: Record<string, string> = {
  BAC: "ha-noi",
  TRUNG: "da-nang",
  NAM: "tp-hcm",
  hanoi: "ha-noi",
  hcm: "tp-hcm",
  danang: "da-nang",
};

function decodeWmoWeather(code: number, isDay = 1): { desc: string; icon: string } {
  if (code === 0) return { desc: isDay ? "Trời quang nắng đẹp" : "Trời quang, ít mây", icon: isDay ? "☀️" : "🌙" };
  if (code <= 2) return { desc: isDay ? "Ít mây, nắng nhẹ" : "Ít mây, mát mẻ", icon: isDay ? "⛅" : "☁️" };
  if (code === 3) return { desc: "Nhiều mây, âm u", icon: "☁️" };
  if (code <= 48) return { desc: "Sương mù nhẹ", icon: "🌫️" };
  if (code <= 55) return { desc: "Mưa phùn lất phất", icon: "🌦️" };
  if (code <= 65) return { desc: "Mưa rào nhẹ", icon: "🌧️" };
  if (code <= 82) return { desc: "Mưa rào rải rác", icon: "🌧️" };
  return { desc: "Mưa dông kèm sấm sét", icon: "⛈️" };
}

function windDirLabel(deg: number): string {
  const dirs = ["Gió Bắc", "Gió Đông Bắc", "Gió Đông", "Gió Đông Nam", "Gió Nam", "Gió Tây Nam", "Gió Tây", "Gió Tây Bắc"];
  return dirs[Math.round((deg % 360) / 45) % 8];
}

function uvLevelLabel(uv: number): string {
  if (uv < 3) return "Thấp";
  if (uv < 6) return "Trung bình";
  if (uv < 8) return "Cao";
  return "Rất cao";
}

async function reverseGeocodeVietnam(lat: number, lon: number): Promise<string> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=vi&zoom=14`;
    const resp = await fetch(url, { signal: AbortSignal.timeout(3500) });
    if (resp.ok) {
      const data = (await resp.json()) as {
        address?: {
          suburb?: string;
          city_district?: string;
          district?: string;
          county?: string;
          town?: string;
          city?: string;
          state?: string;
        };
      };
      const a = data.address;
      if (a) {
        const sub = a.city_district || a.suburb || a.district || a.county || a.town;
        const main = a.city || a.state;
        const clean = (s?: string) =>
          s ? s.replace(/^(Quận|Huyện|Thành phố|Tỉnh)\s+/i, "").trim() : "";
        const subClean = clean(sub);
        const mainClean = clean(main);
        if (subClean && mainClean && subClean.toLowerCase() !== mainClean.toLowerCase()) {
          return `${subClean}, ${mainClean}`;
        }
        if (mainClean) return mainClean;
        if (subClean) return subClean;
      }
    }
  } catch {
    // fallback below
  }
  return findNearestProvince(lat, lon).name;
}

async function fetchDirectWeather(params: URLSearchParams): Promise<unknown> {
  const cityParam = (params.get("city") || "").trim();
  const region = (params.get("region") || "BAC").toUpperCase();
  const customLat = Number(params.get("lat"));
  const customLon = Number(params.get("lon"));
  const customLabel = (params.get("label") || "").trim();

  const mappedId = LEGACY_REGION_MAP[cityParam] || cityParam || LEGACY_REGION_MAP[region] || "ha-noi";
  const isGps = Boolean(
    params.get("lat") !== null &&
      params.get("lon") !== null &&
      Number.isFinite(customLat) &&
      Number.isFinite(customLon) &&
      (customLat !== 0 || customLon !== 0)
  );

  const baseProvince = isGps
    ? findNearestProvince(customLat, customLon)
    : PROVINCE_BY_ID[mappedId] || PROVINCE_BY_ID["ha-noi"];

  const lat = isGps ? Number(customLat.toFixed(5)) : baseProvince.lat;
  const lon = isGps ? Number(customLon.toFixed(5)) : baseProvince.lon;
  const cityName = isGps
    ? customLabel || (await reverseGeocodeVietnam(lat, lon))
    : baseProvince.name;

  const now = new Date();
  const todayInfo = getFullDayInfo(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const todayLunar = {
    label: `${todayInfo.lunar.day}/${todayInfo.lunar.month} (${todayInfo.lunar.dayName})`,
    tietKhiName: todayInfo.tietKhi.name,
    tietKhiDesc: todayInfo.tietKhi.desc,
    tietKhiAdvice: todayInfo.tietKhi.advice,
  };

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day` +
      `&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m,wind_direction_10m,uv_index,is_day` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,sunrise,sunset,precipitation_probability_max,uv_index_max,wind_speed_10m_max,wind_direction_10m_dominant` +
      `&models=best_match&timezone=Asia%2FBangkok&forecast_days=7`;

    const resp = await fetch(url, { signal: AbortSignal.timeout(7000) });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const json = (await resp.json()) as {
      current?: {
        time?: string;
        temperature_2m?: number;
        apparent_temperature?: number;
        relative_humidity_2m?: number;
        weather_code?: number;
        wind_speed_10m?: number;
        wind_direction_10m?: number;
        is_day?: number;
      };
      hourly?: {
        time?: string[];
        temperature_2m?: number[];
        apparent_temperature?: number[];
        relative_humidity_2m?: number[];
        precipitation_probability?: number[];
        weather_code?: number[];
        wind_speed_10m?: number[];
        wind_direction_10m?: number[];
        uv_index?: number[];
        is_day?: number[];
      };
      daily?: {
        time?: string[];
        weather_code?: number[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        apparent_temperature_max?: number[];
        sunrise?: string[];
        sunset?: string[];
        precipitation_probability_max?: number[];
        uv_index_max?: number[];
        wind_speed_10m_max?: number[];
        wind_direction_10m_dominant?: number[];
      };
    };

    const temp = Math.round(json.current?.temperature_2m ?? 22);
    const feelsLike = Math.round(json.current?.apparent_temperature ?? temp);
    const humidity = Math.round(json.current?.relative_humidity_2m ?? 75);
    const wind = Math.round(json.current?.wind_speed_10m ?? 9);
    const windDir = windDirLabel(json.current?.wind_direction_10m ?? 0);
    const isDayNow = json.current?.is_day ?? 1;
    const curWmo = decodeWmoWeather(json.current?.weather_code ?? 1, isDayNow);
    const observedAt = json.current?.time ? json.current.time.slice(11, 16) : "";

    const hTimes = json.hourly?.time || [];
    const curHourPrefix = json.current?.time
      ? json.current.time.slice(0, 13)
      : `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}T${pad2(now.getHours())}`;
    let startIdx = hTimes.findIndex((t) => t.startsWith(curHourPrefix));
    if (startIdx < 0) startIdx = 0;

    const uvIndex = Number(
      (json.hourly?.uv_index?.[startIdx] ?? json.daily?.uv_index_max?.[0] ?? 0).toFixed(1)
    );
    const rainProb = Math.round(
      json.hourly?.precipitation_probability?.[startIdx] ??
        json.daily?.precipitation_probability_max?.[0] ??
        0
    );
    const sunrise = (json.daily?.sunrise?.[0] || "06:20").slice(-5);
    const sunset = (json.daily?.sunset?.[0] || "17:25").slice(-5);
    const minTemp = Math.round(json.daily?.temperature_2m_min?.[0] ?? temp - 3);
    const maxTemp = Math.round(json.daily?.temperature_2m_max?.[0] ?? temp + 3);
    const currentHourIndex = json.current?.time
      ? Math.max(0, Math.min(23, Number(json.current.time.slice(11, 13)) || 0))
      : now.getHours();

    const buildHourlyItem = (idx: number, useCurrentNow = false) => {
      const tStr = hTimes[idx] || "";
      const hh = tStr.slice(11, 16) || "00:00";
      const isDayH = json.hourly?.is_day?.[idx] ?? 1;
      const w = decodeWmoWeather(json.hourly?.weather_code?.[idx] ?? 1, isDayH);
      const tVal = Math.round(json.hourly?.temperature_2m?.[idx] ?? temp);
      return {
        hourLabel: hh,
        isNow: useCurrentNow,
        temp: useCurrentNow ? temp : tVal,
        feelsLike: useCurrentNow ? feelsLike : Math.round(json.hourly?.apparent_temperature?.[idx] ?? tVal),
        humidity: useCurrentNow ? humidity : Math.round(json.hourly?.relative_humidity_2m?.[idx] ?? humidity),
        wind: useCurrentNow ? wind : Math.round(json.hourly?.wind_speed_10m?.[idx] ?? wind),
        windDir: useCurrentNow ? windDir : windDirLabel(json.hourly?.wind_direction_10m?.[idx] ?? 0),
        uvIndex: Number((json.hourly?.uv_index?.[idx] ?? 0).toFixed(1)),
        rainProb: Math.round(json.hourly?.precipitation_probability?.[idx] ?? 0),
        icon: useCurrentNow ? curWmo.icon : w.icon,
        desc: useCurrentNow ? curWmo.desc : w.desc,
      };
    };

    const dTimes = json.daily?.time || [];
    const daily = dTimes.slice(0, 7).map((dateStr, i) => {
      const [y, m, d] = dateStr.split("-").map(Number);
      const dayInfo = getFullDayInfo(y, m, d);
      const w = decodeWmoWeather(json.daily?.weather_code?.[i] ?? 1, 1);
      const dayTitle =
        i === 0
          ? `Hôm nay (${pad2(d)}/${pad2(m)})`
          : i === 1
          ? `Ngày mai (${pad2(d)}/${pad2(m)})`
          : `${dayInfo.solar.weekdayName} (${pad2(d)}/${pad2(m)})`;

      const baseH = i * 24;
      const pickPeriod = (label: string, hr: number) => {
        const hi = baseH + hr;
        const isDayP = hr >= 6 && hr <= 18 ? 1 : 0;
        const pw = decodeWmoWeather(json.hourly?.weather_code?.[hi] ?? json.daily?.weather_code?.[i] ?? 1, isDayP);
        return {
          label,
          temp: Math.round(json.hourly?.temperature_2m?.[hi] ?? json.daily?.temperature_2m_max?.[i] ?? temp),
          rainProb: Math.round(json.hourly?.precipitation_probability?.[hi] ?? 0),
          icon: pw.icon,
          desc: pw.desc,
        };
      };

      const dayHourly = Array.from({ length: 24 }, (_, hr) =>
        buildHourlyItem(baseH + hr, i === 0 && hr === currentHourIndex)
      );
      const dayHumidityAvg = Math.round(
        dayHourly.reduce((acc, item) => acc + item.humidity, 0) / Math.max(1, dayHourly.length)
      );
      const dayUvMax = Number((json.daily?.uv_index_max?.[i] ?? 0).toFixed(1));
      const dayMinT = Math.round(json.daily?.temperature_2m_min?.[i] ?? minTemp);
      const dayMaxT = Math.round(json.daily?.temperature_2m_max?.[i] ?? maxTemp);

      return {
        date: dateStr,
        dayLabel: dayTitle,
        lunarLabel: `${dayInfo.lunar.day}/${dayInfo.lunar.month} (${dayInfo.lunar.dayName})`,
        tietKhiName: dayInfo.tietKhi.name,
        tietKhiDesc: dayInfo.tietKhi.desc,
        isHoangDao: dayInfo.dayStatus.isHoangDao,
        desc: w.desc,
        icon: w.icon,
        rainProb: Math.round(json.daily?.precipitation_probability_max?.[i] ?? 0),
        minTemp: dayMinT,
        maxTemp: dayMaxT,
        feelsLike: Math.round(json.daily?.apparent_temperature_max?.[i] ?? dayMaxT),
        humidity: dayHumidityAvg,
        wind: Math.round(json.daily?.wind_speed_10m_max?.[i] ?? wind),
        windDir: windDirLabel(json.daily?.wind_direction_10m_dominant?.[i] ?? 0),
        uvIndex: dayUvMax,
        uvLabel: uvLevelLabel(dayUvMax),
        sunrise: (json.daily?.sunrise?.[i] || sunrise).slice(-5),
        sunset: (json.daily?.sunset?.[i] || sunset).slice(-5),
        periods: [
          pickPeriod("Sáng", 7),
          pickPeriod("Trưa", 12),
          pickPeriod("Chiều", 16),
          pickPeriod("Tối", 20),
        ],
        hourly: dayHourly,
      };
    });

    const healthTip =
      temp <= 20
        ? "Trời se lạnh, nhớ giữ ấm cổ – ngực – lòng bàn chân lúc sáng sớm và chiều tối, uống nước ấm từng ngụm nhỏ."
        : temp >= 32
        ? "Nắng nóng, nên bổ sung đủ nước, che chắn khi ra ngoài giữa trưa và ưu tiên món ăn thanh mát."
        : "Nhiệt độ và độ ẩm hôm nay rất dễ chịu, thích hợp để mở cửa sổ đón sinh khí buổi sáng, tập dưỡng sinh và chăm sóc cây cảnh.";

    const payload = {
      city: cityName,
      cityId: baseProvince.id,
      isGps,
      coords: { lat, lon },
      observedAt,
      currentHourIndex,
      source: "Open-Meteo (ECMWF / GFS)",
      temp,
      feelsLike,
      humidity,
      wind,
      windDir,
      uvIndex,
      uvLabel: uvLevelLabel(uvIndex),
      rainProb,
      sunrise,
      sunset,
      minTemp,
      maxTemp,
      desc: curWmo.desc,
      icon: curWmo.icon,
      healthTip,
      todayLunar,
      hourly: daily[0]?.hourly || [],
      daily,
      provinces: VIETNAM_63_PROVINCES,
      live: true,
    };

    writeStorage(`${STORAGE_WEATHER_CACHE}_${baseProvince.id}`, payload);
    return payload;
  } catch {
    const cached = readStorage<Record<string, unknown> | null>(
      `${STORAGE_WEATHER_CACHE}_${baseProvince.id}`,
      null
    );
    if (cached) return { ...cached, live: false };
    throw new Error("Không có kết nối mạng để tải thời tiết mới. Các chức năng Lịch & Văn Khấn vẫn hoạt động offline 100%.");
  }
}

function getNotesWithRollover(): StoredNote[] {
  const raw = readStorage<StoredNote[]>(STORAGE_NOTES, []);
  const today = new Date().toISOString().slice(0, 10);
  const currentYear = new Date().getFullYear();

  const rolled = raw.map((n) => {
    if (n.dateType === "LUNAR" && n.isRecurring && n.lunarDay && n.lunarMonth && n.solarDate < today) {
      let conv = convertLunar2Solar(n.lunarDay, n.lunarMonth, currentYear, false);
      let nextIso = conv.year > 0 ? `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}` : n.solarDate;
      if (nextIso < today) {
        conv = convertLunar2Solar(n.lunarDay, n.lunarMonth, currentYear + 1, false);
        if (conv.year > 0) nextIso = `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}`;
      }
      return { ...n, solarDate: nextIso };
    }
    return n;
  });

  rolled.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return a.solarDate.localeCompare(b.solarDate);
  });
  return rolled;
}

export async function localApiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const [pathname, queryStr = ""] = path.split("?");
  const params = new URLSearchParams(queryStr);
  let body: Record<string, unknown> = {};
  if (typeof options.body === "string" && options.body.trim()) {
    try {
      body = JSON.parse(options.body) as Record<string, unknown>;
    } catch {
      body = {};
    }
  }

  // ==================== 1. AUTH & PROFILE ====================
  if (pathname === "/auth/me") {
    const profile = readStorage<StoredProfile>(STORAGE_PROFILE, DEFAULT_PROFILE);
    return { authenticated: false, user: null, profile } as T;
  }
  if (pathname === "/auth/profile" && method === "PUT") {
    const cur = readStorage<StoredProfile>(STORAGE_PROFILE, DEFAULT_PROFILE);
    const updated: StoredProfile = { ...cur, ...(body as Partial<StoredProfile>) };
    writeStorage(STORAGE_PROFILE, updated);
    return { profile: updated } as T;
  }
  if (pathname === "/auth/login" || pathname === "/auth/register") {
    throw new Error("Ứng dụng đang chạy chế độ Độc Lập trên thiết bị (dữ liệu lưu trực tiếp trên máy, dùng Sao lưu JSON trong Cài Đặt để chuyển máy).");
  }

  // ==================== 2. CALENDAR ====================
  if (pathname === "/calendar/day") {
    const { year, month, day } = parseDateParam(params.get("date"));
    return getFullDayInfo(year, month, day) as T;
  }
  if (pathname === "/calendar/month") {
    const now = new Date();
    const year = Math.min(2100, Math.max(1900, Number(params.get("year")) || now.getFullYear()));
    const month = Math.min(12, Math.max(1, Number(params.get("month")) || now.getMonth() + 1));
    const daysInMonth = new Date(year, month, 0).getDate();
    const prefix = `${year}-${pad2(month)}-`;
    const noteDates = new Set(
      getNotesWithRollover()
        .filter((n) => n.solarDate.startsWith(prefix))
        .map((n) => n.solarDate)
    );
    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const info = getFullDayInfo(year, month, d);
      days.push({
        solarDate: info.solar.date,
        solarDay: d,
        weekdayIndex: info.solar.weekdayIndex,
        lunarDay: info.lunar.day,
        lunarMonth: info.lunar.month,
        lunarIsLeap: info.lunar.isLeap,
        dayCanChi: info.lunar.dayName,
        isHoangDao: info.dayStatus.isHoangDao,
        holidays: info.holidays,
        hasNotes: noteDates.has(info.solar.date),
      });
    }
    return {
      year,
      month,
      yearCanChi: getCanChiYear(year).name,
      firstWeekdayIndex: days[0]?.weekdayIndex ?? 0,
      days,
    } as T;
  }
  if (pathname === "/calendar/year-months") {
    const now = new Date();
    const year = Math.min(2100, Math.max(1900, Number(params.get("year")) || now.getFullYear()));
    const months = [];
    for (let m = 1; m <= 12; m++) {
      const daysInMonth = new Date(year, m, 0).getDate();
      const first = convertSolar2Lunar(1, m, year);
      const last = convertSolar2Lunar(daysInMonth, m, year);
      const fmtL = (l: { day: number; month: number; isLeap: boolean }) =>
        `${l.day}/${l.month}${l.isLeap ? "N" : ""}`;
      let tetDate: string | null = null;
      if (m === 1 || m === 2) {
        for (let d = 1; d <= daysInMonth; d++) {
          const l = convertSolar2Lunar(d, m, year);
          if (l.day === 1 && l.month === 1 && !l.isLeap) {
            tetDate = `${pad2(d)}/${pad2(m)}/${year}`;
            break;
          }
        }
      }
      months.push({ month: m, lunarRange: `Âm lịch: ${fmtL(first)} → ${fmtL(last)} ÂL`, tetDate });
    }
    return { year, yearCanChi: getCanChiYear(year).name, months } as T;
  }
  if (pathname === "/calendar/convert") {
    const type = params.get("type") || "solar";
    const day = Number(params.get("day")) || 1;
    const month = Number(params.get("month")) || 1;
    const year = Number(params.get("year")) || new Date().getFullYear();
    const isLeap = params.get("isLeap") === "true";
    if (type === "lunar") {
      const solar = convertLunar2Solar(day, month, year, isLeap);
      if (solar.year === 0) throw new Error("Ngày âm lịch không tồn tại (kiểm tra tháng nhuận).");
      return { direction: "lunar-to-solar", result: getFullDayInfo(solar.year, solar.month, solar.day) } as T;
    }
    const lunar = convertSolar2Lunar(day, month, year);
    return { direction: "solar-to-lunar", lunar, result: getFullDayInfo(year, month, day) } as T;
  }
  if (pathname === "/calendar/countdown") {
    const target = parseDateParam(params.get("target"));
    const now = new Date();
    const todayJd = jdFromDate(now.getDate(), now.getMonth() + 1, now.getFullYear());
    const targetJd = jdFromDate(target.day, target.month, target.year);
    return { daysDifference: targetJd - todayJd, target: getFullDayInfo(target.year, target.month, target.day) } as T;
  }

  // ==================== 3. AUSPICIOUS (XEM NGÀY) ====================
  if (pathname === "/auspicious/categories") {
    return {
      categories: EVENT_CATEGORIES.map((c) => ({ id: c.id, name: c.name, shortName: c.shortName })),
    } as T;
  }
  if (pathname === "/auspicious/check") {
    const { year, month, day } = parseDateParam(params.get("date"));
    const eventId = params.get("event") || "dong-tho";
    const birthYear = Math.min(2026, Math.max(1920, Number(params.get("birthYear")) || 1991));
    const region = (params.get("region") || "BAC").toUpperCase();
    const result = evaluateAuspiciousDay(year, month, day, eventId, birthYear, region);
    const upcomingBest = getUpcomingBestDates(year, month, day, eventId, birthYear);
    return { ...result, upcomingBest } as T;
  }
  if (pathname === "/auspicious/top-dates") {
    const now = new Date();
    const year = Math.min(2100, Math.max(1900, Number(params.get("year")) || now.getFullYear()));
    const month = Math.min(12, Math.max(1, Number(params.get("month")) || now.getMonth() + 1));
    const eventId = params.get("event") || "dong-tho";
    const birthYear = Math.min(2026, Math.max(1920, Number(params.get("birthYear")) || 1991));
    return { year, month, eventId, birthYear, dates: getTopDatesInMonth(year, month, eventId, birthYear) } as T;
  }

  // ==================== 4. HOROSCOPE & LỖ BAN ====================
  if (pathname === "/horoscope/daily") {
    const { year, month, day } = parseDateParam(params.get("date"));
    const birthYear = Math.min(2026, Math.max(1920, Number(params.get("birthYear")) || 1991));
    const gender = (params.get("gender") || "MALE").toUpperCase();
    return getDailyHoroscope(year, month, day, birthYear, gender) as T;
  }
  if (pathname === "/horoscope/yearly") {
    const now = new Date();
    const targetYear = Math.min(2100, Math.max(1900, Number(params.get("year")) || now.getFullYear()));
    const birthYear = Math.min(2026, Math.max(1920, Number(params.get("birthYear")) || 1991));
    const gender = (params.get("gender") || "MALE").toUpperCase();
    return getYearlyHoroscope(targetYear, birthYear, gender) as T;
  }
  if (pathname === "/horoscope/fengshui") {
    const birthYear = Math.min(2026, Math.max(1920, Number(params.get("birthYear")) || 1991));
    const gender = (params.get("gender") || "MALE").toUpperCase();
    return getBatTrach(birthYear, gender) as T;
  }
  if (pathname === "/horoscope/loban") {
    const mm = Number(params.get("mm")) || 1270;
    return evaluateLoBan(mm) as T;
  }

  // ==================== 5. UTILITIES & WEATHER ====================
  if (pathname === "/utilities/xong-dat") {
    return getXongDatList(Number(params.get("birthYear")) || 1991, Number(params.get("targetYear")) || 2027) as T;
  }
  if (pathname === "/utilities/xin-xam") {
    const seedParam = params.get("seed");
    const seed = seedParam !== null ? Number(seedParam) : undefined;
    return { stick: drawFortuneStick(Number.isFinite(seed) ? seed : undefined) } as T;
  }
  if (pathname === "/utilities/hop-tuoi") {
    return evaluateCoupleAndChild(
      Number(params.get("husbandYear")) || 1991,
      Number(params.get("wifeYear")) || 1993,
      Number(params.get("startYear")) || 2026
    ) as T;
  }
  if (pathname === "/utilities/dat-ten") {
    const gender = (params.get("gender") || "MALE").toUpperCase() === "FEMALE" ? "FEMALE" : "MALE";
    return suggestBabyNames(Number(params.get("birthYear")) || 2026, gender, params.get("lastName") || "Nguyễn") as T;
  }
  if (pathname === "/utilities/xung-ho") {
    return { items: getKinshipLookup() } as T;
  }
  if (pathname === "/utilities/lifetime-horoscope") {
    return getLifetimeHoroscope(Number(params.get("birthYear")) || 1991, (params.get("gender") || "MALE").toUpperCase()) as T;
  }
  if (pathname === "/utilities/tarot") {
    return drawTarot(params.get("mode") === "three" ? "three" : "single") as T;
  }
  if (pathname === "/utilities/zodiac") {
    return { zodiacs: WESTERN_ZODIACS } as T;
  }
  if (pathname === "/utilities/biorhythm") {
    return calculateBiorhythm(
      params.get("birthDate") || "1991-06-15",
      params.get("targetDate") || new Date().toISOString().slice(0, 10)
    ) as T;
  }
  if (pathname === "/utilities/fengshui-items") {
    return getFengShuiItems(Number(params.get("birthYear")) || 1991) as T;
  }
  if (pathname === "/utilities/tho-mai") {
    const deathDate = params.get("deathDate") || new Date().toISOString().slice(0, 10);
    const age = Number(params.get("age")) || 79;
    const gender = (params.get("gender") || "MALE").toUpperCase() === "FEMALE" ? "FEMALE" : "MALE";
    const lunarMonth = params.get("lunarMonth") ? Number(params.get("lunarMonth")) : undefined;
    const lunarDay = params.get("lunarDay") ? Number(params.get("lunarDay")) : undefined;
    const hourIndex = params.get("hourIndex") !== null ? Number(params.get("hourIndex")) : undefined;
    return calculateThoMai(deathDate, age, gender, lunarMonth, lunarDay, hourIndex) as T;
  }
  if (pathname === "/utilities/weather") {
    return (await fetchDirectWeather(params)) as T;
  }

  // ==================== 6. NOTES & BACKUP ====================
  if (pathname === "/notes" && method === "GET") {
    const notes = getNotesWithRollover();
    const today = new Date().toISOString().slice(0, 10);
    const in7Days = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    return {
      notes,
      stats: {
        total: notes.length,
        urgentCount: notes.filter((n) => !n.completed && n.solarDate <= today).length,
        upcoming7Count: notes.filter((n) => !n.completed && n.solarDate >= today && n.solarDate <= in7Days).length,
      },
    } as T;
  }
  if (pathname === "/notes" && method === "POST") {
    const list = readStorage<StoredNote[]>(STORAGE_NOTES, []);
    const dateType = body.dateType === "LUNAR" ? "LUNAR" : "SOLAR";
    const lunarDay = typeof body.lunarDay === "number" ? body.lunarDay : null;
    const lunarMonth = typeof body.lunarMonth === "number" ? body.lunarMonth : null;
    let solarDate = typeof body.solarDate === "string" && body.solarDate ? body.solarDate : new Date().toISOString().slice(0, 10);
    if (dateType === "LUNAR" && lunarDay && lunarMonth) {
      const conv = convertLunar2Solar(lunarDay, lunarMonth, new Date().getFullYear(), false);
      if (conv.year > 0) solarDate = `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}`;
    }
    const note: StoredNote = {
      id: makeId("note"),
      title: String(body.title || "Ghi chú mới"),
      content: String(body.content || ""),
      category: String(body.category || "Cá nhân"),
      dateType,
      solarDate,
      lunarDay,
      lunarMonth,
      isRecurring: Boolean(body.isRecurring),
      priority: body.priority === "HIGH" ? "HIGH" : "NORMAL",
      completed: Boolean(body.completed),
      createdAt: new Date().toISOString(),
    };
    list.push(note);
    writeStorage(STORAGE_NOTES, list);
    return { note } as T;
  }
  if (pathname === "/notes/sync-holidays" && method === "POST") {
    const year = Math.min(2100, Math.max(1950, Number(body.year) || new Date().getFullYear()));
    const national = body.national !== false;
    const traditional = body.traditional !== false;
    const international = Boolean(body.international);
    const reminder = Boolean(body.reminder);
    const candidates = [
      ...(national ? getNationalHolidays(year) : []),
      ...(traditional ? getTraditionalLunarHolidays(year) : []),
      ...(international ? getInternationalHolidays(year) : []),
    ];
    const list = readStorage<StoredNote[]>(STORAGE_NOTES, []);
    const existingKeys = new Set(list.map((e) => `${e.solarDate}|${e.title.trim().toLowerCase()}`));
    let addedCount = 0;
    let skippedCount = 0;
    for (const item of candidates) {
      const key = `${item.solarDate}|${item.title.trim().toLowerCase()}`;
      if (existingKeys.has(key)) {
        skippedCount++;
        continue;
      }
      list.push({
        id: makeId("note"),
        title: item.title,
        content: reminder
          ? "Đồng bộ từ Google Lịch • Nhắc chuông 07:30 sáng"
          : "Đồng bộ từ Google Lịch • Chỉ hiện trên lịch (Im lặng)",
        category: item.category,
        dateType: item.dateType,
        solarDate: item.solarDate,
        lunarDay: item.lunarDay,
        lunarMonth: item.lunarMonth,
        isRecurring: true,
        priority: item.category === "Lễ Tết ÂL" ? "HIGH" : "NORMAL",
        completed: false,
        createdAt: new Date().toISOString(),
      });
      existingKeys.add(key);
      addedCount++;
    }
    writeStorage(STORAGE_NOTES, list);
    return { year, addedCount, skippedCount, totalSelected: candidates.length } as T;
  }
  if (pathname === "/notes/import-ics" && method === "POST") {
    const icsText = typeof body.icsText === "string" ? body.icsText : "";
    const includePast = Boolean(body.includePast);
    const reminder = Boolean(body.reminder);
    if (!icsText.includes("BEGIN:VEVENT")) {
      throw new Error("Tệp không chứa sự kiện hợp lệ (BEGIN:VEVENT).");
    }
    const parsed = parseIcsEvents(icsText);
    const today = new Date().toISOString().slice(0, 10);
    const filtered = includePast ? parsed : parsed.filter((e) => e.solarDate >= today);
    const list = readStorage<StoredNote[]>(STORAGE_NOTES, []);
    const existingKeys = new Set(list.map((e) => `${e.solarDate}|${e.title.trim().toLowerCase()}`));
    let importedCount = 0;
    let skippedCount = 0;
    for (const ev of filtered) {
      const key = `${ev.solarDate}|${ev.title.trim().toLowerCase()}`;
      if (existingKeys.has(key)) {
        skippedCount++;
        continue;
      }
      list.push({
        id: makeId("note"),
        title: ev.title,
        content: ev.content || (reminder ? "Nhập từ tệp .ics • Nhắc 07:30 sáng" : "Nhập từ tệp .ics"),
        category: "Google Lịch",
        dateType: "SOLAR",
        solarDate: ev.solarDate,
        lunarDay: null,
        lunarMonth: null,
        isRecurring: false,
        priority: "NORMAL",
        completed: false,
        createdAt: new Date().toISOString(),
      });
      existingKeys.add(key);
      importedCount++;
    }
    writeStorage(STORAGE_NOTES, list);
    return { totalParsed: parsed.length, importedCount, skippedCount } as T;
  }
  if (pathname === "/notes/backup/export" && method === "GET") {
    return {
      version: 1,
      app: "Lich Viet & Gia Le",
      exportedAt: new Date().toISOString(),
      notes: readStorage<StoredNote[]>(STORAGE_NOTES, []),
      ledger: readStorage<StoredLedger[]>(STORAGE_LEDGER, []),
    } as T;
  }
  if (pathname === "/notes/backup/import" && method === "POST") {
    const incomingNotes = Array.isArray(body.notes) ? (body.notes as Partial<StoredNote>[]) : [];
    const incomingLedger = Array.isArray(body.ledger) ? (body.ledger as Partial<StoredLedger>[]) : [];
    const notes = readStorage<StoredNote[]>(STORAGE_NOTES, []);
    const noteKeys = new Set(notes.map((n) => `${n.solarDate}|${n.title.trim().toLowerCase()}`));
    let restoredNotes = 0;
    for (const item of incomingNotes.slice(0, 500)) {
      if (!item.title || !item.solarDate) continue;
      const key = `${item.solarDate}|${item.title.trim().toLowerCase()}`;
      if (noteKeys.has(key)) continue;
      notes.push({
        id: makeId("note"),
        title: item.title,
        content: item.content || "",
        category: item.category || "Cá nhân",
        dateType: item.dateType === "LUNAR" ? "LUNAR" : "SOLAR",
        solarDate: item.solarDate,
        lunarDay: typeof item.lunarDay === "number" ? item.lunarDay : null,
        lunarMonth: typeof item.lunarMonth === "number" ? item.lunarMonth : null,
        isRecurring: Boolean(item.isRecurring),
        priority: item.priority === "HIGH" ? "HIGH" : "NORMAL",
        completed: Boolean(item.completed),
        createdAt: new Date().toISOString(),
      });
      noteKeys.add(key);
      restoredNotes++;
    }
    writeStorage(STORAGE_NOTES, notes);

    const ledger = readStorage<StoredLedger[]>(STORAGE_LEDGER, []);
    const ledgerKeys = new Set(ledger.map((l) => `${l.eventDate}|${l.personName.trim().toLowerCase()}|${l.amount}`));
    let restoredLedger = 0;
    for (const item of incomingLedger.slice(0, 500)) {
      if (!item.personName || !item.eventDate) continue;
      const amt = Number(item.amount) || 0;
      const key = `${item.eventDate}|${item.personName.trim().toLowerCase()}|${amt}`;
      if (ledgerKeys.has(key)) continue;
      ledger.push({
        id: makeId("ledger"),
        eventType: (item.eventType as StoredLedger["eventType"]) || "CUOI_HOI",
        direction: item.direction === "RECEIVED" ? "RECEIVED" : "GIVEN",
        personName: item.personName,
        relation: item.relation || "",
        amount: amt,
        eventDate: item.eventDate,
        eventTitle: item.eventTitle || "",
        returned: Boolean(item.returned),
        notes: item.notes || "",
        createdAt: new Date().toISOString(),
      });
      ledgerKeys.add(key);
      restoredLedger++;
    }
    writeStorage(STORAGE_LEDGER, ledger);
    return { restoredNotes, restoredLedger } as T;
  }
  if (pathname.startsWith("/notes/") && (method === "PUT" || method === "PATCH")) {
    const id = pathname.slice("/notes/".length);
    const list = readStorage<StoredNote[]>(STORAGE_NOTES, []);
    const idx = list.findIndex((n) => n.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...(body as Partial<StoredNote>) };
      writeStorage(STORAGE_NOTES, list);
      return { note: list[idx] } as T;
    }
    throw new Error("Không tìm thấy ghi chú.");
  }
  if (pathname.startsWith("/notes/") && method === "DELETE") {
    const id = pathname.slice("/notes/".length);
    const list = readStorage<StoredNote[]>(STORAGE_NOTES, []).filter((n) => n.id !== id);
    writeStorage(STORAGE_NOTES, list);
    return { deleted: true } as T;
  }

  // ==================== 7. GIFT LEDGER (SỔ HIẾU HỶ) ====================
  if (pathname === "/ledger" && method === "GET") {
    const entries = readStorage<StoredLedger[]>(STORAGE_LEDGER, []);
    const totalGiven = entries.filter((e) => e.direction === "GIVEN").reduce((s, e) => s + e.amount, 0);
    const totalReceived = entries.filter((e) => e.direction === "RECEIVED").reduce((s, e) => s + e.amount, 0);
    return {
      entries,
      stats: {
        totalGiven,
        totalReceived,
        balance: totalReceived - totalGiven,
        unreturnedCount: entries.filter((e) => !e.returned).length,
      },
    } as T;
  }
  if (pathname === "/ledger" && method === "POST") {
    const entries = readStorage<StoredLedger[]>(STORAGE_LEDGER, []);
    const entry: StoredLedger = {
      id: makeId("ledger"),
      eventType: (body.eventType as StoredLedger["eventType"]) || "CUOI_HOI",
      direction: body.direction === "RECEIVED" ? "RECEIVED" : "GIVEN",
      personName: String(body.personName || ""),
      relation: String(body.relation || "Bạn bè"),
      amount: Number(body.amount) || 0,
      eventDate: String(body.eventDate || new Date().toISOString().slice(0, 10)),
      eventTitle: String(body.eventTitle || ""),
      returned: Boolean(body.returned),
      notes: String(body.notes || ""),
      createdAt: new Date().toISOString(),
    };
    entries.unshift(entry);
    writeStorage(STORAGE_LEDGER, entries);
    return { entry } as T;
  }
  if (pathname.startsWith("/ledger/") && method === "PUT") {
    const id = pathname.slice("/ledger/".length);
    const entries = readStorage<StoredLedger[]>(STORAGE_LEDGER, []);
    const idx = entries.findIndex((e) => e.id === id);
    if (idx >= 0) {
      entries[idx] = { ...entries[idx], ...(body as Partial<StoredLedger>) };
      writeStorage(STORAGE_LEDGER, entries);
      return { entry: entries[idx] } as T;
    }
    throw new Error("Không tìm thấy bản ghi.");
  }
  if (pathname.startsWith("/ledger/") && method === "DELETE") {
    const id = pathname.slice("/ledger/".length);
    const entries = readStorage<StoredLedger[]>(STORAGE_LEDGER, []).filter((e) => e.id !== id);
    writeStorage(STORAGE_LEDGER, entries);
    return { deleted: true } as T;
  }

  // ==================== 8. PRAYERS / TIPS FALLBACKS ====================
  if (pathname.startsWith("/prayers/tips")) {
    return { tips: [], categories: [] } as T;
  }
  if (pathname.startsWith("/prayers/customs")) {
    return { customs: [] } as T;
  }
  if (pathname.startsWith("/prayers/categories")) {
    return { categories: [] } as T;
  }
  if (pathname.startsWith("/prayers")) {
    return { prayers: [] } as T;
  }

  throw new Error(`Không hỗ trợ tuyến offline: ${pathname}`);
}
