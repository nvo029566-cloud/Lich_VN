"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, CloudRain, Droplets, RefreshCw, RotateCcw, Sun, Sunrise, Sunset, Wind } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { TraditionalPickerModal } from "@/components/TraditionalPickerModal";
import {
  DaylightArcSvg,
  WeatherArtIcon,
  WindCompassBadge,
} from "@/components/WeatherArtIcons";
import {
  ChartHourlyPoint,
  HourlyWeatherChart,
} from "@/components/HourlyWeatherChart";

interface DayPeriod {
  label: string;
  temp: number;
  rainProb: number;
  icon: string;
  desc: string;
}

interface DailyItem {
  date: string;
  dayLabel: string;
  lunarLabel: string;
  tietKhiName?: string;
  tietKhiDesc?: string;
  isHoangDao: boolean;
  desc: string;
  icon: string;
  rainProb: number;
  minTemp: number;
  maxTemp: number;
  feelsLike?: number;
  humidity?: number;
  wind?: number;
  windDir?: string;
  uvIndex?: number;
  uvLabel?: string;
  sunrise?: string;
  sunset?: string;
  periods: DayPeriod[];
  hourly?: ChartHourlyPoint[];
}

interface ProvinceItem {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
}

interface WeatherResponse {
  city: string;
  cityId: string;
  isGps: boolean;
  coords?: { lat: number; lon: number };
  observedAt?: string;
  currentHourIndex?: number;
  source?: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  windDir: string;
  uvIndex: number;
  uvLabel: string;
  rainProb: number;
  sunrise: string;
  sunset: string;
  minTemp: number;
  maxTemp: number;
  desc: string;
  icon: string;
  healthTip: string;
  todayLunar: {
    label: string;
    tietKhiName: string;
    tietKhiDesc: string;
    tietKhiAdvice: string;
  };
  hourly: ChartHourlyPoint[];
  daily: DailyItem[];
  provinces: ProvinceItem[];
  live: boolean;
}

type WeatherTab = "all" | "hourly" | "weekly" | "health";

