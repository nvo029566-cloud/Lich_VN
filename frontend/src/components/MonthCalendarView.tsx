"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, PlusCircle, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import {
  TraditionalPickerModal,
  buildYearOptions,
  useSolarMonthOptions,
} from "@/components/TraditionalPickerModal";
import {
  GoogleCalendarIcon,
  GoogleCalendarSyncModal,
} from "@/components/GoogleCalendarSyncModal";

interface MonthDayItem {
  solarDate: string;
  solarDay: number;
  weekdayIndex: number;
  lunarDay: number;
  lunarMonth: number;
  lunarIsLeap: boolean;
  dayCanChi: string;
  isHoangDao: boolean;
  holidays: string[];
  hasNotes: boolean;
}

interface MonthResponse {
  year: number;
  month: number;
  yearCanChi: string;
  firstWeekdayIndex: number;
  days: MonthDayItem[];
}

const HEADERS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

function getYearCanChi(y: number) {
  return `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;
}

interface SpecialDayTheme {
  label: string;
  cellClass: string;
  pillClass: string;
  solarClass: string;
  lunarClass: string;
}

function getSpecialDayTheme(
  holidays: string[],
  solarDay: number,
  solarMonth: number,
  lunarDay: number
): SpecialDayTheme | null {
  const h = holidays?.[0] || "";

  if (h) {
    if (h.includes("Tết Nguyên Đán") || h.includes("Ông Táo")) {
      return {
        label: h.includes("Ông Táo") ? "Ông Táo" : "Tết",
        cellClass:
          "border-2 border-[#B91C1C] bg-gradient-to-b from-[#FEE2E2] via-[#FECACA] to-[#FDE68A] shadow-sm",
        pillClass: "bg-[#B91C1C] text-[#FEF08A]",
        solarClass: "text-[#991B1B]",
        lunarClass: "text-[#991B1B]",
      };
    }
    if (h.includes("Giáng Sinh") || h.includes("Noel")) {
      return {
        label: "Noel",
        cellClass:
          "border-2 border-[#15803D] bg-gradient-to-b from-[#DCFCE7] via-[#BBF7D0] to-[#FEE2E2] shadow-sm",
        pillClass: "bg-[#15803D] text-white",
        solarClass: "text-[#14532D]",
        lunarClass: "text-[#B91C1C]",
      };
    }
    if (h.includes("Trung Thu")) {
      return {
        label: "Trung Thu",
        cellClass:
          "border-2 border-[#D97706] bg-gradient-to-b from-[#FEF3C7] via-[#FDE68A] to-[#FED7AA] shadow-sm",
        pillClass: "bg-[#D97706] text-white",
        solarClass: "text-[#9A3412]",
        lunarClass: "text-[#9A3412]",
      };
    }
    if (h.includes("Phật Đản") || h.includes("Vu Lan") || h.includes("Nguyên Tiêu")) {
      return {
        label: h.includes("Vu Lan") ? "Vu Lan" : h.includes("Phật Đản") ? "Phật Đản" : "Nguyên Tiêu",
        cellClass:
          "border-2 border-[#9333EA] bg-gradient-to-b from-[#F3E8FF] via-[#FAE8FF] to-[#FCE7F3] shadow-sm",
        pillClass: "bg-[#7E22CE] text-white",
        solarClass: "text-[#6B21A8]",
        lunarClass: "text-[#7E22CE]",
      };
    }
    if (h.includes("Phụ Nữ") || h.includes("Tình Nhân") || h.includes("Nhà Giáo") || h.includes("Gia Đình")) {
      return {
        label: h.includes("Nhà Giáo") ? "20/11" : `${solarDay}/${solarMonth}`,
        cellClass:
          "border-2 border-[#DB2777] bg-gradient-to-b from-[#FCE7F3] via-[#FBCFE8] to-[#FFF1F2] shadow-sm",
        pillClass: "bg-[#DB2777] text-white",
        solarClass: "text-[#9D174D]",
        lunarClass: "text-[#BE185D]",
      };
    }
    // National holidays (22/12, 30/4, 1/5, 2/9, 10/10, Giỗ Tổ, 1/1...)
    let short = `${solarDay}/${solarMonth}`;
    if (h.includes("QĐND")) short = "22/12";
    else if (h.includes("Hùng Vương")) short = "Giỗ Tổ";
    else if (h.includes("Giải phóng Miền Nam")) short = "30/4";
    else if (h.includes("Quốc Khánh")) short = "2/9";
    else if (h.includes("Đoan Ngọ")) short = "Đoan Ngọ";
    return {
      label: short,
      cellClass:
        "border-2 border-[#DC2626] bg-gradient-to-b from-[#FEE2E2] via-[#FFEDD5] to-[#FEF3C7] shadow-sm",
      pillClass: "bg-[#DC2626] text-[#FEF08A]",
      solarClass: "text-[#B91C1C]",
      lunarClass: "text-[#B91C1C]",
    };
  }

  // Monthly Rằm (15) & Mùng 1 (1)
  if (lunarDay === 15) {
    return {
      label: "Rằm",
      cellClass: "border-[1.5px] border-[#D97706] bg-gradient-to-b from-[#FFFBEB] to-[#FEF3C7]",
      pillClass: "bg-[#D97706] text-white",
      solarClass: "text-[#9A3412]",
      lunarClass: "text-[#B91C1C]",
    };
  }
  if (lunarDay === 1) {
    return {
      label: "Mùng 1",
      cellClass: "border-[1.5px] border-[#C2410C] bg-gradient-to-b from-[#FFF7ED] to-[#FFEDD5]",
      pillClass: "bg-[#C2410C] text-[#FEF3C7]",
      solarClass: "text-[#9A3412]",
      lunarClass: "text-[#B91C1C]",
    };
  }

  return null;
}

export function MonthCalendarView({
  onSelectBloc,
  onOpenNotes,
}: {
  onSelectBloc: () => void;
  onOpenNotes?: () => void;
}) {
  const { selectedDate, setSelectedDate } = useApp();
  const [initY, initM] = selectedDate.split("-").map(Number);
  const [year, setYear] = useState(initY || new Date().getFullYear());
  const [month, setMonth] = useState(initM || new Date().getMonth() + 1);
  const [data, setData] = useState<MonthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [pickerOpen, setPickerOpen] = useState<"month" | "year" | null>(null);
  const [gcalOpen, setGcalOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const solarMonthOptions = useSolarMonthOptions(year, pickerOpen === "month");
  const yearOptions = useMemo(() => buildYearOptions(1900, 2100), []);

  useEffect(() => {
    setLoading(true);
    apiFetch<MonthResponse>(`/calendar/month?year=${year}&month=${month}`)
      .then(setData)
      .finally(() => setLoading(false));
  }, [year, month, reloadTick]);

  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const leadingBlanks = data ? (data.firstWeekdayIndex === 0 ? 6 : data.firstWeekdayIndex - 1) : 0;
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  const [, selM, selD] = selectedDate.split("-");
  const selectedShort = `${Number(selD)}/${Number(selM)}`;

  return (
    <div
      className="rounded-[18px] p-3.5 shadow-[0_4px_16px_rgba(92,64,40,0.09)]"
      style={{
        background: "#FFFDF7",
        border: "1.5px solid rgba(194, 142, 58, 0.55)",
      }}
    >
      {/* Top Month & Year Controls (Exact stretched cream-warm bar from lichvietvn.com) */}
      <div className="mb-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Tháng trước"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#C28E3A] bg-[#FAF1DE] text-[#5C4028] transition hover:bg-[#F3E3C3]"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>

        <button
          type="button"
          onClick={() => setPickerOpen("month")}
          className="flex h-10 flex-1 cursor-pointer items-center justify-between rounded-[12px] border border-[#C28E3A] bg-[#FAF1DE] px-3 font-serif-vn text-sm font-bold text-[#4A1912] transition hover:bg-[#F3E3C3]"
        >
          <span>Tháng {month}</span>
          <span className="text-xs opacity-75">▾</span>
        </button>

        <button
          type="button"
          onClick={() => setPickerOpen("year")}
          className="flex h-10 flex-[1.35] cursor-pointer items-center justify-between rounded-[12px] border border-[#C28E3A] bg-[#FAF1DE] px-3 font-serif-vn text-sm font-bold text-[#4A1912] transition hover:bg-[#F3E3C3]"
        >
          <span className="truncate">
            {year} • {getYearCanChi(year)}
          </span>
          <span className="shrink-0 text-xs opacity-75">▾</span>
        </button>

        <button
          type="button"
          onClick={nextMonth}
          aria-label="Tháng sau"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#C28E3A] bg-[#FAF1DE] text-[#5C4028] transition hover:bg-[#F3E3C3]"
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="mb-1.5 grid grid-cols-7 gap-1.5 text-center text-xs font-extrabold text-[#4A3525]">
        {HEADERS.map((h, i) => (
          <div key={h} className={`py-1 ${i === 6 ? "text-[#B91C1C]" : ""}`}>
            {h}
          </div>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-14 text-xs text-[var(--ink-muted)]">
          <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Đang tải lịch tháng...
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {data?.days.map((d) => {
            const isSelected = d.solarDate === selectedDate;
            const isToday = d.solarDate === todayStr;
            const isSun = d.weekdayIndex === 0;
            const special = getSpecialDayTheme(d.holidays, d.solarDay, month, d.lunarDay);

            let cellStyle = "border border-[#DFC9A3] bg-[#FFFDF7] hover:bg-[#FAF1DE]/70";
            if (isToday) {
              cellStyle = "border-2 border-[#7F1D1D] bg-gradient-to-b from-[#FEF08A] to-[#FDE047] shadow-md";
            } else if (special) {
              cellStyle = `${special.cellClass} ${isSelected ? "ring-2 ring-[#7F1D1D] ring-offset-1" : ""}`;
            } else if (isSelected) {
              cellStyle = "border-2 border-[#8B1E1E] bg-[#FEF3C7] shadow-sm";
            }

            return (
              <button
                key={d.solarDate}
                type="button"
                onClick={() => setSelectedDate(d.solarDate)}
                className={`relative flex min-h-[70px] flex-col items-center justify-between rounded-[12px] px-1 py-1.5 text-center transition ${cellStyle}`}
              >
                {/* Top-right note indicator dot */}
                {d.hasNotes && (
                  <span
                    title="Ngày có ghi chú"
                    className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#15803D]"
                  />
                )}

                {/* Solar Day Number */}
                <span
                  className={`text-[15.5px] font-extrabold leading-none ${
                    isToday
                      ? "text-[#991B1B]"
                      : special
                      ? special.solarClass
                      : isSun
                      ? "text-[#B91C1C]"
                      : "text-[#1C130B]"
                  }`}
                >
                  {d.solarDay}
                </span>

                {/* Middle Colorful Badge: "Hôm nay" or Special Day Pill */}
                {isToday ? (
                  <span className="my-0.5 rounded-full bg-[#7F1D1D] px-2 py-[1.5px] text-[9.5px] font-extrabold leading-tight text-[#FEF3C7] shadow-2xs">
                    Hôm nay
                  </span>
                ) : special ? (
                  <span
                    className={`my-0.5 max-w-full truncate rounded-full px-1.5 py-[1.5px] text-[9.5px] font-extrabold leading-tight shadow-2xs ${special.pillClass}`}
                  >
                    {special.label}
                  </span>
                ) : (
                  <span className="h-2" />
                )}

                {/* Bottom Inline Dot + Lunar Day */}
                <div className="flex items-center justify-center gap-1 leading-none">
                  <span
                    title={d.isHoangDao ? "Ngày Hoàng Đạo" : "Ngày Hắc Đạo"}
                    className={`h-[5.5px] w-[5.5px] shrink-0 rounded-full ${
                      d.isHoangDao ? "bg-[#F59E0B]" : "bg-[#9CA3AF]"
                    }`}
                  />
                  <span
                    className={`text-[11.5px] font-bold ${
                      special
                        ? special.lunarClass
                        : isToday
                        ? "text-[#7F1D1D]"
                        : "text-[#5C4028]"
                    }`}
                  >
                    {d.lunarDay === 1 ? `${d.lunarDay}/${d.lunarMonth}` : d.lunarDay}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Dashed Action Bar (Matches Image 2: Ghi chú + Google Lịch | Về hôm nay + Xem Tờ Bloc) */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-dashed border-[#C28E3A]/85 bg-[#FAF6EC]/70 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => (onOpenNotes ? onOpenNotes() : onSelectBloc())}
            className="flex cursor-pointer items-center gap-1.5 rounded-[10px] border-[1.5px] border-[#8B1E1E] bg-white px-3 py-1.5 text-xs font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Ghi chú {selectedShort}</span>
          </button>

          <button
            type="button"
            onClick={() => setGcalOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-[10px] border-[1.5px] border-[#93C5FD] bg-[#EFF6FF] px-3 py-1.5 text-xs font-extrabold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
          >
            <GoogleCalendarIcon className="h-4 w-4" />
            <span>Google Lịch</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {(selectedDate !== todayStr || year !== now.getFullYear() || month !== now.getMonth() + 1) && (
            <button
              type="button"
              onClick={() => {
                setSelectedDate(todayStr);
                setYear(now.getFullYear());
                setMonth(now.getMonth() + 1);
              }}
              className="cursor-pointer rounded-[10px] border border-[#D97706] bg-[#FEF08A] px-3 py-1.5 text-xs font-extrabold text-[#7F1D1D] transition hover:bg-[#FDE047]"
            >
              Về hôm nay
            </button>
          )}
          <button
            type="button"
            onClick={onSelectBloc}
            className="vn-btn-primary cursor-pointer rounded-[10px] px-4 py-1.5 text-xs"
          >
            Xem Tờ Bloc {selectedShort} →
          </button>
        </div>
      </div>

      {/* Centered Legend */}
      <p className="mt-2.5 text-center text-[11px] font-medium text-[#6E533E]">
        • Chấm vàng: Ngày Hoàng Đạo • Chấm xám: Ngày Hắc Đạo • Chấm góc trên: Ngày có Ghi chú
      </p>

      {/* Unified Traditional Radio-Card Picker Modals */}
      <TraditionalPickerModal
        open={pickerOpen === "month"}
        title={`Chọn Tháng Dương Lịch (Năm ${year})`}
        options={solarMonthOptions}
        selectedKey={String(month)}
        onSelect={(k) => setMonth(Number(k))}
        onClose={() => setPickerOpen(null)}
      />
      <TraditionalPickerModal
        open={pickerOpen === "year"}
        title="Chọn Năm Dương Lịch"
        options={yearOptions}
        selectedKey={String(year)}
        searchable
        searchPlaceholder="Tìm nhanh năm (vd: 2026, Bính Ngọ...)"
        onSelect={(k) => setYear(Number(k))}
        onClose={() => setPickerOpen(null)}
      />

      {/* 2-Way Google Calendar Sync Modal */}
      <GoogleCalendarSyncModal
        open={gcalOpen}
        year={year}
        onClose={() => setGcalOpen(false)}
        onSynced={() => setReloadTick((t) => t + 1)}
      />
    </div>
  );
}
