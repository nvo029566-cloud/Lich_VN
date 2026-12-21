"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { LunarDatePickerModal } from "@/components/LunarDatePickerModal";
import {
  TraditionalPickerModal,
  buildYearOptions,
  getCanChiYearName,
} from "@/components/TraditionalPickerModal";
import { EventFolkIcon } from "@/components/TraditionalIcons";

interface BorrowCandidate {
  birthYear: number;
  canChi: string;
  age: number;
  napAm: string;
  hoangOcCung: string;
  relationNote: string;
}

interface NextSafeYear {
  year: number;
  canChi: string;
  hoangOcCung: string;
}

interface TopBestDate {
  solarDate: string;
  solarDay: number;
  solarMonth: number;
  solarYear: number;
  weekdayName: string;
  lunarLabel: string;
  dayCanChi: string;
  starName: string;
  trucName: string;
  saoName: string;
  score: number;
  verdict: string;
  verdictLevel: "EXCELLENT" | "GOOD" | "AVERAGE" | "BAD";
}

interface AuspiciousResult {
  dayInfo: {
    solar: { date: string; day: number; month: number; year: number; weekdayName: string };
    lunar: {
      day: number;
      month: number;
      year: number;
      dayName: string;
      monthName: string;
      yearName: string;
    };
    dayStatus: { isHoangDao: boolean; starName: string };
    truc: { name: string; quality: string };
    sao: { name: string; quality: string };
  };
  category: { id: string; name: string; shortName: string };
  score: number;
  verdict: string;
  verdictLevel: "EXCELLENT" | "GOOD" | "AVERAGE" | "BAD";
  goodFactors: string[];
  warnings: string[];
  ageCheck: {
    birthYear: number;
    targetYear: number;
    targetYearCanChi: string;
    tuoiMu: number;
    hostCanChi: { name: string; animal?: string; napAm: { name: string; element: string } };
    tamTai: { isTamTai: boolean; detail: string };
    kimLau: { isKimLau: boolean; type: string; detail: string };
    hoangOc: { isHoangOc: boolean; cung: string; detail: string };
    canSelfBuild: boolean;
    borrowCandidates: BorrowCandidate[];
    nextSafeYears: NextSafeYear[];
  };
  remediation: string[];
  offerings: string[];
  ritualSteps: string[];
  upcomingBest: TopBestDate[];
}

const EVENT_GROUPS = [
  { id: "ALL", label: "Tất cả (16)" },
  { id: "HOUSE", label: "Nhà cửa (5)" },
  { id: "FAMILY", label: "Hỷ sự & Gia đình (4)" },
  { id: "WORK", label: "Công danh & Tài lộc (4)" },
  { id: "SPIRIT", label: "Tâm linh & Sức khỏe (3)" },
];

const EVENT_CARDS = [
  {
    id: "dong-tho",
    group: "HOUSE",
    name: "Làm Nhà & Động Thổ",
    desc: "Khởi công đào móng, dựng nền đại cát",
    icon: "🏛️",
  },
  {
    id: "cat-noc",
    group: "HOUSE",
    name: "Cất Nóc & Đổ Mái",
    desc: "Lễ Thượng Lương – Đổ mái bằng an khang",
    icon: "🏮",
  },
  {
    id: "nhap-trach",
    group: "HOUSE",
    name: "Nhập Trạch (Về Nhà Mới)",
    desc: "Dọn vào nhà mới, nhóm bếp khai lộc",
    icon: "🏠",
  },
  {
    id: "sua-nha",
    group: "HOUSE",
    name: "Sửa Nhà & Cải Tạo",
    desc: "Đục phá tường, sơn sửa, mở rộng không gian",
    icon: "🔨",
  },
  {
    id: "an-ban-tho",
    group: "HOUSE",
    name: "Lập & Chuyển Bàn Thờ",
    desc: "An vị bát hương gia tiên & Thần Tài",
    icon: "🕯️",
  },
  {
    id: "cuoi-hoi",
    group: "FAMILY",
    name: "Dựng Vợ Gả Chồng",
    desc: "Nạp thái, Ăn hỏi, Rước dâu trăm năm hạnh phúc",
    icon: "囍",
  },
  {
    id: "dam-ngo",
    group: "FAMILY",
    name: "Dạm Ngõ & Ăn Hỏi",
    desc: "Trao duyên hai họ, nạp tài đính ước",
    icon: "💍",
  },
  {
    id: "sinh-con",
    group: "FAMILY",
    name: "Đầy Tháng & Thôi Nôi Bé",
    desc: "Cúng 12 Bà Mụ cầu bình an, khai tâm cho bé",
    icon: "👶",
  },
  {
    id: "mua-xe",
    group: "FAMILY",
    name: "Mua Xe, Mua Đất & Tài Sản",
    desc: "Nhận xe bình an, giao dịch nhà đất thuận buồm",
    icon: "🚗",
  },
  {
    id: "khai-truong",
    group: "WORK",
    name: "Khai Trương & Mở Hàng",
    desc: "Khai lộc đầu năm, mở cửa hàng buôn may bán đắt",
    icon: "🪙",
  },
  {
    id: "ky-hop-dong",
    group: "WORK",
    name: "Ký Kết & Giao Dịch Lớn",
    desc: "Ký hợp đồng kinh doanh, góp vốn, đầu tư",
    icon: "📝",
  },
  {
    id: "xuat-hanh",
    group: "WORK",
    name: "Xuất Hành & Nhậm Chức",
    desc: "Đi xa bình an, nhận công việc mới hanh thông",
    icon: "🧭",
  },
  {
    id: "thi-cu",
    group: "WORK",
    name: "Nhập Học, Thi Cử & Khai Bút",
    desc: "Cầu đỗ đạt, bảng vàng công danh, khai tâm",
    icon: "🎓",
  },
  {
    id: "cung-te",
    group: "SPIRIT",
    name: "Cúng Tế, Giỗ Chạp & Tạ Đất",
    desc: "Phụng sự tổ tiên, tạ đất, cầu an gia đạo",
    icon: "🪔",
  },
  {
    id: "chua-benh",
    group: "SPIRIT",
    name: "Khám Chữa Bệnh & Dưỡng Sinh",
    desc: "Bắt đầu liệu trình điều trị, khám tổng quát",
    icon: "🩺",
  },
  {
    id: "tang-le",
    group: "SPIRIT",
    name: "An Táng & Sang Cát / Bốc Mộ",
    desc: "Cải táng, tu sửa phần mộ gia tiên chuẩn lễ nghi",
    icon: "⚱️",
  },
];