export default function WeatherPage() {
  const router = useRouter();
  const { profile } = useApp();
  const [cityId, setCityId] = useState<string>(() =>
    profile.region === "NAM" ? "tp-hcm" : profile.region === "TRUNG" ? "da-nang" : "ha-noi"
  );
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lon: number; accuracy?: number } | null>(
    null
  );
  const [gpsStatus, setGpsStatus] = useState<string>("");
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<WeatherTab>("all");
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [selectedHourIdx, setSelectedHourIdx] = useState<number>(0);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const [provincePickerOpen, setProvincePickerOpen] = useState(false);
  const hourlyStripRef = useRef<HTMLDivElement | null>(null);
  const hourlyBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Smoothly auto-scroll the horizontal hourly card strip to keep selectedHourIdx centered
  useEffect(() => {
    const strip = hourlyStripRef.current;
    const card = hourlyBtnRefs.current[selectedHourIdx];
    if (!strip || !card) return;
    const targetLeft = card.offsetLeft - strip.clientWidth / 2 + card.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [selectedHourIdx, selectedDayIdx]);

  // Restore saved GPS / Province preference
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lv_weather_pref");
      if (!raw) return;
      const saved = JSON.parse(raw) as { cityId?: string; lat?: number; lon?: number };
      if (saved.lat && saved.lon) {
        setGpsCoords({ lat: saved.lat, lon: saved.lon });
      } else if (saved.cityId) {
        setCityId(saved.cityId);
      }
    } catch {
      // ignore
    }
  }, []);

  const loadWeather = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const qs = gpsCoords
        ? `lat=${gpsCoords.lat}&lon=${gpsCoords.lon}`
        : `city=${cityId}`;
      const res = await apiFetch<WeatherResponse>(`/utilities/weather?${qs}`);
      setData(res);
      setSelectedDayIdx(0);
      setSelectedHourIdx(res.currentHourIndex ?? new Date().getHours());
      try {
        localStorage.setItem(
          "lv_weather_pref",
          JSON.stringify(
            gpsCoords
              ? { lat: gpsCoords.lat, lon: gpsCoords.lon, city: res.city, temp: res.temp }
              : { cityId: res.cityId, city: res.city, temp: res.temp }
          )
        );
        window.dispatchEvent(
          new CustomEvent("lv-weather-updated", {
            detail: { temp: res.temp, city: res.city },
          })
        );
      } catch {
        // ignore
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể tải dữ liệu thời tiết thực tế. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  }, [cityId, gpsCoords]);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  const handleRequestGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsStatus("Trình duyệt không hỗ trợ định vị GPS.");
      return;
    }
    setGpsStatus("Đang lấy tọa độ GPS chính xác cao...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lon = Number(pos.coords.longitude.toFixed(5));
        const accuracy = Math.round(pos.coords.accuracy || 0);
        setGpsCoords({ lat, lon, accuracy });
        setGpsStatus(
          `Đã định vị GPS: ${lat}°N, ${lon}°E${accuracy ? ` (sai số ±${accuracy}m)` : ""}`
        );
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus(
            "Trình duyệt đang chặn quyền Vị trí — hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép GPS."
          );
        } else {
          setGpsStatus("Không thể lấy tín hiệu GPS lúc này — vui lòng chọn Tỉnh/Thành bên dưới.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const provinceOptions = useMemo(() => {
    return (data?.provinces || []).map((p) => ({
      key: p.id,
      label: p.name,
      subtitle: `Khu vực ${p.region} • Vĩ độ ${p.lat.toFixed(2)}°N`,
    }));
  }, [data?.provinces]);

  const weekTempBounds = useMemo(() => {
    if (!data?.daily?.length) return { min: 10, max: 35 };
    const min = Math.min(...data.daily.map((d) => d.minTemp));
    const max = Math.max(...data.daily.map((d) => d.maxTemp));
    return { min, max: Math.max(max, min + 1) };
  }, [data?.daily]);

  const activeDay = data?.daily?.[selectedDayIdx] || data?.daily?.[0] || null;
  const nowHourIdx = data?.currentHourIndex ?? 12;
  const isViewingToday = selectedDayIdx === 0;
  const isViewingLiveNow = isViewingToday && selectedHourIdx === nowHourIdx;

  const activeHourly: ChartHourlyPoint[] = useMemo(() => {
    if (!data) return [];
    return activeDay?.hourly || data.hourly || [];
  }, [data, activeDay]);

  const activeHourPoint = activeHourly[selectedHourIdx] || activeHourly[0] || null;

  const hero = useMemo(() => {
    if (!data) return null;
    const hr = activeHourPoint;
    const uvVal = hr?.uvIndex ?? (isViewingToday ? data.uvIndex : activeDay?.uvIndex ?? data.uvIndex);
    const uvLbl = uvVal < 3 ? "Thấp" : uvVal < 6 ? "Trung bình" : uvVal < 8 ? "Cao" : "Rất cao";
    const dayMin = isViewingToday ? data.minTemp : activeDay?.minTemp ?? data.minTemp;
    const dayMax = isViewingToday ? data.maxTemp : activeDay?.maxTemp ?? data.maxTemp;
    const daySunrise = isViewingToday ? data.sunrise : activeDay?.sunrise ?? data.sunrise;
    const daySunset = isViewingToday ? data.sunset : activeDay?.sunset ?? data.sunset;

    return {
      badge: isViewingLiveNow
        ? data.isGps
          ? "Vị trí định vị GPS • Hiện tại"
          : "Thời tiết hiện tại hôm nay"
        : `${activeDay?.dayLabel || "Hôm nay"} • Lúc ${hr?.hourLabel || "12:00"}`,
      lunarLine: isViewingToday
        ? `Âm lịch: ${data.todayLunar.label} • Tiết ${data.todayLunar.tietKhiName}`
        : `Âm lịch: ${activeDay?.lunarLabel || data.todayLunar.label} • Tiết ${
            activeDay?.tietKhiName || data.todayLunar.tietKhiName
          }`,
      temp: hr ? hr.temp : data.temp,
      feelsLike: hr?.feelsLike ?? (isViewingToday ? data.feelsLike : activeDay?.feelsLike ?? data.feelsLike),
      desc: hr ? hr.desc : isViewingToday ? data.desc : activeDay?.desc ?? data.desc,
      icon: hr ? hr.icon : isViewingToday ? data.icon : activeDay?.icon ?? data.icon,
      minTemp: dayMin,
      maxTemp: dayMax,
      humidity: hr?.humidity ?? (isViewingToday ? data.humidity : activeDay?.humidity ?? data.humidity),
      wind: hr?.wind ?? (isViewingToday ? data.wind : activeDay?.wind ?? data.wind),
      windDir: hr?.windDir ?? (isViewingToday ? data.windDir : activeDay?.windDir ?? data.windDir),
      uvIndex: uvVal,
      uvLabel: uvLbl,
      rainProb: hr ? hr.rainProb : isViewingToday ? data.rainProb : activeDay?.rainProb ?? data.rainProb,
      sunrise: daySunrise,
      sunset: daySunset,
      observedAt: isViewingLiveNow ? data.observedAt : hr?.hourLabel || "12:00",
      isForecastDay: !isViewingLiveNow,
    };
  }, [data, activeDay, activeHourPoint, isViewingToday, isViewingLiveNow]);

  const resetToToday = () => {
    setSelectedDayIdx(0);
    setSelectedHourIdx(nowHourIdx);
    setExpandedDay(null);
  };

  const weatherMood = useMemo(() => {
    const t = hero?.temp ?? data?.temp ?? 22;
    const minT = hero?.minTemp ?? data?.minTemp ?? 18;
    const maxT = hero?.maxTemp ?? data?.maxTemp ?? 25;
    const rain = hero?.rainProb ?? data?.rainProb ?? 15;
    const hum = hero?.humidity ?? data?.humidity ?? 75;
    const uv = hero?.uvIndex ?? data?.uvIndex ?? 2;
    const sr = hero?.sunrise ?? data?.sunrise ?? "06:20";
    const ss = hero?.sunset ?? data?.sunset ?? "17:20";
    const tkName = activeDay?.tietKhiName || data?.todayLunar.tietKhiName || "Đại Tuyết";
    const tkDesc = activeDay?.tietKhiDesc || data?.todayLunar.tietKhiDesc || "Mùa đông lạnh sâu";
    const isCold = minT <= 18 || t <= 20;
    const isHot = maxT >= 32 || t >= 32;
    const isRainy = rain >= 55;

    const badge = isRainy
      ? "🌧️ Thời tiết có mưa ẩm"
      : isHot
      ? "☀️ Thời tiết nắng nóng"
      : isCold
      ? "❄️ Thời tiết se lạnh"
      : "🌿 Thời tiết thuận hòa";

    const badgeColor = isRainy
      ? "bg-[#1D4ED8]"
      : isHot
      ? "bg-[#C2410C]"
      : isCold
      ? "bg-[#0F766E]"
      : "bg-[#15803D]";

    const heading = isRainy
      ? `Khả năng mưa ${rain}% & độ ẩm ${hum}% — Nên chủ động che chắn khi ra ngoài`
      : isHot
      ? `Nền nhiệt cao (${minT}°C – ${maxT}°C) — Cần bổ sung nước & tránh nắng gắt`
      : isCold
      ? `Trời se lạnh (${minT}°C – ${maxT}°C) — Ưu tiên giữ ấm cơ thể & dưỡng sinh`
      : `Thời tiết êm dịu (${minT}°C – ${maxT}°C), thuận lợi cho sinh hoạt & xuất hành`;

    const clothing = isCold
      ? `Biên độ nhiệt ${minT}°C – ${maxT}°C: Nên mặc áo nhiều lớp để dễ điều chỉnh giữa sáng sớm và trưa. Giữ ấm kỹ vùng cổ, ngực, gáy và cổ chân; mang thêm khăn mỏng hoặc áo khoác gió${
          isRainy ? " chống thấm nước và ô/áo mưa" : ""
        }.`
      : isHot
      ? `Mặc trang phục vải cotton, lanh thoáng khí, sáng màu; chuẩn bị nón rộng vành, kính râm và kem chống nắng khi tia UV đạt mức ${uv}.`
      : `Trang phục gọn nhẹ, thoải mái${
          isRainy ? "; nhớ mang theo ô gấp hoặc áo mưa nhẹ phòng mưa rào bất chợt" : "; có thể mang thêm áo khoác mỏng nếu di chuyển sáng sớm hoặc tối muộn"
        }.`;

    const nutrition = isCold
      ? "Ưu tiên các món ăn ấm nóng, dễ tiêu như cháo gừng, canh hầm, trà gừng mật ong hoặc nước ấm pha chanh sáng sớm. Hạn chế đồ uống đá lạnh và thực phẩm sống lạnh để bảo vệ tỳ vị."
      : isHot
      ? "Uống đủ 2 – 2,5 lít nước/ngày, bổ sung nước điện giải, trà hoa cúc, nước bí đao, canh rau thanh mát; tránh đồ ăn nhiều dầu mỡ cay nóng."
      : "Uống một cốc nước ấm ngay sau khi thức dậy để thanh lọc cơ thể và kích hoạt tiêu hóa; duy trì bữa ăn cân bằng rau xanh, đạm nhẹ và trái cây theo mùa.";

    const activity = isCold
      ? `Nên tập thể dục, đi bộ dưỡng sinh sau khi mặt trời mọc (${sr}) và kết thúc trước khi trời tối (${ss}) để tránh gió lạnh đầu mùa. Trưa ấm có thể mở hé cửa sổ 15–20 phút để lưu thông sinh khí.`
      : isHot
      ? `Sắp xếp vận động ngoài trời vào sáng sớm (trước 08:00) hoặc chiều muộn (sau 17:00). Tránh lao động cường độ cao giữa trưa khi nắng gắt.`
      : `Nhiệt độ và độ ẩm (${hum}%) dễ chịu, rất hợp để tập khí công, đi bộ công viên, chăm sóc cây cảnh và mở cửa đón nắng gió tự nhiên buổi sáng.`;

    const outing = isRainy
      ? `Độ ẩm cao (${hum}%) và xác suất mưa ${rain}%: Nên ưu tiên đi lại bằng phương tiện kín gió, kiểm tra lộ trình tránh đường trơn trượt; nếu đi lễ chùa hay thăm hỏi nên chọn khung giờ ít mưa trên biểu đồ phía trên.`
      : `Thời tiết tương đối thuận lợi: Rất đẹp cho việc xuất hành, đi lễ chùa cầu an, thăm hỏi họ hàng, dọn dẹp không gian sống và sắp xếp các công việc gia đình.`;

    // Seasonal Đông Y (Traditional Vietnamese/Eastern Medicine) guidance
    const isWinter = /Đông|Tuyết|Hàn/.test(tkName + tkDesc);
    const isSpring = /Xuân|Vũ|Trập|Thanh Minh|Cốc/.test(tkName + tkDesc);
    const isSummer = /Hạ|Mãn|Chủng|Thử/.test(tkName + tkDesc);

    const organCare = isWinter
      ? "Mùa Đông hành Thủy ứng với tạng Thận — nên 'dưỡng tàng', bổ sung thực phẩm màu đen và tính ôn (mè đen, đậu đen, hạt óc chó, gừng, quế, táo đỏ) giúp ấm thận, tăng sức đề kháng."
      : isSpring
      ? "Mùa Xuân hành Mộc ứng với tạng Can (Gan) — nên ăn nhiều rau xanh non, giảm vị chua, tăng vị ngọt nhẹ tự nhiên và giữ tâm trạng thư thái, tránh cáu giận."
      : isSummer
      ? "Mùa Hạ hành Hỏa ứng với tạng Tâm (Tim) — nên dưỡng tâm an thần, ăn thêm hạt sen, đậu xanh, mướp đắng, giữ tinh thần bình tĩnh giữa tiết trời oi bức."
      : "Mùa Thu hành Kim ứng với tạng Phế (Phổi) — nên dưỡng âm nhuận táo với lê chưng đường phèn, mật ong, ngân nhĩ, củ sen để bảo vệ đường hô hấp.";

    const sleepRoutine = isWinter
      ? `Theo cổ pháp 'Tảo ngọa vãn khởi' (ngủ sớm trước 22:30, dậy khi trời đã hửng sáng sau ${sr}), buổi tối ngâm chân nước ấm pha gừng muối 15 phút giúp máu huyết lưu thông và ngủ sâu giấc.`
      : "Duy trì nhịp ngủ nghỉ điều độ trước 23:00, nghỉ trưa ngắn 20 phút giúp phục hồi tinh khí và giữ đầu óc minh mẫn suốt buổi chiều.";

    return {
      badge,
      badgeColor,
      heading,
      clothing,
      nutrition,
      activity,
      outing,
      tkName,
      tkDesc,
      organCare,
      sleepRoutine,
      sunrise: sr,
    };
  }, [data, hero, activeDay]);

  return (
    <AppShell>
      <div className="space-y-3">
      {/* Top Action Row: < Quay lại | Về Tờ Lịch */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="cursor-pointer rounded-full bg-[#7F1D1D] px-3.5 py-1.5 text-xs font-extrabold text-[#FEF3C7] shadow-sm transition hover:bg-[#991B1B]"
        >
          ‹ Quay lại
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#C28E3A] bg-[#FFFDF7] px-3.5 py-1.5 text-xs font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
        >
          Về Tờ Lịch
        </Link>
      </div>

      {/* 1. LOCATION & GPS CONTROLS CARD */}
      <section className="rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
        <div className="inline-flex items-center gap-1 rounded-full bg-[#7F1D1D] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#FEF08A]">
          <span>⛅ THIÊN VĂN • KHÍ TƯỢNG &amp; TIẾT KHÍ CỔ TRUYỀN</span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <h1 className="font-serif-vn text-[20px] font-bold text-[#7F1D1D]">Dự Báo Thời Tiết</h1>
          <button
            type="button"
            onClick={() => void loadWeather()}
            className="flex cursor-pointer items-center gap-1 rounded-[9px] border border-[#C28E3A]/80 bg-[#FAF6EC] px-3 py-1 text-xs font-bold text-[#4A1912] transition hover:bg-[#FEF3C7]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Làm mới</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleRequestGps}
          className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[11px] bg-gradient-to-b from-[#16803C] to-[#146531] px-3 py-2.5 text-[12.5px] font-extrabold text-white shadow-sm transition hover:brightness-105"
        >
          <span>📍</span>
          <span className="truncate">
            Vị trí GPS: {data?.city || "Hà Nội"} (Chạm cập nhật)
          </span>
        </button>
        {gpsStatus && <p className="mt-1 text-center text-[11px] font-semibold text-[#8B1E1E]">{gpsStatus}</p>}

        <div className="mt-2.5 flex items-center gap-2">
          <span className="shrink-0 text-xs font-bold text-[#4A3525]">
            🗺️ Chọn Tỉnh/Thành ({data?.provinces?.length || 63}):
          </span>
          <button
            type="button"
            onClick={() => setProvincePickerOpen(true)}
            className="flex min-w-0 flex-1 cursor-pointer items-center justify-between rounded-[9px] border border-[#C28E3A] bg-white px-3 py-1.5 text-left text-xs font-bold text-[#1C130B] transition hover:bg-[#FAF3E3]"
          >
            <span className="truncate">{data?.city || "Hà Nội"}</span>
            <span className="shrink-0 text-xs opacity-75">▾</span>
          </button>
        </div>
        {errorMsg && (
          <div className="mt-2.5 rounded-[10px] border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
            {errorMsg}
          </div>
        )}
      </section>

      {/* 2. LUXURY LACQUER-GOLD HERO WEATHER CARD (Supports Today + Any Selected Forecast Day) */}
      {data && hero && (
        <section
          className="relative overflow-hidden rounded-[20px] p-4 text-[#FEF3C7] shadow-[0_10px_28px_rgba(92,16,16,0.32)]"
          style={{
            background:
              "radial-gradient(circle at 82% 18%, rgba(251, 191, 36, 0.22) 0%, rgba(139, 30, 30, 0) 48%), linear-gradient(145deg, #681010 0%, #8B1E1E 50%, #590D0D 100%)",
            border: "1.8px solid #D97706",
            outline: "1px solid rgba(254, 240, 138, 0.28)",
            outlineOffset: "-5px",
          }}
        >
          {/* Subtle Đông Sơn Sun-Star Watermark */}
          <svg
            width="170"
            height="170"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 opacity-[0.07]"
          >
            <circle cx="60" cy="60" r="48" stroke="#FDE68A" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="60" cy="60" r="32" stroke="#FDE68A" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="14" fill="#FDE68A" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d="M60 14L64 38H56L60 14Z"
                fill="#FDE68A"
                transform={`rotate(${i * 30} 60 60)`}
              />
            ))}
          </svg>

          {/* Top Header Row */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-0.5 text-[10.5px] font-bold text-[#FDE68A]">
                  <span>{hero.isForecastDay ? "📅" : "📍"}</span>
                  <span>{hero.badge}</span>
                </span>
                {!isViewingLiveNow && (
                  <button
                    type="button"
                    onClick={resetToToday}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#FDE047] bg-[#FDE047] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#6D1212] shadow-sm transition hover:bg-[#FEF08A]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Quay về hiện tại</span>
                  </button>
                )}
              </div>
              <div className="mt-1 font-serif-vn text-[21px] font-extrabold leading-tight text-white">
                {data.city}
              </div>
              <div className="mt-0.5 text-[12px] font-semibold text-[#FDE68A]/95">
                {hero.lunarLine}
              </div>
            </div>

            <div className="shrink-0 rounded-[12px] border border-[#F59E0B]/55 bg-black/25 px-3 py-1.5 text-center backdrop-blur-[2px]">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#FDE68A]/85">
                {hero.isForecastDay ? "Biên độ ngày" : "Biên độ hôm nay"}
              </div>
              <div className="mt-0.5 text-[13.5px] font-extrabold text-white">
                {hero.minTemp}°C – {hero.maxTemp}°C
              </div>
            </div>
          </div>

          {/* Balanced 2-Column Hero Row: Left Temp & SVG Art | Right Daylight Arc */}
          <div className="relative z-10 my-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner backdrop-blur-[2px]">
                <WeatherArtIcon icon={hero.icon} size={56} />
              </div>
              <div>
                <div
                  className="font-serif-vn text-[46px] font-extrabold leading-none text-[#FDE047]"
                  style={{ textShadow: "0 3px 12px rgba(0,0,0,0.3)" }}
                >
                  {hero.temp}°C
                </div>
                <div className="mt-1 text-[14.5px] font-bold text-white">{hero.desc}</div>
                <div className="text-[11.5px] font-medium text-[#FEF3C7]/90">
                  {hero.isForecastDay ? "Cao nhất cảm giác như: " : "Cảm giác thực tế như: "}
                  <strong>{hero.feelsLike}°C</strong>
                </div>
              </div>
            </div>

            <div className="rounded-[14px] border border-white/15 bg-black/20 px-3 py-2 backdrop-blur-[2px]">
              <DaylightArcSvg
                sunrise={hero.sunrise}
                sunset={hero.sunset}
                observedAt={hero.observedAt}
              />
            </div>
          </div>

          {/* 6 Glassmorphism Metric Cards with Visual Micro-Indicators */}
          <div className="relative z-10 grid grid-cols-3 gap-2 text-center">
            {/* Humidity */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <Droplets className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{hero.isForecastDay ? "Độ ẩm TB" : "Độ ẩm"}</span>
              </div>
              <div className="mt-1 text-[16px] font-extrabold text-white">{hero.humidity}%</div>
              <div className="mx-auto mt-1.5 h-1 w-full max-w-[76px] overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#38BDF8]"
                  style={{ width: `${Math.min(100, Math.max(8, hero.humidity))}%` }}
                />
              </div>
            </div>

            {/* Wind + Rotating Compass */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <Wind className="h-3.5 w-3.5 text-[#A7F3D0]" />
                <span>{hero.isForecastDay ? "Gió cực đại" : "Sức gió"}</span>
              </div>
              <div className="mt-1 text-[15px] font-extrabold text-white">{hero.wind} km/h</div>
              <div className="mt-0.5 flex justify-center">
                <WindCompassBadge windDir={hero.windDir} />
              </div>
            </div>

            {/* UV Index + Color Scale Dot */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <Sun className="h-3.5 w-3.5 text-[#FDE047]" />
                <span>{hero.isForecastDay ? "UV cực đại" : "Tia UV"}</span>
              </div>
              <div className="mt-1 text-[15.5px] font-extrabold text-white">{hero.uvIndex}</div>
              <div className="mt-0.5 inline-flex items-center justify-center gap-1 text-[10.5px] font-semibold text-[#FEF3C7]/90">
                <span
                  className={`h-2 w-2 rounded-full ${
                    hero.uvIndex < 3
                      ? "bg-[#4ADE80]"
                      : hero.uvIndex < 6
                      ? "bg-[#FACC15]"
                      : hero.uvIndex < 8
                      ? "bg-[#FB923C]"
                      : "bg-[#F87171]"
                  }`}
                />
                <span>{hero.uvLabel}</span>
              </div>
            </div>

            {/* Rain Probability + Progress Bar */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <CloudRain className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Khả năng mưa</span>
              </div>
              <div className="mt-1 text-[16px] font-extrabold text-white">{hero.rainProb}%</div>
              <div className="mx-auto mt-1.5 h-1 w-full max-w-[76px] overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#60A5FA]"
                  style={{ width: `${Math.min(100, Math.max(4, hero.rainProb))}%` }}
                />
              </div>
            </div>

            {/* Sunrise */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <Sunrise className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>Mặt trời mọc</span>
              </div>
              <div className="mt-1 text-[16px] font-extrabold text-white">{hero.sunrise}</div>
              <div className="mt-0.5 text-[10px] text-[#FEF3C7]/75">Bình minh</div>
            </div>

            {/* Sunset */}
            <div className="rounded-[12px] border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-[2px]">
              <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
                <Sunset className="h-3.5 w-3.5 text-[#FB923C]" />
                <span>Mặt trời lặn</span>
              </div>
              <div className="mt-1 text-[16px] font-extrabold text-white">{hero.sunset}</div>
              <div className="mt-0.5 text-[10px] text-[#FEF3C7]/75">Hoàng hôn</div>
            </div>
          </div>

          {/* Live Coordinate & Meteorological Source Verification Footer */}
          <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-white/15 pt-2 text-[10.5px] text-[#FDE68A]/90">
            <span>
              {data.coords
                ? `Tọa độ: ${data.coords.lat.toFixed(4)}°N, ${data.coords.lon.toFixed(4)}°E`
                : ""}
            </span>
            <span>
              {!hero.isForecastDay && data.observedAt
                ? `Cập nhật ${data.observedAt} (UTC+7) • `
                : `${activeDay?.dayLabel || ""} • `}
              {data.source || "Open-Meteo"}
            </span>
          </div>
        </section>
      )}

      {/* 3. 4 FILTER TABS (Tất Cả • Theo Giờ • Cả Tuần • Sức Khỏe) */}
      <div className="grid grid-cols-4 gap-1.5">
        {[
          { id: "all" as const, label: "📋 Tất Cả" },
          { id: "hourly" as const, label: "⏱️ Theo Giờ" },
          { id: "weekly" as const, label: "📅 Cả Tuần" },
          { id: "health" as const, label: "🌿 Sức Khỏe" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-[11px] px-2 py-2 text-[12px] font-extrabold transition ${
                active
                  ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-sm"
                  : "border border-[#C28E3A]/80 bg-[#FFFDF7] text-[#4A1912] hover:bg-[#FAF3E3]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 4. INTERACTIVE HOURLY 24H CHART + SCRUBBABLE CARDS */}
      {data && (tab === "all" || tab === "hourly") && (
        <section className="space-y-3 rounded-[18px] border border-[#C28E3A]/60 bg-[#FFFDF7] p-3.5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif-vn text-[15.5px] font-bold text-[#7F1D1D]">
              ⏱️ Dự Báo Từng Giờ (00:00 – 23:00 • {activeDay?.dayLabel || "Hôm nay"})
            </h2>
            <span className="text-[11px] font-semibold text-[#8B5E34]">
              Nhấn giữ &amp; kéo thanh trượt để xem từng giờ
            </span>
          </div>

          <HourlyWeatherChart
            hours={activeHourly}
            activeIndex={selectedHourIdx}
            minSelectableIndex={isViewingToday ? nowHourIdx : 0}
            onSelectIndex={setSelectedHourIdx}
          />

          <div ref={hourlyStripRef} className="flex gap-2 overflow-x-auto pb-1.5">
            {activeHourly.map((h, idx) => {
              const isSelectedHour = idx === selectedHourIdx;
              const isPastHour = isViewingToday && idx < nowHourIdx;
              return (
                <button
                  key={`${h.hourLabel}-${idx}`}
                  ref={(el) => {
                    hourlyBtnRefs.current[idx] = el;
                  }}
                  type="button"
                  disabled={isPastHour}
                  onClick={() => !isPastHour && setSelectedHourIdx(idx)}
                  className={`flex w-[76px] shrink-0 flex-col items-center rounded-[13px] border px-2 py-2.5 text-center transition ${
                    isPastHour
                      ? "cursor-not-allowed border-[#E5D3B3]/60 bg-[#FAF6EC]/60 opacity-45"
                      : isSelectedHour
                      ? "cursor-pointer border-[1.8px] border-[#8B1E1E] bg-[#FEF9E7] shadow-xs"
                      : "cursor-pointer border-[#E5D3B3] bg-[#FFFBF2] hover:border-[#C28E3A]"
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold ${
                      isSelectedHour ? "text-[#8B1E1E]" : "text-[#5C4028]"
                    }`}
                  >
                    {h.hourLabel}
                  </div>
                  <div className="my-1.5 flex h-8 items-center justify-center">
                    <WeatherArtIcon icon={h.icon} size={30} />
                  </div>
                  <div className="text-[14px] font-extrabold text-[#1C130B]">{h.temp}°C</div>
                  <div
                    className={`mt-0.5 inline-flex items-center gap-0.5 text-[10.5px] font-bold ${
                      h.rainProb >= 20 ? "text-[#2563EB]" : "text-[#94A3B8]"
                    }`}
                  >
                    <Droplets className="h-2.5 w-2.5" />
                    <span>{h.rainProb}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. UPGRADED 7-DAY FORECAST WITH SVG ART, THERMAL BARS & TIME-OF-DAY CARDS */}
      {data && (tab === "all" || tab === "weekly") && (
        <section className="rounded-[18px] border border-[#C28E3A]/60 bg-[#FFFDF7] p-3.5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif-vn text-[15.5px] font-bold text-[#7F1D1D]">
              📅 Dự Báo 7 Ngày Tới (Kèm Ngày Âm &amp; Hoàng Đạo)
            </h2>
            {!isViewingToday && (
              <button
                type="button"
                onClick={resetToToday}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D97706] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FDE68A]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Về hôm nay</span>
              </button>
            )}
          </div>
          <p className="mt-0.5 text-[11.5px] text-[#6E533E]">
            Chạm vào từng ngày để cập nhật thẻ thời tiết chính &amp; xem chi tiết Sáng • Trưa • Chiều • Tối
          </p>

          <div className="mt-3 space-y-2">
            {data.daily.map((d, idx) => {
              const isOpen = expandedDay === d.date;
              const span = weekTempBounds.max - weekTempBounds.min;
              const leftPct = ((d.minTemp - weekTempBounds.min) / span) * 100;
              const widthPct = Math.max(14, ((d.maxTemp - d.minTemp) / span) * 100);
              const nowDotPct =
                idx === 0
                  ? Math.max(
                      leftPct,
                      Math.min(
                        leftPct + widthPct,
                        ((data.temp - weekTempBounds.min) / span) * 100
                      )
                    )
                  : null;

              const barGradient =
                d.maxTemp <= 17
                  ? "linear-gradient(90deg, #38BDF8 0%, #0EA5E9 100%)"
                  : d.minTemp <= 16
                  ? "linear-gradient(90deg, #38BDF8 0%, #F59E0B 60%, #EA580C 100%)"
                  : d.maxTemp >= 28
                  ? "linear-gradient(90deg, #F59E0B 0%, #DC2626 100%)"
                  : "linear-gradient(90deg, #FBBF24 0%, #EA580C 100%)";

              const periodTones = [
                "border-[#FDE68A] bg-gradient-to-b from-[#FFFBEB] to-[#FEF3C7]/70",
                "border-[#BFDBFE] bg-gradient-to-b from-[#F0F9FF] to-[#E0F2FE]/60",
                "border-[#FED7AA] bg-gradient-to-b from-[#FFF7ED] to-[#FFEDD5]/70",
                "border-[#CBD5E1] bg-gradient-to-b from-[#F1F5F9] to-[#E2E8F0]/75",
              ];

              return (
                <div
                  key={d.date}
                  className={`overflow-hidden rounded-[13px] border transition ${
                    idx === selectedDayIdx
                      ? "border-[#8B1E1E] border-l-4 border-l-[#8B1E1E] bg-[#FEF9EC] shadow-xs"
                      : d.isHoangDao
                      ? "border-[#E5D3B3] border-l-4 border-l-[#16A34A]/80 bg-white hover:border-[#C28E3A]"
                      : "border-[#E5D3B3] bg-white hover:border-[#C28E3A]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDayIdx(idx);
                      setSelectedHourIdx(idx === 0 ? nowHourIdx : 0);
                      setExpandedDay(isOpen ? null : d.date);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left"
                  >
                    {/* Col 1: Day + Lunar + Hoàng Đạo / Tịnh Nhật */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[13.5px] font-extrabold text-[#7F1D1D]">
                          {d.dayLabel}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            d.isHoangDao
                              ? "border-[#86EFAC] bg-[#DCFCE7] text-[#15803D]"
                              : "border-[#DFC9A3] bg-[#FAF3E3] text-[#6E533E]"
                          }`}
                        >
                          {d.isHoangDao ? "✦ Hoàng Đạo" : "Tịnh Nhật"}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[11.5px] font-medium text-[#5C4028]">
                        Âm: {d.lunarLabel} • {d.desc}
                      </div>
                    </div>

                    {/* Col 2: Crisp SVG Weather Art + Rain % */}
                    <div className="flex w-[44px] shrink-0 flex-col items-center">
                      <WeatherArtIcon icon={d.icon} size={28} />
                      <span
                        className={`mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-bold ${
                          d.rainProb >= 20 ? "text-[#2563EB]" : "text-[#94A3B8]"
                        }`}
                      >
                        <Droplets className="h-2.5 w-2.5" />
                        <span>{d.rainProb}%</span>
                      </span>
                    </div>

                    {/* Col 3: Thermal Range Bar + Chevron */}
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="w-7 text-right text-[12px] font-bold text-[#6E533E] tabular-nums">
                        {d.minTemp}°
                      </span>
                      <div className="relative h-2 w-16 overflow-hidden rounded-full bg-[#EFE3CC] sm:w-24">
                        <div
                          className="absolute top-0 h-full rounded-full"
                          style={{
                            left: `${leftPct}%`,
                            width: `${Math.min(100 - leftPct, widthPct)}%`,
                            background: barGradient,
                          }}
                        />
                        {nowDotPct !== null && (
                          <span
                            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#8B1E1E] bg-white shadow"
                            style={{ left: `${nowDotPct}%` }}
                            title={`Hiện tại: ${data.temp}°C`}
                          />
                        )}
                      </div>
                      <span className="w-10 text-right text-[12.5px] font-extrabold text-[#8B1E1E] tabular-nums">
                        {d.maxTemp}°C
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#8B5E34] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#8B1E1E]" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-2 gap-2 border-t border-[#E5D3B3] bg-[#FAF6EC]/85 px-3 py-3 text-center sm:grid-cols-4">
                      {d.periods.map((p, pi) => (
                        <div
                          key={p.label}
                          className={`flex flex-col items-center rounded-[11px] border px-2 py-2.5 ${periodTones[pi]}`}
                        >
                          <div className="text-[11.5px] font-extrabold text-[#7F1D1D]">{p.label}</div>
                          <div className="my-1.5">
                            <WeatherArtIcon icon={p.icon} size={30} />
                          </div>
                          <div className="text-[14px] font-extrabold text-[#1C130B]">{p.temp}°C</div>
                          <div className="mt-0.5 line-clamp-1 text-[10.5px] font-medium text-[#5C4028]">
                            {p.desc}
                          </div>
                          <div
                            className={`mt-0.5 inline-flex items-center gap-0.5 text-[10.5px] font-bold ${
                              p.rainProb >= 20 ? "text-[#2563EB]" : "text-[#94A3B8]"
                            }`}
                          >
                            <Droplets className="h-2.5 w-2.5" />
                            <span>{p.rainProb}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. DETAILED TRADITIONAL HEALTH & TIẾT KHÍ WELLNESS CARD */}
      {data && (tab === "all" || tab === "health") && (
        <section className="space-y-3.5 rounded-[18px] border border-[#C28E3A]/60 bg-[#FFFDF7] p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-extrabold text-white ${weatherMood.badgeColor}`}
            >
              {weatherMood.badge}
            </span>
            <span className="text-[11.5px] font-bold text-[#6E533E]">
              {activeDay?.dayLabel || "Hôm nay"} • {data.city}
            </span>
          </div>

          <h2 className="font-serif-vn text-[16.5px] font-bold leading-snug text-[#7F1D1D]">
            {weatherMood.heading}
          </h2>

          {/* 4 Structured Practical Advice Cards */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[#DFC9A3] bg-[#FFFBF2] p-3">
              <div className="text-[12.5px] font-extrabold text-[#7F1D1D]">
                🧥 Trang phục &amp; Bảo vệ cơ thể
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#2D1B10]">
                {weatherMood.clothing}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DFC9A3] bg-[#FFFBF2] p-3">
              <div className="text-[12.5px] font-extrabold text-[#14532D]">
                🍵 Ẩm thực &amp; Bù nước dưỡng sinh
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#2D1B10]">
                {weatherMood.nutrition}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DFC9A3] bg-[#FFFBF2] p-3">
              <div className="text-[12.5px] font-extrabold text-[#1E3A8A]">
                🏃 Vận động &amp; Không gian sống
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#2D1B10]">
                {weatherMood.activity}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DFC9A3] bg-[#FAF3E3] p-3">
              <div className="text-[12.5px] font-extrabold text-[#92400E]">
                🧭 Xuất hành &amp; Sinh hoạt gia lễ
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#3B2A1E]">
                {weatherMood.outing}
              </p>
            </div>
          </div>

          {/* Expanded Traditional Eastern Medicine Tiết Khí Guide */}
          <div className="space-y-2 rounded-[14px] border border-[#86EFAC] bg-[#F0FDF4] p-3.5 text-[12.5px] leading-relaxed text-[#14532D]">
            <div className="font-serif-vn text-[14.5px] font-bold text-[#15803D]">
              🌿 Dưỡng Sinh Cổ Truyền Theo Tiết {weatherMood.tkName} ({weatherMood.tkDesc})
            </div>
            <p>
              • <strong>Khí hậu &amp; Nông lịch:</strong> {data.todayLunar.tietKhiAdvice}
            </p>
            <p>
              • <strong>Dưỡng tạng &amp; Thực dưỡng Đông y:</strong> {weatherMood.organCare}
            </p>
            <p>
              • <strong>Chăm sóc người lớn tuổi &amp; trẻ nhỏ:</strong> Giữ ấm vùng cổ – ngực – lòng
              bàn chân lúc sáng sớm và chiều tối, uống nước ấm từng ngụm nhỏ, ưu tiên đi bộ thư giãn
              nhẹ nhàng sau khi mặt trời mọc ({weatherMood.sunrise}) và tránh thay đổi nhiệt độ đột ngột.
            </p>
            <p>
              • <strong>Giấc ngủ &amp; Điều hòa tinh thần:</strong> {weatherMood.sleepRoutine}
            </p>
          </div>
        </section>
      )}

      {/* Province / City Selector Modal (Traditional Radio-Card Form) */}
      <TraditionalPickerModal
        open={provincePickerOpen}
        title="Chọn Tỉnh / Thành Phố Xem Thời Tiết"
        options={provinceOptions}
        selectedKey={data?.cityId || cityId}
        searchable
        searchPlaceholder="Tìm nhanh tỉnh/thành (vd: Hà Nội, Đà Nẵng, Đà Lạt...)"
        onSelect={(id) => {
          setGpsCoords(null);
          setCityId(id);
        }}
        onClose={() => setProvincePickerOpen(false)}
      />
      </div>
    </AppShell>
  );
}
