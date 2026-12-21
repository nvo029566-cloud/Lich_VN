"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Compass, Sparkles, RefreshCw, Leaf, Activity, Star, Briefcase, Coins, Heart, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import {
  TraditionalPickerModal,
  buildYearOptions,
  getCanChiYearName,
} from "@/components/TraditionalPickerModal";

interface DailyHoroscope {
  date: string;
  weekdayName?: string;
  lunarShort?: string;
  dayCanChi?: string;
  lunarLabel: string;
  host: {
    birthYear: number;
    tuoiMu?: number;
    gender: string;
    canChi: string;
    chiIndex?: number;
    chiName?: string;
    chiHan?: string;
    animal?: string;
    epithet?: string;
    napAm: { name: string; element: string };
  };
  catKhi: number;
  chiRelation?: string;
  elementRelation?: string;
  forecasts: { work: string; finance: string; family: string };
  luckyColors: string[];
  luckyColorDetail?: string;
  avoidColors: string[];
  gioHoangDao?: Array<{ chiIndex: number; canChi: string; timeRange: string }>;
  gioHoangDaoHopTuoi?: Array<{ chiIndex: number; canChi: string; timeRange: string }>;
  directions: { hyThan: string; taiThan: string };
  zodiacSummary: Array<{ chiIndex?: number; chi: string; animal: string; score: number; status: string }>;
}