const REGION_OPTIONS = [
  { key: "BAC", label: "Miền Bắc", subtitle: "Phong tục & sắm lễ chuẩn Bắc Bộ" },
  { key: "TRUNG", label: "Miền Trung", subtitle: "Phong tục & sắm lễ chuẩn Trung Bộ" },
  { key: "NAM", label: "Miền Nam", subtitle: "Phong tục & sắm lễ chuẩn Nam Bộ" },
];

const ROLE_OPTIONS = [
  { key: "GIA_CHU", label: "Gia Chủ", subtitle: "Xem hạn tuổi & ngày tốt cho chủ nhà" },
  { key: "VO_CHONG", label: "Vợ / Chồng", subtitle: "Xem tuổi người bạn đời đứng lễ" },
  { key: "MUON_TUOI", label: "Người Mượn Tuổi", subtitle: "Xem theo năm sinh người được mượn tuổi" },
];

const CHI_ANIMALS = [
  "Chuột (Tý)", "Trâu (Sửu)", "Hổ (Dần)", "Mèo (Mão)",
  "Rồng (Thìn)", "Rắn (Tỵ)", "Ngựa (Ngọ)", "Dê (Mùi)",
  "Khỉ (Thân)", "Gà (Dậu)", "Chó (Tuất)", "Lợn (Hợi)",
];

