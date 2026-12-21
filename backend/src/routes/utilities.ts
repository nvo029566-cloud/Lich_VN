import { Router } from "express";
import { getFullDayInfo } from "../lib/lunar";
import {
  VIETNAM_63_PROVINCES,
  PROVINCE_BY_ID,
  findNearestProvince,
} from "../lib/vietnamProvinces";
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
} from "../lib/utilities";

const router = Router();

router.get("/xong-dat", (req, res) => {
  const birthYear = Number(req.query.birthYear) || 1991;
  const targetYear = Number(req.query.targetYear) || 2027;
  res.json(getXongDatList(birthYear, targetYear));
});

router.get("/xin-xam", (req, res) => {
  const seed = req.query.seed !== undefined ? Number(req.query.seed) : undefined;
  res.json({ stick: drawFortuneStick(Number.isFinite(seed) ? seed : undefined) });
});

router.get("/hop-tuoi", (req, res) => {
  const husbandYear = Number(req.query.husbandYear) || 1991;
  const wifeYear = Number(req.query.wifeYear) || 1993;
  const startYear = Number(req.query.startYear) || 2026;
  res.json(evaluateCoupleAndChild(husbandYear, wifeYear, startYear));
});

router.get("/dat-ten", (req, res) => {
  const birthYear = Number(req.query.birthYear) || 2026;
  const gender = ((req.query.gender as string) || "MALE").toUpperCase() === "FEMALE" ? "FEMALE" : "MALE";
  const lastName = (req.query.lastName as string) || "Nguyễn";
  res.json(suggestBabyNames(birthYear, gender, lastName));
});

router.get("/xung-ho", (_req, res) => {
  res.json({ items: getKinshipLookup() });
});

router.get("/lifetime-horoscope", (req, res) => {
  const birthYear = Number(req.query.birthYear) || 1991;
  const gender = ((req.query.gender as string) || "MALE").toUpperCase();
  res.json(getLifetimeHoroscope(birthYear, gender));
});

router.get("/tarot", (req, res) => {
  const mode = req.query.mode === "three" ? "three" : "single";
  res.json(drawTarot(mode));
});

router.get("/zodiac", (_req, res) => {
  res.json({ zodiacs: WESTERN_ZODIACS });
});

router.get("/biorhythm", (req, res) => {
  const birthDate = (req.query.birthDate as string) || "1991-06-15";
  const targetDate = (req.query.targetDate as string) || new Date().toISOString().slice(0, 10);
  res.json(calculateBiorhythm(birthDate, targetDate));
});

router.get("/fengshui-items", (req, res) => {
  const birthYear = Number(req.query.birthYear) || 1991;
  res.json(getFengShuiItems(birthYear));
});

router.get("/tho-mai", (req, res) => {
  const deathDate = (req.query.deathDate as string) || new Date().toISOString().slice(0, 10);
  const age = Number(req.query.age) || 79;
  const gender = ((req.query.gender as string) || "MALE").toUpperCase() === "FEMALE" ? "FEMALE" : "MALE";
  const lunarMonth = req.query.lunarMonth ? Number(req.query.lunarMonth) : undefined;
  const lunarDay = req.query.lunarDay ? Number(req.query.lunarDay) : undefined;
  const hourIndex = req.query.hourIndex !== undefined ? Number(req.query.hourIndex) : undefined;
  res.json(calculateThoMai(deathDate, age, gender, lunarMonth, lunarDay, hourIndex));
});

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
    const resp = await fetch(url, {
      headers: { "User-Agent": "LichVietGiaLe/1.0 (https://localhost:3000)" },
      signal: AbortSignal.timeout(3500),
    });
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
    // fallback to nearest official province
  }
  return findNearestProvince(lat, lon).name;
}

router.get("/weather", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  const cityParam = ((req.query.city as string) || "").trim();
  const region = ((req.query.region as string) || "BAC").toUpperCase();
  const customLat = Number(req.query.lat);
  const customLon = Number(req.query.lon);
  const customLabel = typeof req.query.label === "string" ? req.query.label.trim() : "";

  const mappedId = LEGACY_REGION_MAP[cityParam] || cityParam || LEGACY_REGION_MAP[region] || "ha-noi";
  const isGps = Boolean(
    req.query.lat !== undefined &&
      req.query.lon !== undefined &&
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

    const resp = await fetch(url, { signal: AbortSignal.timeout(6500) });
    if (!resp.ok) throw new Error(`Weather API HTTP ${resp.status}`);

    const json = (await resp.json()) as {
      current?: {
        time?: string;
        temperature_2m?: number;
        apparent_temperature?: number;
        relative_humidity_2m?: number;
        precipitation?: number;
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

    // Align hourly index 100% accurately to Open-Meteo's Asia/Bangkok current timestamp
    const hTimes = json.hourly?.time || [];
    const curHourPrefix = json.current?.time
      ? json.current.time.slice(0, 13)
      : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
          now.getDate()
        ).padStart(2, "0")}T${String(now.getHours()).padStart(2, "0")}`;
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
        feelsLike: useCurrentNow
          ? feelsLike
          : Math.round(json.hourly?.apparent_temperature?.[idx] ?? tVal),
        humidity: useCurrentNow
          ? humidity
          : Math.round(json.hourly?.relative_humidity_2m?.[idx] ?? humidity),
        wind: useCurrentNow ? wind : Math.round(json.hourly?.wind_speed_10m?.[idx] ?? wind),
        windDir: useCurrentNow
          ? windDir
          : windDirLabel(json.hourly?.wind_direction_10m?.[idx] ?? 0),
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
          ? `Hôm nay (${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")})`
          : i === 1
          ? `Ngày mai (${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")})`
          : `${dayInfo.solar.weekdayName} (${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")})`;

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

      // Strictly 00:00 -> 23:00 of THIS single day (no spillover into next day)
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

    const hourly = daily[0]?.hourly || [];

    const healthTip =
      temp <= 20
        ? "Trời se lạnh, nhớ giữ ấm cổ – ngực – lòng bàn chân lúc sáng sớm và chiều tối, uống nước ấm từng ngụm nhỏ."
        : temp >= 32
        ? "Nắng nóng, nên bổ sung đủ nước, che chắn khi ra ngoài giữa trưa và ưu tiên món ăn thanh mát."
        : "Nhiệt độ và độ ẩm hôm nay rất dễ chịu, thích hợp để mở cửa sổ đón sinh khí buổi sáng, tập dưỡng sinh và chăm sóc cây cảnh.";

    res.json({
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
      hourly,
      daily,
      provinces: VIETNAM_63_PROVINCES,
      live: true,
    });
  } catch {
    res.status(503).json({
      error: "Không thể kết nối máy chủ khí tượng Open-Meteo. Vui lòng kiểm tra mạng và bấm Làm mới.",
      city: cityName,
      cityId: baseProvince.id,
      provinces: VIETNAM_63_PROVINCES,
      live: false,
    });
  }
});

export default router;