function shiftIsoDate(dateStr: string, delta: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

function fmtDmy(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

interface YearlyHoroscope {
  targetYear: number;
  yearCanChi: string;
  host: { birthYear: number; tuoiMu: number; gender: string; canChi: string; napAm: { name: string; element: string } };
  saoChieuMenh: string;
  hanTuoi: { name: string; desc: string };
  vanNien: string;
  compatibilityScore: number;
}

interface LifetimeHoroscope {
  birthYear: number;
  canChi: string;
  gender: string;
  napAm: { name: string; element: string };
  cungPhi: string;
  overview: string;
  career: string;
  loveAndFamily: string;
  luckyDirections: string[];
  peakAges: number[];
}

interface BatTrach {
  birthYear: number;
  gender: string;
  canChi: string;
  cungPhi: string;
  group: string;
  element: string;
  goodDirs: Array<{ dir: string; meaning: string; desc: string }>;
  badDirs: Array<{ dir: string; meaning: string; desc: string }>;
  kitchenAdvice: string;
}

interface FengShuiItems {
  canChi: string;
  napAm: { name: string; element: string };
  plants: string[];
  items: string[];
  avoid: string[];
  placement: string;
}

interface TarotCard {
  position: string;
  name: string;
  vnTitle: string;
  keywords: string;
  love: string;
  career: string;
  finance: string;
}

interface ZodiacSign {
  id: string;
  name: string;
  range: string;
  element: string;
  luckyNum: number;
  trait: string;
  advice: string;
}

interface BiorhythmRes {
  daysLived: number;
  today: { physical: number; emotional: number; intellectual: number; intuitive: number };
  series: Array<{ label: string; isToday: boolean; physical: number; emotional: number; intellectual: number; intuitive: number }>;
}

export default function TuViPage() {
  const { profile, selectedDate, setSelectedDate, updateProfile } = useApp();
  const [subTab, setSubTab] = useState<"daily" | "yearly" | "lifetime" | "fengshui" | "tarot">("daily");
  const [birthYear, setBirthYear] = useState(profile.birthYear);
  const [gender, setGender] = useState<"MALE" | "FEMALE">(profile.gender);
  const [targetYear, setTargetYear] = useState(new Date().getFullYear());
  const [yearPickerOpen, setYearPickerOpen] = useState(false);

  const birthYearOptions = useMemo(() => buildYearOptions(1940, 2024), []);
  const todayIso = useMemo(() => {
    const n = new Date();
    const p = (v: number) => String(v).padStart(2, "0");
    return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
  }, []);

  const [daily, setDaily] = useState<DailyHoroscope | null>(null);
  const [yearly, setYearly] = useState<YearlyHoroscope | null>(null);
  const [lifetime, setLifetime] = useState<LifetimeHoroscope | null>(null);
  const [fengshui, setFengshui] = useState<BatTrach | null>(null);
  const [fsItems, setFsItems] = useState<FengShuiItems | null>(null);

  // Tarot + Zodiac + Biorhythm
  const [tarotCards, setTarotCards] = useState<TarotCard[]>([]);
  const [zodiacs, setZodiacs] = useState<ZodiacSign[]>([]);
  const [selectedZodiac, setSelectedZodiac] = useState<string>("aries");
  const [bioBirthDate, setBioBirthDate] = useState(`${profile.birthYear}-06-15`);
  const [bio, setBio] = useState<BiorhythmRes | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setBirthYear(profile.birthYear);
    setGender(profile.gender);
    setBioBirthDate(`${profile.birthYear}-06-15`);
  }, [profile.birthYear, profile.gender]);

  useEffect(() => {
    setLoading(true);
    if (subTab === "daily") {
      apiFetch<DailyHoroscope>(`/horoscope/daily?date=${selectedDate}&birthYear=${birthYear}&gender=${gender}`)
        .then(setDaily)
        .finally(() => setLoading(false));
    } else if (subTab === "yearly") {
      apiFetch<YearlyHoroscope>(`/horoscope/yearly?year=${targetYear}&birthYear=${birthYear}&gender=${gender}`)
        .then(setYearly)
        .finally(() => setLoading(false));
    } else if (subTab === "lifetime") {
      apiFetch<LifetimeHoroscope>(`/utilities/lifetime-horoscope?birthYear=${birthYear}&gender=${gender}`)
        .then(setLifetime)
        .finally(() => setLoading(false));
    } else if (subTab === "fengshui") {
      Promise.all([
        apiFetch<BatTrach>(`/horoscope/fengshui?birthYear=${birthYear}&gender=${gender}`),
        apiFetch<FengShuiItems>(`/utilities/fengshui-items?birthYear=${birthYear}`),
      ])
        .then(([bt, items]) => {
          setFengshui(bt);
          setFsItems(items);
        })
        .finally(() => setLoading(false));
    } else {
      Promise.all([
        apiFetch<{ zodiacs: ZodiacSign[] }>("/utilities/zodiac"),
        apiFetch<BiorhythmRes>(`/utilities/biorhythm?birthDate=${bioBirthDate}&targetDate=${selectedDate}`),
      ])
        .then(([zRes, bRes]) => {
          setZodiacs(zRes.zodiacs);
          setBio(bRes);
        })
        .finally(() => setLoading(false));
    }
  }, [subTab, selectedDate, birthYear, gender, targetYear, bioBirthDate]);

  const drawTarot = async (mode: "single" | "three") => {
    const res = await apiFetch<{ cards: TarotCard[] }>(`/utilities/tarot?mode=${mode}`);
    setTarotCards(res.cards);
  };

  const activeZodiac = zodiacs.find((z) => z.id === selectedZodiac) || zodiacs[0];
  const topSection: "tuvi" | "fengshui" | "tarot" =
    subTab === "fengshui" ? "fengshui" : subTab === "tarot" ? "tarot" : "tuvi";
  const tuoiMuDisplay = targetYear - birthYear + 1;

  return (
    <AppShell>
      <div className="space-y-3">
        {/* TOP CRIMSON 3-SECTION BAR: Tử Vi | Phong Thủy | Tarot (Exact match to screenshot) */}
        <div
          className="grid grid-cols-3 gap-1.5 rounded-[14px] p-1.5 shadow-sm"
          style={{
            background: "linear-gradient(180deg, #7F1D1D 0%, #5B1010 100%)",
            border: "1.5px solid #D97706",
          }}
        >
          {[
            { id: "tuvi" as const, label: "☯ Tử Vi", target: "daily" as const },
            { id: "fengshui" as const, label: "🧭 Phong Thủy", target: "fengshui" as const },
            { id: "tarot" as const, label: "🃏 Tarot", target: "tarot" as const },
          ].map((item) => {
            const active = topSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubTab(item.target)}
                className={`cursor-pointer rounded-[10px] py-2 text-[13px] font-extrabold transition ${
                  active
                    ? "bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] text-[#7F1D1D] shadow"
                    : "text-[#FEF3C7] hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* SUB-TAB BAR UNDER TỬ VI: Hôm Nay | Năm | Trọn Đời | 12 Cung */}
        {topSection === "tuvi" && (
          <div className="grid grid-cols-4 gap-1 rounded-[12px] border border-[#DFC9A3] bg-[#EFE3CC] p-1">
            {[
              { id: "daily" as const, label: "Hôm Nay" },
              { id: "yearly" as const, label: `Năm ${targetYear}` },
              { id: "lifetime" as const, label: "Trọn Đời" },
              { id: "tarot" as const, label: "12 Cung" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`cursor-pointer rounded-[9px] py-1.5 text-[12px] font-extrabold transition ${
                  subTab === t.id
                    ? "bg-[#7F1D1D] text-[#FEF3C7] shadow-sm"
                    : "text-[#4A3525] hover:bg-white/50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        {/* HERO PAINTING BANNER + BIRTH YEAR & GENDER SELECTOR CARD */}
        <section className="overflow-hidden rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3 shadow-sm">
          <div className="relative flex h-[116px] w-full flex-col justify-end overflow-hidden rounded-[13px] bg-[#2C1810] p-3">
            <img
              src="/images/hoi-an.jpg"
              alt="Hội An cổ truyền"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center saturate-[1.15] brightness-[0.82]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,10,6,0.18) 0%, rgba(20,10,6,0.45) 48%, rgba(20,10,6,0.88) 100%)",
              }}
            />

            {/* Floating Zodiac Badge Top-Right */}
            {daily && (
              <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5 rounded-full border border-[#F59E0B] bg-[#6D1212]/90 px-2.5 py-1 text-[11px] font-bold text-[#FEF3C7] shadow">
                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#4A0B0B] text-[10px] text-[#FDE047]">
                  {daily.host.chiHan || "酉"}
                </span>
                <span>
                  Tuổi {daily.host.chiName || ""} ({daily.host.animal || ""})
                </span>
              </div>
            )}

            <div className="relative z-10">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FDE047]">
                ✦ TỬ VI THEO NGÀY 12 CON GIÁP • CAN CHI &amp; NGŨ HÀNH SINH KHẮC
              </div>
              <div className="mt-0.5 font-serif-vn text-[15.5px] font-extrabold leading-snug text-white">
                {gender === "FEMALE" ? "Nữ Mạng" : "Nam Mạng"} Tuổi{" "}
                {getCanChiYearName(birthYear)} ({birthYear})
                {daily?.host.epithet ? ` – ${daily.host.epithet}` : ""}
              </div>
            </div>
          </div>

          {/* Birth Year & Gender Selector Row */}
          <div className="mt-3 grid gap-2.5 sm:grid-cols-[1.2fr_1fr]">
            <div>
              <label className="mb-1 block text-[11.5px] font-bold text-[#4A1912]">
                Năm Sinh (Âm Lịch):
              </label>
              <button
                type="button"
                onClick={() => setYearPickerOpen(true)}
                className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-3 py-2 text-left text-[13px] font-extrabold text-[#1C130B] transition hover:bg-[#FAF3E3]"
              >
                <span className="truncate">
                  {birthYear} – {getCanChiYearName(birthYear)} ({tuoiMuDisplay} tuổi)
                </span>
                <span className="shrink-0 text-xs opacity-75">▾</span>
              </button>
            </div>

            <div>
              <label className="mb-1 block text-[11.5px] font-bold text-[#4A1912]">
                Bản Mệnh Giới Tính:
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setGender("MALE");
                    void updateProfile({ gender: "MALE" });
                  }}
                  className={`cursor-pointer rounded-[10px] py-2 text-[12.5px] font-extrabold transition ${
                    gender === "MALE"
                      ? "bg-[#7F1D1D] text-[#FEF3C7] shadow-sm"
                      : "border border-[#C28E3A] bg-white text-[#4A3525] hover:bg-[#FAF3E3]"
                  }`}
                >
                  Nam Mạng
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGender("FEMALE");
                    void updateProfile({ gender: "FEMALE" });
                  }}
                  className={`cursor-pointer rounded-[10px] py-2 text-[12.5px] font-extrabold transition ${
                    gender === "FEMALE"
                      ? "bg-[#7F1D1D] text-[#FEF3C7] shadow-sm"
                      : "border border-[#C28E3A] bg-white text-[#4A3525] hover:bg-[#FAF3E3]"
                  }`}
                >
                  Nữ Mạng
                </button>
              </div>
            </div>
          </div>

          {subTab === "yearly" && (
            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E5D3B3] pt-2.5 text-xs">
              <span className="font-bold text-[#4A1912]">Năm xem vận hạn:</span>
              <div className="flex gap-1.5">
                {[2025, 2026, 2027, 2028].map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setTargetYear(y)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-bold ${
                      targetYear === y
                        ? "bg-[#8B1E1E] text-[#FEF3C7]"
                        : "border border-[#DFC9A3] bg-white text-[#4A3525]"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {loading ? (
          <div className="vn-card flex items-center justify-center py-12 text-xs text-[var(--ink-muted)]">
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Đang lập lá số...
          </div>
        ) : subTab === "daily" && daily ? (
          <div className="space-y-3.5">
            {/* MAIN DAILY HOROSCOPE CARD (Exact match to screenshot) */}
            <section className="space-y-3 rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
              {/* Date & Day Switcher Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D3B3]/80 pb-2.5">
                <div>
                  <div className="font-serif-vn text-[15px] font-extrabold text-[#7F1D1D]">
                    {daily.weekdayName || "Hôm nay"}, {fmtDmy(daily.date)}
                  </div>
                  <div className="text-[11.5px] font-semibold text-[#5C4028]">
                    {daily.lunarShort || daily.lunarLabel}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectedDate(shiftIsoDate(selectedDate, -1))}
                    aria-label="Ngày trước"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#C28E3A] bg-white text-[#7F1D1D] hover:bg-[#FEF3C7]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDate(todayIso)}
                    className="cursor-pointer rounded-lg bg-[#8B1E1E] px-3 py-1 text-[11.5px] font-extrabold text-[#FEF3C7] hover:bg-[#6D1212]"
                  >
                    Hôm nay
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDate(shiftIsoDate(selectedDate, 1))}
                    aria-label="Ngày sau"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#C28E3A] bg-white text-[#7F1D1D] hover:bg-[#FEF3C7]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Host Mệnh + 2 Relation Pills + Cát Khí Score Stamp */}
              <div className="flex items-center justify-between gap-2 rounded-[13px] border border-[#E5D3B3] bg-[#FAF6EC]/70 p-3">
                <div className="min-w-0 flex-1">
                  <div className="font-serif-vn text-[15.5px] font-extrabold text-[#7F1D1D]">
                    Tuổi {daily.host.canChi} ({daily.host.birthYear}) • Mệnh{" "}
                    {daily.host.napAm.element}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-bold">
                    {daily.chiRelation && (
                      <span className="rounded-full border border-[#C28E3A]/80 bg-white px-2.5 py-0.5 text-[#5C4028]">
                        {daily.chiRelation}
                      </span>
                    )}
                    {daily.elementRelation && (
                      <span className="rounded-full border border-[#C28E3A]/80 bg-white px-2.5 py-0.5 text-[#5C4028]">
                        {daily.elementRelation}
                      </span>
                    )}
                  </div>
                </div>
                <div className="shrink-0 rounded-[11px] bg-gradient-to-b from-[#991B1B] to-[#6D1212] px-3 py-2 text-center shadow-sm">
                  <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
                    CÁT KHÍ
                  </div>
                  <div className="font-serif-vn text-[18px] font-extrabold leading-tight text-white">
                    {daily.catKhi}/100
                  </div>
                </div>
              </div>

              {/* 3 Stacked Forecast Cards */}
              <div className="space-y-2 text-[12.5px] leading-relaxed">
                <div className="flex items-start gap-2.5 rounded-[12px] border border-[#DFC9A3] bg-white p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/60 bg-[#FFFBEB] text-[#B45309]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-extrabold text-[#7F1D1D]">
                      Công Việc &amp; Giao Dịch Trong Ngày
                    </div>
                    <p className="mt-0.5 text-[#3B2A1E]">{daily.forecasts.work}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] border border-[#DFC9A3] bg-white p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/60 bg-[#FFFBEB] text-[#B45309]">
                    <Coins className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-extrabold text-[#7F1D1D]">Tài Lộc &amp; Tiền Bạc</div>
                    <p className="mt-0.5 text-[#3B2A1E]">{daily.forecasts.finance}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] border border-[#DFC9A3] bg-white p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C]">
                    <Heart className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-extrabold text-[#7F1D1D]">Gia Đạo &amp; Nhân Duyên</div>
                    <p className="mt-0.5 text-[#3B2A1E]">{daily.forecasts.family}</p>
                  </div>
                </div>

                {/* Auspicious Hours Filtered for Host Age */}
                <div className="flex items-start gap-2.5 rounded-[12px] border border-[#DFC9A3] bg-[#FAF6EC]/70 p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DFC9A3] bg-white text-[#8B1E1E]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11.5px] font-bold text-[#6E533E]">
                      Giờ Hoàng Đạo hợp tuổi {daily.host.chiName || ""} hôm nay (đã tránh giờ xung
                      tuổi):
                    </div>
                    <div className="mt-0.5 font-extrabold text-[#7F1D1D]">
                      {(daily.gioHoangDaoHopTuoi || daily.gioHoangDao || [])
                        .map((g) => `${g.canChi.replace("Giờ ", "")} (${g.timeRange})`)
                        .join(" • ")}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2-Column Bottom Row: Directions & Lucky Colors */}
              <div className="grid gap-2 text-[12px] sm:grid-cols-2">
                <div className="rounded-[12px] border border-[#DFC9A3] bg-white p-2.5">
                  <div className="text-[11px] font-semibold text-[#6E533E]">
                    Hướng Xuất Hành Cát Lợi
                  </div>
                  <div className="mt-0.5 font-extrabold text-[#7F1D1D]">
                    Hỷ Thần: {daily.directions.hyThan} • Tài Thần: {daily.directions.taiThan}
                  </div>
                </div>
                <div className="rounded-[12px] border border-[#DFC9A3] bg-white p-2.5">
                  <div className="text-[11px] font-semibold text-[#6E533E]">
                    Sắc Màu Tương Sinh Bản Mệnh
                  </div>
                  <div className="mt-0.5 font-extrabold text-[#15803D]">
                    {daily.luckyColorDetail || daily.luckyColors.join(", ")}
                  </div>
                </div>
              </div>
            </section>

            {/* BẢNG TRA NHANH 12 CON GIÁP NGÀY ... (4x3 Grid matching screenshot) */}
            <section className="rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
              <h3 className="mb-2.5 font-serif-vn text-[15px] font-bold text-[#7F1D1D]">
                Bảng Tra Nhanh 12 Con Giáp Ngày {daily.dayCanChi || ""}
              </h3>
              <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-4">
                {daily.zodiacSummary.map((z) => {
                  const isCurrentHost = z.chi === daily.host.chiName;
                  const isGood = z.status === "Lục Hợp" || z.status === "Tam Hợp";
                  return (
                    <button
                      key={z.chi}
                      type="button"
                      onClick={() => {
                        if (z.chiIndex !== undefined) {
                          // Jump to closest adult birth year of that zodiac (around 1990-2005)
                          const base = 1992;
                          const delta = (z.chiIndex - ((base + 8) % 12) + 12) % 12;
                          setBirthYear(base + delta);
                        }
                      }}
                      className={`cursor-pointer rounded-[11px] border px-2 py-2.5 transition ${
                        isCurrentHost
                          ? "border-[1.8px] border-[#7F1D1D] bg-[#FEF9EC] shadow-xs"
                          : "border-[#DFC9A3] bg-white hover:border-[#C28E3A] hover:bg-[#FAF6EC]"
                      }`}
                    >
                      <div className="text-[12.5px] font-extrabold text-[#4A1912]">
                        Tuổi {z.chi}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] font-bold ${
                          isGood
                            ? "text-[#15803D]"
                            : z.status === "Lưu Tâm"
                            ? "text-[#B45309]"
                            : "text-[#6E533E]"
                        }`}
                      >
                        {z.status} • {z.score}đ
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSubTab("tarot")}
                className="mt-3 w-full cursor-pointer rounded-[11px] border-[1.5px] border-[#8B1E1E]/80 bg-[#FAF6EC] py-2.5 text-[12.5px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
              >
                Mở Trải Bài Tarot &amp; 12 Cung Hoàng Đạo Theo Ngày →
              </button>
            </section>
          </div>
        ) : subTab === "yearly" && yearly ? (
          <section className="vn-card space-y-3 p-4 text-xs">
            <div className="flex items-center justify-between border-b border-[var(--gold-border)]/50 pb-3">
              <div>
                <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                  Tử Vi Năm {yearly.targetYear} ({yearly.yearCanChi})
                </h2>
                <p className="text-[var(--ink-muted)]">
                  {yearly.host.canChi} ({yearly.host.tuoiMu} tuổi mụ) • {yearly.host.napAm.name}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-light)] px-3 py-1.5 text-center">
                <div className="font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">
                  {yearly.compatibilityScore}/10
                </div>
                <div className="text-[10px] text-[var(--ink-muted)]">Tương hợp</div>
              </div>
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Sao Chiếu Mệnh (Cửu Diệu)</div>
              <p className="mt-0.5 font-semibold text-[var(--ink-primary)]">{yearly.saoChieuMenh}</p>
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Hạn Tuổi: {yearly.hanTuoi.name}</div>
              <p className="mt-0.5 text-[var(--ink-secondary)]">{yearly.hanTuoi.desc}</p>
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Vận Niên</div>
              <p className="mt-0.5 text-[var(--ink-secondary)]">{yearly.vanNien}</p>
            </div>
          </section>
        ) : subTab === "lifetime" && lifetime ? (
          <section className="vn-card space-y-3 p-4 text-xs">
            <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
              Tử Vi Trọn Đời — {lifetime.canChi} ({lifetime.birthYear}) • {lifetime.gender}
            </h2>
            <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
              Mệnh {lifetime.napAm.name} ({lifetime.napAm.element}) • Cung Phi {lifetime.cungPhi}
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Tổng Quan Cuộc Đời</div>
              <p className="mt-1 leading-relaxed text-[var(--ink-secondary)]">{lifetime.overview}</p>
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Công Danh &amp; Sự Nghiệp</div>
              <p className="mt-1 text-[var(--ink-secondary)]">{lifetime.career}</p>
            </div>
            <div className="vn-card-warm p-3">
              <div className="font-bold text-[var(--vermilion-dark)]">Tình Duyên &amp; Gia Đạo</div>
              <p className="mt-1 text-[var(--ink-secondary)]">{lifetime.loveAndFamily}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-[var(--gold-light)] px-2.5 py-1 font-bold text-[var(--vermilion-dark)]">
                Các năm đại cát: {lifetime.peakAges.join(", ")} tuổi
              </span>
            </div>
          </section>
        ) : subTab === "fengshui" && fengshui ? (
          <div className="space-y-3.5">
            <section className="vn-card space-y-3.5 p-4 text-xs">
              <div>
                <h2 className="flex items-center gap-1.5 font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                  <Compass className="h-5 w-5 text-[var(--vermilion)]" />
                  Cung Phi {fengshui.cungPhi} ({fengshui.element})
                </h2>
                <p className="text-[var(--ink-muted)]">
                  Thuộc nhóm <strong>{fengshui.group}</strong> • {fengshui.canChi} ({fengshui.gender})
                </p>
              </div>

              <div className="flex flex-col items-center py-2">
                <svg viewBox="0 0 260 260" className="h-60 w-60 drop-shadow-md">
                  <circle cx="130" cy="130" r="122" fill="#FFFDF7" stroke="#C28E3A" strokeWidth="3.5" />
                  {[
                    { dir: "Bắc", short: "BẮC", angle: -90 },
                    { dir: "Đông Bắc", short: "ĐB", angle: -45 },
                    { dir: "Đông", short: "ĐÔNG", angle: 0 },
                    { dir: "Đông Nam", short: "ĐN", angle: 45 },
                    { dir: "Nam", short: "NAM", angle: 90 },
                    { dir: "Tây Nam", short: "TN", angle: 135 },
                    { dir: "Tây", short: "TÂY", angle: 180 },
                    { dir: "Tây Bắc", short: "TB", angle: 225 },
                  ].map((s) => {
                    const goodMatch = fengshui.goodDirs.find((g) => g.dir === s.dir);
                    const badMatch = fengshui.badDirs.find((b) => b.dir === s.dir);
                    const startRad = ((s.angle - 22.5) * Math.PI) / 180;
                    const endRad = ((s.angle + 22.5) * Math.PI) / 180;
                    const midRad = (s.angle * Math.PI) / 180;
                    const rOuter = 114;
                    const rInner = 40;
                    const x1 = 130 + rOuter * Math.cos(startRad);
                    const y1 = 130 + rOuter * Math.sin(startRad);
                    const x2 = 130 + rOuter * Math.cos(endRad);
                    const y2 = 130 + rOuter * Math.sin(endRad);
                    const x3 = 130 + rInner * Math.cos(endRad);
                    const y3 = 130 + rInner * Math.sin(endRad);
                    const x4 = 130 + rInner * Math.cos(startRad);
                    const y4 = 130 + rInner * Math.sin(startRad);
                    const lx = 130 + 78 * Math.cos(midRad);
                    const ly = 130 + 78 * Math.sin(midRad);
                    const isGood = Boolean(goodMatch);
                    return (
                      <g key={s.dir}>
                        <path
                          d={`M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`}
                          fill={isGood ? "#DCFCE7" : "#FEE2E2"}
                          stroke="#C28E3A"
                          strokeWidth="1.2"
                        />
                        <text x={lx} y={ly - 5} textAnchor="middle" dominantBaseline="middle" fill={isGood ? "#15803D" : "#991B1B"} fontSize="9.5" fontWeight="800">
                          {s.short}
                        </text>
                        <text x={lx} y={ly + 7} textAnchor="middle" dominantBaseline="middle" fill={isGood ? "#166534" : "#7F1D1D"} fontSize="7" fontWeight="700">
                          {(goodMatch?.meaning || badMatch?.meaning || "").slice(0, 10)}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="130" cy="130" r="36" fill="#6D1212" stroke="#FBBF24" strokeWidth="2.5" />
                  <text x="130" y="126" textAnchor="middle" fill="#FEF3C7" fontSize="13" fontWeight="bold">
                    {fengshui.cungPhi}
                  </text>
                  <text x="130" y="142" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="600">
                    {fengshui.element}
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {fengshui.goodDirs.map((g) => (
                  <div key={g.dir} className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
                    <div className="font-bold text-emerald-900">
                      {g.dir} • {g.meaning}
                    </div>
                    <div className="mt-0.5 text-[11px] text-emerald-800">{g.desc}</div>
                  </div>
                ))}
              </div>

              <div className="vn-card-warm p-3">
                <div className="font-bold text-[var(--vermilion-dark)]">Gợi ý Đặt Bếp &amp; Ban Thờ</div>
                <p className="mt-1 text-[var(--ink-secondary)]">{fengshui.kitchenAdvice}</p>
              </div>
            </section>

            {fsItems && (
              <section className="vn-card space-y-2.5 p-4 text-xs">
                <h3 className="flex items-center gap-1.5 font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">
                  <Leaf className="h-4 w-4 text-[var(--jade-green)]" />
                  Cây Cảnh &amp; Vật Phẩm Phong Thủy Mệnh {fsItems.napAm.element}
                </h3>
                <div className="vn-card-warm p-2.5">
                  <strong>Cây phong thủy hợp mệnh:</strong> {fsItems.plants.join(" • ")}
                </div>
                <div className="vn-card-warm p-2.5">
                  <strong>Vật phẩm chiêu tài:</strong> {fsItems.items.join(" • ")}
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-800">
                  <strong>Nên tránh:</strong> {fsItems.avoid.join("; ")}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="space-y-3.5 text-xs">
            {/* Tarot Section */}
            <section className="vn-card space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">
                  <Star className="h-4 w-4 text-[var(--gold-bright)]" />
                  Trải Bài Tarot Định Hướng
                </h2>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => drawTarot("single")} className="vn-btn-primary px-3 py-1.5 text-xs">
                    Rút 1 Lá Hôm Nay
                  </button>
                  <button type="button" onClick={() => drawTarot("three")} className="vn-pill-idle rounded-xl px-3 py-1.5 font-bold">
                    Trải 3 Lá
                  </button>
                </div>
              </div>
              {tarotCards.length > 0 && (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {tarotCards.map((c) => (
                    <div key={c.position + c.name} className="vn-card-warm space-y-1 p-3">
                      <div className="text-[10px] font-extrabold uppercase text-[var(--vermilion)]">{c.position}</div>
                      <div className="font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">{c.name}</div>
                      <div className="font-semibold text-[var(--ink-primary)]">{c.vnTitle}</div>
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        <strong>Công việc:</strong> {c.career}
                      </p>
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        <strong>Tình cảm:</strong> {c.love}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 12 Western Zodiacs */}
            <section className="vn-card space-y-2.5 p-4">
              <h3 className="font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">12 Cung Hoàng Đạo</h3>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {zodiacs.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZodiac(z.id)}
                    className={`rounded-xl px-2 py-1.5 text-[11px] font-bold ${
                      selectedZodiac === z.id ? "vn-pill-active" : "vn-pill-idle"
                    }`}
                  >
                    {z.name}
                  </button>
                ))}
              </div>
              {activeZodiac && (
                <div className="vn-card-warm space-y-1 p-3">
                  <div className="font-bold text-[var(--vermilion-dark)]">
                    {activeZodiac.name} ({activeZodiac.range}) • Nguyên tố {activeZodiac.element} • Số may mắn: {activeZodiac.luckyNum}
                  </div>
                  <p className="text-[var(--ink-primary)]">
                    <strong>Tính cách:</strong> {activeZodiac.trait}.
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Lời khuyên:</strong> {activeZodiac.advice}
                  </p>
                </div>
              )}
            </section>

            {/* 4-Cycle Biorhythm */}
            <section className="vn-card space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">
                  <Activity className="h-4 w-4 text-[var(--vermilion)]" />
                  Nhịp Sinh Học 4 Chu Kỳ
                </h3>
                <input
                  type="date"
                  value={bioBirthDate}
                  onChange={(e) => e.target.value && setBioBirthDate(e.target.value)}
                  className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-1 text-xs"
                />
              </div>
              {bio && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 text-center">
                  {[
                    { label: "Sức khỏe (23d)", val: bio.today.physical, color: "text-red-700" },
                    { label: "Cảm xúc (28d)", val: bio.today.emotional, color: "text-amber-700" },
                    { label: "Trí tuệ (33d)", val: bio.today.intellectual, color: "text-blue-700" },
                    { label: "Trực giác (38d)", val: bio.today.intuitive, color: "text-emerald-700" },
                  ].map((item) => (
                    <div key={item.label} className="vn-card-warm p-2.5">
                      <div className="text-[10px] font-semibold text-[var(--ink-muted)]">{item.label}</div>
                      <div className={`mt-1 font-serif-vn text-xl font-bold ${item.color}`}>
                        {item.val > 0 ? `+${item.val}%` : `${item.val}%`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* Traditional Radio-Card Birth Year Picker */}
      <TraditionalPickerModal
        open={yearPickerOpen}
        title="Chọn Năm Sinh (Âm Lịch)"
        options={birthYearOptions}
        selectedKey={String(birthYear)}
        searchable
        searchPlaceholder="Tìm nhanh năm sinh (vd: 1991, 2005, Ất Dậu...)"
        onSelect={(k) => {
          const y = Number(k);
          setBirthYear(y);
          void updateProfile({ birthYear: y });
        }}
        onClose={() => setYearPickerOpen(false)}
      />
    </AppShell>
  );
}