function fmtDmy(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export default function XemNgayPage() {
  const { profile, selectedDate, setSelectedDate, updateProfile } = useApp();
  const [eventId, setEventId] = useState("dong-tho");
  const [eventGroup, setEventGroup] = useState("ALL");
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [birthYear, setBirthYear] = useState<number>(profile.birthYear || 1991);
  const [region, setRegion] = useState<string>(profile.region || "BAC");
  const [role, setRole] = useState<string>("GIA_CHU");
  const [result, setResult] = useState<AuspiciousResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBorrowGuide, setShowBorrowGuide] = useState(false);

  // Modals
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [subPicker, setSubPicker] = useState<"region" | "role" | "year" | null>(null);

  const birthYearOptions = useMemo(() => buildYearOptions(1940, 2024), []);

  useEffect(() => {
    if (profile.birthYear) setBirthYear(profile.birthYear);
    if (profile.region) setRegion(profile.region);
  }, [profile.birthYear, profile.region]);

  const loadCheck = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch<AuspiciousResult>(
        `/auspicious/check?date=${selectedDate}&event=${eventId}&birthYear=${birthYear}&region=${region}`
      );
      setResult(data);
    } finally {
      setLoading(false);
    }
  }, [selectedDate, eventId, birthYear, region]);

  useEffect(() => {
    void loadCheck();
  }, [loadCheck]);

  const handleExportPngCard = () => {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Traditional cream-gold card
    ctx.fillStyle = "#FAF3E3";
    ctx.fillRect(0, 0, 960, 600);
    ctx.strokeStyle = "#8B1E1E";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 924, 564);
    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, 900, 540);

    // Header bar
    ctx.fillStyle = "#7F1D1D";
    ctx.fillRect(30, 30, 900, 82);
    ctx.fillStyle = "#FEF08A";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("LỊCH VIỆT & GIA LỄ — LÁ SỐ XEM NGÀY TỐT", 480, 80);

    // Main details
    ctx.fillStyle = "#1C130B";
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText(
      `${result.category.name} • Ngày ${fmtDmy(result.dayInfo.solar.date)}`,
      480,
      172
    );

    ctx.fillStyle = "#8B1E1E";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(
      `Âm lịch: ${result.dayInfo.lunar.day}/${result.dayInfo.lunar.month}/${result.dayInfo.lunar.year} (${result.dayInfo.lunar.dayName}) • Điểm: ${result.score}/100`,
      480,
      218
    );

    ctx.fillStyle = result.verdictLevel === "BAD" ? "#B91C1C" : "#15803D";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(result.verdict, 480, 276);

    ctx.textAlign = "left";
    ctx.fillStyle = "#3B2A1E";
    ctx.font = "19px sans-serif";
    ctx.fillText(
      `• Gia chủ: ${birthYear} (${result.ageCheck.hostCanChi.name}) — ${result.ageCheck.tuoiMu} tuổi mụ`,
      70,
      340
    );
    ctx.fillText(
      `• Ngày: ${result.dayInfo.dayStatus.starName} • Trực ${result.dayInfo.truc.name} • Sao ${result.dayInfo.sao.name}`,
      70,
      380
    );
    ctx.fillText(
      `• Hạn năm ${result.ageCheck.targetYear}: Tam Tai (${
        result.ageCheck.tamTai.isTamTai ? "Phạm" : "Không phạm"
      }) • Kim Lâu (${result.ageCheck.kimLau.isKimLau ? "Phạm" : "Không phạm"}) • Hoang Ốc (${
        result.ageCheck.hoangOc.cung
      })`,
      70,
      420
    );

    ctx.fillStyle = "#6E533E";
    ctx.font = "italic 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Chúc gia chủ vạn sự hanh thông, cát tường như ý!", 480, 520);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `la-so-xem-ngay-${result.dayInfo.solar.date}.png`;
    a.click();
  };

  const regionLabel =
    region === "NAM" ? "Miền Nam" : region === "TRUNG" ? "Miền Trung" : "Miền Bắc";
  const regionStandard =
    region === "NAM" ? "Chuẩn Nam Bộ" : region === "TRUNG" ? "Chuẩn Trung Bộ" : "Chuẩn Bắc Bộ";
  const roleLabel = ROLE_OPTIONS.find((r) => r.key === role)?.label || "Gia Chủ";
  const targetYear = Number(selectedDate.split("-")[0]) || new Date().getFullYear();
  const tuoiMuPreview = targetYear - birthYear + 1;
  const hostAnimal = CHI_ANIMALS[(birthYear + 8) % 12];

  const isBuildEvent =
    eventId === "dong-tho" ||
    eventId === "cat-noc" ||
    eventId === "nhap-trach" ||
    eventId === "sua-nha";

  const visibleEvents = useMemo(() => {
    const filtered =
      eventGroup === "ALL" ? EVENT_CARDS : EVENT_CARDS.filter((e) => e.group === eventGroup);
    if (eventGroup === "ALL" && !showAllEvents) {
      return filtered.slice(0, 8);
    }
    return filtered;
  }, [eventGroup, showAllEvents]);

  return (
    <AppShell>
      <div className="space-y-3.5">
        {/* TOP CRIMSON 3-SELECTOR STRIP (Matches Image 1) */}
        <div
          className="-mx-3 -mt-3 grid grid-cols-3 gap-1.5 px-3 py-2 shadow-sm"
          style={{
            background: "linear-gradient(180deg, #6D1212 0%, #520D0D 100%)",
            borderBottom: "1.5px solid #D97706",
          }}
        >
          <button
            type="button"
            onClick={() => setSubPicker("region")}
            className="flex cursor-pointer items-center justify-between rounded-[8px] border border-[#D97706]/70 bg-[#4A0E0E] px-2.5 py-1.5 text-xs font-bold text-[#FEF3C7] transition hover:bg-[#5E1414]"
          >
            <span className="truncate">{regionLabel}</span>
            <span className="ml-1 shrink-0 text-[10px] opacity-80">▾</span>
          </button>

          <button
            type="button"
            onClick={() => setSubPicker("role")}
            className="flex cursor-pointer items-center justify-between rounded-[8px] border border-[#D97706]/70 bg-[#4A0E0E] px-2.5 py-1.5 text-xs font-bold text-[#FEF3C7] transition hover:bg-[#5E1414]"
          >
            <span className="truncate">{roleLabel}</span>
            <span className="ml-1 shrink-0 text-[10px] opacity-80">▾</span>
          </button>

          <button
            type="button"
            onClick={() => setSubPicker("year")}
            className="flex cursor-pointer items-center justify-between rounded-[8px] border border-[#D97706]/70 bg-[#4A0E0E] px-2.5 py-1.5 text-xs font-bold text-[#FEF3C7] transition hover:bg-[#5E1414]"
          >
            <span className="truncate">
              {birthYear} ({getCanChiYearName(birthYear)})
            </span>
            <span className="ml-1 shrink-0 text-[10px] opacity-80">▾</span>
          </button>
        </div>

        {/* CARD 1: CHỌN VIỆC ĐẠI SỰ CẦN XEM NGÀY */}
        <section className="rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h1 className="font-serif-vn text-[17px] font-bold text-[#7F1D1D]">
              Chọn Việc Đại Sự Cần Xem Ngày
            </h1>
            <span className="rounded-full border border-[#DFC9A3] bg-[#FAF3E3] px-2.5 py-0.5 text-[11px] font-bold text-[#7F1D1D]">
              {regionLabel}
            </span>
          </div>

          {/* Quick Event Group Filter Pills */}
          <div className="mb-2.5 flex gap-1.5 overflow-x-auto pb-1">
            {EVENT_GROUPS.map((g) => {
              const active = eventGroup === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setEventGroup(g.id)}
                  className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
                    active
                      ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-2xs"
                      : "border border-[#DFC9A3] bg-[#FAF6EC] text-[#5C4028] hover:bg-[#FEF3C7]"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          {/* Traditional Event Cards Grid */}
          <div className="grid grid-cols-2 gap-2">
            {visibleEvents.map((ev) => {
              const active = eventId === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setEventId(ev.id)}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-[13px] border p-2.5 text-left transition ${
                    active
                      ? "border-[1.8px] border-[#8B1E1E] bg-gradient-to-b from-[#FEF9C3] to-[#FDE68A]/75 shadow-sm"
                      : "border-[#DFC9A3] bg-white hover:border-[#C28E3A] hover:bg-[#FAF6EC]"
                  }`}
                >
                  <EventFolkIcon id={ev.id} size={42} />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold leading-snug text-[#7F1D1D]">
                      {ev.name}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#5C4028]">
                      {ev.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {eventGroup === "ALL" && (
            <button
              type="button"
              onClick={() => setShowAllEvents((v) => !v)}
              className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-dashed border-[#C28E3A] bg-[#FAF3E3]/70 py-1.5 text-[12px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
            >
              <span>
                {showAllEvents
                  ? "Thu gọn bớt danh sách việc đại sự ▴"
                  : "Xem thêm 8 việc đại sự khác (Bàn thờ, Sửa nhà, Đầy tháng, Ký hợp đồng, Thi cử...) ▾"}
              </span>
            </button>
          )}

          {/* Date & Birth Year Picker Row */}
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#4A1912]">
                Ngày Dự Định Làm (Âm/Dương):
              </label>
              <button
                type="button"
                onClick={() => setDateModalOpen(true)}
                className="flex w-full cursor-pointer items-center justify-between rounded-[11px] border-[1.5px] border-[#C28E3A] bg-white px-3 py-2 text-left transition hover:bg-[#FAF3E3]"
              >
                <div>
                  <div className="text-[13px] font-extrabold text-[#1C130B]">
                    📅 {fmtDmy(selectedDate)}
                  </div>
                  {result && (
                    <div className="text-[11px] font-bold text-[#8B1E1E]">
                      🌙 Âm: {String(result.dayInfo.lunar.day).padStart(2, "0")}/
                      {String(result.dayInfo.lunar.month).padStart(2, "0")} (
                      {result.dayInfo.lunar.dayName})
                    </div>
                  )}
                </div>
                <span className="text-xs opacity-75">▾</span>
              </button>
            </div>

            <div>
              <label className="mb-1 block text-[12px] font-bold text-[#4A1912]">
                Năm Sinh {roleLabel}:
              </label>
              <button
                type="button"
                onClick={() => setSubPicker("year")}
                className="flex h-[54px] w-full cursor-pointer items-center justify-between rounded-[11px] border-[1.5px] border-[#C28E3A] bg-white px-3 py-2 text-left text-[13px] font-extrabold text-[#1C130B] transition hover:bg-[#FAF3E3]"
              >
                <span className="truncate">
                  {birthYear} – {getCanChiYearName(birthYear)} ({tuoiMuPreview} tuổi)
                </span>
                <span className="shrink-0 text-xs opacity-75">▾</span>
              </button>
            </div>
          </div>

          {result && (
            <p className="mt-2.5 border-t border-[#E5D3B3]/70 pt-2 text-[12px] text-[#4A3525]">
              Bản mệnh gia chủ: Tuổi{" "}
              <strong className="text-[#1C130B]">{result.ageCheck.hostCanChi.name}</strong> (
              {hostAnimal}) • Mệnh{" "}
              <strong className="text-[#7F1D1D]">
                {result.ageCheck.hostCanChi.napAm.name} (Hành{" "}
                {result.ageCheck.hostCanChi.napAm.element})
              </strong>
            </p>
          )}
        </section>

        {loading && !result ? (
          <div className="vn-card flex flex-col items-center justify-center py-12 text-xs text-[#6E533E]">
            <RefreshCw className="mb-2 h-5 w-5 animate-spin text-[#8B1E1E]" />
            Đang luận giải ngày tốt &amp; hạn tuổi...
          </div>
        ) : (
          result && (
            <>
              {/* CARD 2: XEM HẠN TUỔI LÀM NHÀ NĂM (Matches Images 1 & 2) */}
              {isBuildEvent && (
                <section className="space-y-2.5 rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-serif-vn text-[16px] font-bold text-[#7F1D1D]">
                      Xem Hạn Tuổi Làm Nhà Năm {result.ageCheck.targetYear} (
                      {result.ageCheck.targetYearCanChi})
                    </h2>
                    <span
                      className={`rounded-[4px] border-[1.6px] px-2.5 py-0.5 font-serif-vn text-[11px] font-extrabold uppercase tracking-wider ${
                        result.ageCheck.canSelfBuild
                          ? "border-[#8B1E1E] bg-[#FFF5F5] text-[#8B1E1E]"
                          : "border-[#B91C1C] bg-[#FEE2E2] text-[#991B1B]"
                      }`}
                    >
                      {result.ageCheck.canSelfBuild ? "ĐƯỢC TUỔI" : "NÊN MƯỢN TUỔI"}
                    </span>
                  </div>

                  {/* Summary Verdict Banner */}
                  <div
                    className={`rounded-[12px] border p-3 text-[12.5px] leading-relaxed ${
                      result.ageCheck.canSelfBuild
                        ? "border-[#16A34A]/60 bg-[#F0FDF4] text-[#14532D]"
                        : "border-[#DC2626]/50 bg-[#FEF2F2] text-[#7F1D1D]"
                    }`}
                  >
                    <div className="font-extrabold uppercase">
                      {result.ageCheck.canSelfBuild
                        ? `[ĐẠI CÁT] ĐẠI CÁT — TUỔI ${result.ageCheck.hostCanChi.name.toUpperCase()} (${birthYear}) RẤT ĐẸP ĐỂ LÀM NHÀ NĂM ${result.ageCheck.targetYear}`
                        : `[CẦN LƯU Ý] TUỔI ${result.ageCheck.hostCanChi.name.toUpperCase()} (${birthYear}) PHẠM HẠN LÀM NHÀ NĂM ${result.ageCheck.targetYear} — NÊN MƯỢN TUỔI`}
                    </div>
                    <p className="mt-1">
                      {result.ageCheck.canSelfBuild
                        ? `Năm ${result.ageCheck.targetYear} (${result.ageCheck.targetYearCanChi}), gia chủ ${result.ageCheck.tuoiMu} tuổi mụ hoàn toàn KHÔNG phạm Tam Tai, KHÔNG phạm Kim Lâu và đạt cung tốt «${result.ageCheck.hoangOc.cung}» trong Hoang Ốc. Gia chủ tự đứng lễ động thổ, cất nóc sẽ cực kỳ vượng khí!`
                        : `Năm ${result.ageCheck.targetYear} (${result.ageCheck.targetYearCanChi}), gia chủ ${result.ageCheck.tuoiMu} tuổi mụ chưa thật đẹp để tự đứng lễ. Theo cổ tục, gia chủ nên làm thủ tục «Mượn Tuổi Làm Nhà» với một trong các tuổi Đại Cát gợi ý bên dưới.`}
                    </p>
                  </div>

                  {/* 3 Hạn Cards: Tam Tai, Kim Lâu, Hoang Ốc */}
                  <div className="space-y-2 text-[12.5px]">
                    <div className="rounded-[10px] border border-[#E5D3B3] bg-[#FAF6EC]/70 px-3 py-2.5">
                      <strong>1. Hạn Tam Tai: </strong>
                      <span
                        className={`font-extrabold ${
                          result.ageCheck.tamTai.isTamTai ? "text-[#B91C1C]" : "text-[#15803D]"
                        }`}
                      >
                        {result.ageCheck.tamTai.isTamTai ? "Phạm Tam Tai" : "Không phạm (Tốt)"}
                      </span>{" "}
                      — {result.ageCheck.tamTai.detail}.
                    </div>

                    <div className="rounded-[10px] border border-[#E5D3B3] bg-[#FAF6EC]/70 px-3 py-2.5">
                      <strong>2. Hạn Kim Lâu: </strong>
                      <span
                        className={`font-extrabold ${
                          result.ageCheck.kimLau.isKimLau ? "text-[#B91C1C]" : "text-[#15803D]"
                        }`}
                      >
                        {result.ageCheck.kimLau.isKimLau
                          ? result.ageCheck.kimLau.type
                          : "Không phạm Kim Lâu"}
                      </span>{" "}
                      — {result.ageCheck.kimLau.detail} (chia 9 dư {result.ageCheck.tuoiMu % 9}).
                    </div>

                    <div className="rounded-[10px] border border-[#E5D3B3] bg-[#FAF6EC]/70 px-3 py-2.5">
                      <strong>3. Hạn Hoang Ốc: </strong>
                      <span
                        className={`font-extrabold ${
                          result.ageCheck.hoangOc.isHoangOc ? "text-[#B91C1C]" : "text-[#15803D]"
                        }`}
                      >
                        Cung {result.ageCheck.hoangOc.cung}
                      </span>{" "}
                      — {result.ageCheck.hoangOc.detail}
                    </div>
                  </div>

                  {/* Mượn Tuổi Làm Nhà Box (Matches Image 2) */}
                  <div className="space-y-2.5 rounded-[13px] border border-[#D97706]/55 bg-[#FAF3E3]/70 p-3">
                    <div>
                      <div className="font-serif-vn text-[13.5px] font-bold text-[#7F1D1D]">
                        ✦ Gợi Ý Các Tuổi Đẹp Nhất Để «Mượn Tuổi Làm Nhà» Năm{" "}
                        {result.ageCheck.targetYear}:
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[#5C4028]">
                        Các tuổi dưới đây sạch cả 3 hạn Tam Tai – Kim Lâu – Hoang Ốc và tương hợp
                        với mệnh gia chủ. Chạm vào 1 tuổi để xem ngày theo tuổi đó:
                      </p>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {result.ageCheck.borrowCandidates.map((cand) => (
                        <button
                          key={cand.birthYear}
                          type="button"
                          onClick={() => {
                            setRole("MUON_TUOI");
                            setBirthYear(cand.birthYear);
                          }}
                          className="cursor-pointer rounded-[11px] border border-[#C28E3A]/80 bg-white p-2.5 text-left transition hover:border-[#8B1E1E] hover:bg-[#FEF9EC]"
                        >
                          <div className="text-[13px] font-extrabold text-[#7F1D1D]">
                            ✦ {cand.birthYear} – {cand.canChi}
                          </div>
                          <div className="mt-0.5 text-[11.5px] font-semibold text-[#3B2A1E]">
                            {cand.age} tuổi • Cung <strong>{cand.hoangOcCung}</strong>
                          </div>
                          <div className="mt-0.5 text-[11px] font-bold text-[#15803D]">
                            {cand.relationNote}
                          </div>
                        </button>
                      ))}
                    </div>

                    {result.ageCheck.nextSafeYears.length > 0 && (
                      <p className="text-[12px] leading-relaxed text-[#3B2A1E]">
                        • <strong>Nếu gia chủ muốn chờ năm hợp tuổi mình tự làm:</strong> Các năm
                        Đại Cát gần nhất của tuổi {result.ageCheck.hostCanChi.name} ({birthYear})
                        là:{" "}
                        {result.ageCheck.nextSafeYears.map((ny, i) => (
                          <strong key={ny.year} className="text-[#7F1D1D]">
                            {i > 0 ? "  " : ""}Năm {ny.year} ({ny.canChi} – {ny.hoangOcCung})
                          </strong>
                        ))}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowBorrowGuide((v) => !v)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-3 py-2 text-left text-[12px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
                    >
                      <span>
                        {showBorrowGuide ? "▾" : "▸"} ✦ Xem Quy Trình 5 Bước «Mượn Tuổi Làm Nhà»
                        &amp; Giải Nghĩa Kim Lâu – Hoang Ốc – Tam Tai
                      </span>
                    </button>

                    {showBorrowGuide && (
                      <div className="space-y-1.5 rounded-[10px] border border-[#DFC9A3] bg-white p-3 text-[12px] leading-relaxed text-[#2D1B10]">
                        <p>
                          <strong>Bước 1:</strong> Làm giấy bán nhà tượng trưng cho người được mượn
                          tuổi (dâng lên Thần Linh, không mang giá trị pháp lý).
                        </p>
                        <p>
                          <strong>Bước 2:</strong> Khi Động Thổ, người mượn tuổi vào thắp hương khấn
                          vái và cuốc 5–7 nhát đầu tiên; gia chủ tạm lánh mặt khỏi công trình.
                        </p>
                        <p>
                          <strong>Bước 3:</strong> Các lễ quan trọng (Đổ Mái / Cất Nóc) đều do người
                          mượn tuổi đứng khấn thay.
                        </p>
                        <p>
                          <strong>Bước 4:</strong> Khi hoàn thiện Nhập Trạch, người mượn tuổi làm lễ
                          bàn giao và viết giấy chuộc nhà tượng trưng (giá cao hơn giấy bán).
                        </p>
                        <p>
                          <strong>Bước 5:</strong> Gia chủ tự tay rước bát hương Gia Tiên vào nhà
                          mới, đun nước sôi khai hỏa và ở lại tụ khí.
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* CARD 3: 2. KẾT QUẢ XEM NGÀY (Matches Images 2 & 3) */}
              <section className="space-y-3 rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-3.5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif-vn text-[16.5px] font-bold text-[#7F1D1D]">
                    2. Kết Quả Xem Ngày {fmtDmy(result.dayInfo.solar.date)} (Âm lịch:{" "}
                    {result.dayInfo.lunar.day}/{result.dayInfo.lunar.month})
                  </h2>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-extrabold text-white ${
                      result.verdictLevel === "BAD"
                        ? "bg-[#8B1E1E]"
                        : result.verdictLevel === "EXCELLENT"
                        ? "bg-[#15803D]"
                        : "bg-[#B45309]"
                    }`}
                  >
                    {result.score}/100 điểm
                  </span>
                </div>

                {/* Main Verdict Box */}
                <div
                  className={`rounded-[12px] border p-3 ${
                    result.verdictLevel === "BAD"
                      ? "border-[#DC2626]/65 bg-[#FEF2F2] text-[#7F1D1D]"
                      : result.verdictLevel === "EXCELLENT"
                      ? "border-[#16A34A]/65 bg-[#F0FDF4] text-[#14532D]"
                      : "border-[#D97706]/65 bg-[#FFFBEB] text-[#78350F]"
                  }`}
                >
                  <div className="text-[14.5px] font-extrabold uppercase">{result.verdict}</div>
                  <p className="mt-1 text-[12.5px] leading-relaxed">
                    {result.verdictLevel === "BAD"
                      ? "Ngày này phạm yếu tố kỵ quan trọng. Theo phong tục truyền thống, nên dời sang các Ngày Đại Cát được gợi ý bên dưới."
                      : "Ngày có nhiều cát tinh hội tụ, rất thuận lợi để tiến hành đại sự đúng khung giờ Hoàng Đạo."}
                  </p>
                </div>

                {/* Good Factors Green Box */}
                {result.goodFactors.length > 0 && (
                  <div className="rounded-[12px] border border-[#86EFAC] bg-[#F0FDF4] p-3 text-[12.5px] text-[#14532D]">
                    <div className="font-extrabold text-[#15803D]">
                      ✦ Các yếu tố Cát Lợi hội tụ trong ngày:
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {result.goodFactors.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Warnings Rose Box */}
                {result.warnings.length > 0 && (
                  <div className="rounded-[12px] border border-[#FCA5A5] bg-[#FEF2F2] p-3 text-[12.5px] text-[#7F1D1D]">
                    <div className="font-extrabold text-[#B91C1C]">
                      • Các yếu tố Kỵ cần lưu ý:
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {result.warnings.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Top 6 Upcoming Đại Cát Dates Grid (Matches Images 2 & 3) */}
                <div className="space-y-2 rounded-[13px] border border-[#D97706]/60 bg-[#FAF3E3]/70 p-3">
                  <div>
                    <div className="font-serif-vn text-[14px] font-bold text-[#7F1D1D]">
                      ✦ Gợi Ý Top Ngày Đại Cát &amp; Hợp Tuổi Gần Nhất (Chạm để chọn ngày):
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#5C4028]">
                      Đã lọc bỏ toàn bộ ngày Tam Nương, Nguyệt Kỵ, Sát Chủ, Thọ Tử và ngày xung
                      tuổi gia chủ:
                    </p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {result.upcomingBest.map((d) => (
                      <button
                        key={d.solarDate}
                        type="button"
                        onClick={() => setSelectedDate(d.solarDate)}
                        className="cursor-pointer rounded-[11px] border border-[#C28E3A]/80 bg-white p-2.5 text-left transition hover:border-[#8B1E1E] hover:bg-[#FEF9EC]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13.5px] font-extrabold text-[#7F1D1D]">
                            Ngày {d.solarDay}/{d.solarMonth}/{d.solarYear}
                          </span>
                          <span className="rounded-full bg-[#15803D] px-2 py-0.5 text-[11px] font-extrabold text-white">
                            {d.score}đ
                          </span>
                        </div>
                        <div className="mt-0.5 text-[12px] font-bold text-[#1C130B]">
                          Âm lịch: {d.lunarLabel}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[#5C4028]">
                          {d.starName} • Trực {d.trucName} • Sao {d.saoName}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Remediation (Chế Sát) Dashed Box */}
                <div className="space-y-1.5 rounded-[13px] border border-dashed border-[#8B1E1E]/65 bg-[#FAF3E3]/65 p-3 text-[12.5px] leading-relaxed text-[#2D1B10]">
                  <div className="font-serif-vn text-[13.5px] font-bold text-[#8B1E1E]">
                    ✦ Cách Hóa Giải (Chế Sát) Nếu Bắt Buộc Phải Làm Vào Ngày Này:
                  </div>
                  {result.remediation.map((step, i) => (
                    <p key={i}>
                      <strong>{i + 1}.</strong> {step}
                    </p>
                  ))}
                </div>

                {/* 2 Full-Width CTA Buttons (Matches Image 3) */}
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleExportPngCard}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] border-[1.5px] border-[#B45309] py-2.5 text-[13px] font-extrabold text-[#4A1912] shadow-sm transition hover:brightness-105"
                    style={{
                      background: "linear-gradient(180deg, #FBBF24 0%, #D97706 100%)",
                    }}
                  >
                    <span>🖼️ Xuất Thiệp Ảnh Lá Số Ngày Tốt Gửi Zalo / Người Thân</span>
                  </button>

                  <Link
                    href="/van-khan"
                    className="flex w-full items-center justify-center gap-2 rounded-[11px] bg-gradient-to-b from-[#991B1B] to-[#7F1D1D] py-2.5 text-[13px] font-extrabold text-[#FEF3C7] shadow-sm transition hover:brightness-105"
                  >
                    <span>✦ Xem Văn Khấn &amp; Xuất File PDF In Khổ A4 Cho Lễ Này</span>
                  </Link>
                </div>
              </section>

              {/* CARD 4: 3. SẮM LỄ & PHONG TỤC 3 MIỀN (Matches Image 3) */}
              <section className="space-y-3 rounded-[18px] border border-[#C28E3A]/65 bg-[#FFFDF7] p-4 shadow-sm">
                <h2 className="font-serif-vn text-[16px] font-bold text-[#7F1D1D]">
                  3. Sắm Lễ &amp; Phong Tục {regionLabel} ({regionStandard})
                </h2>

                <div className="text-[13px] leading-relaxed text-[#2D1B10]">
                  <div className="font-bold text-[#8B1E1E]">
                    1. Lễ vật cần chuẩn bị theo phong tục địa phương:
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {result.offerings.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#E5D3B3] pt-2.5 text-[13px] leading-relaxed text-[#2D1B10]">
                  <div className="font-bold text-[#8B1E1E]">2. Nghi thức hành lễ chuẩn mực:</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {result.ritualSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
              </section>
            </>
          )
        )}
      </div>

      {/* Unified Traditional Picker Modals */}
      <LunarDatePickerModal
        open={dateModalOpen}
        initialDate={selectedDate}
        title="CHỌN NGÀY DỰ ĐỊNH LÀM (ÂM LỊCH / DƯƠNG LỊCH)"
        onClose={() => setDateModalOpen(false)}
        onConfirm={(iso) => setSelectedDate(iso)}
      />

      <TraditionalPickerModal
        open={subPicker === "region"}
        title="Chọn Vùng Miền Phong Tục"
        options={REGION_OPTIONS}
        selectedKey={region}
        onSelect={(k) => {
          setRegion(k);
          void updateProfile({ region: k as "BAC" | "TRUNG" | "NAM" });
        }}
        onClose={() => setSubPicker(null)}
      />

      <TraditionalPickerModal
        open={subPicker === "role"}
        title="Chọn Vai Trò Đứng Lễ"
        options={ROLE_OPTIONS}
        selectedKey={role}
        onSelect={(k) => setRole(k)}
        onClose={() => setSubPicker(null)}
      />

      <TraditionalPickerModal
        open={subPicker === "year"}
        title={`Chọn Năm Sinh ${roleLabel}`}
        options={birthYearOptions}
        selectedKey={String(birthYear)}
        searchable
        searchPlaceholder="Tìm nhanh năm sinh (vd: 1991, 2005, Ất Dậu...)"
        onSelect={(k) => {
          const y = Number(k);
          setBirthYear(y);
          if (role === "GIA_CHU") {
            void updateProfile({ birthYear: y });
          }
        }}
        onClose={() => setSubPicker(null)}
      />
    </AppShell>
  );
}
