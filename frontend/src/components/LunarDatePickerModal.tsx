"use client";

import React, { useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { apiFetch, FullDayCalendarInfo } from "@/lib/api";
import {
  TraditionalPickerModal,
  buildDayOptions,
  buildLunarMonthOptions,
  buildYearOptions,
  useSolarMonthOptions,
} from "@/components/TraditionalPickerModal";

interface MonthDayItem {
  solarDate: string;
  solarDay: number;
  weekdayIndex: number;
  lunarDay: number;
  lunarMonth: number;
  lunarIsLeap: boolean;
  isHoangDao: boolean;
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
const LUNAR_MONTH_LABELS = [
  "Tháng Giêng (1 ÂL)",
  "Tháng Hai (2 ÂL)",
  "Tháng Ba (3 ÂL)",
  "Tháng Tư (4 ÂL)",
  "Tháng Năm (5 ÂL)",
  "Tháng Sáu (6 ÂL)",
  "Tháng Bảy (7 ÂL)",
  "Tháng Tám (8 ÂL)",
  "Tháng Chín (9 ÂL)",
  "Tháng Mười (10 ÂL)",
  "Tháng Mười Một (11 ÂL)",
  "Tháng Chạp (12 ÂL)",
];

function getYearCanChi(y: number) {
  return `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;
}

function getLunarDayLabel(d: number) {
  return d <= 10 ? `Mùng ${d}` : `Ngày ${d}`;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export function LunarDatePickerModal({
  open,
  initialDate,
  title = "CHỌN NGÀY MỐC ĐẾM KHOẢNG CÁCH (ÂM / DƯƠNG)",
  onClose,
  onConfirm,
}: {
  open: boolean;
  initialDate: string;
  title?: string;
  onClose: () => void;
  onConfirm: (solarIsoDate: string) => void;
}) {
  const [draftDate, setDraftDate] = useState(initialDate);
  const [initY, initM] = initialDate.split("-").map(Number);
  const [viewYear, setViewYear] = useState(initY || new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(initM || new Date().getMonth() + 1);
  const [mode, setMode] = useState<"calendar" | "quick">("calendar");

  const [dayInfo, setDayInfo] = useState<FullDayCalendarInfo | null>(null);
  const [monthData, setMonthData] = useState<MonthResponse | null>(null);
  const [loadingMonth, setLoadingMonth] = useState(false);

  // Quick-pick state
  const [qType, setQType] = useState<"solar" | "lunar">("lunar");
  const [qDay, setQDay] = useState(1);
  const [qMonth, setQMonth] = useState(1);
  const [qYear, setQYear] = useState(initY || 2027);
  const [qErr, setQErr] = useState("");
  const [subPicker, setSubPicker] = useState<
    "cal-month" | "cal-year" | "quick-day" | "quick-month" | "quick-year" | null
  >(null);

  const calSolarMonthOpts = useSolarMonthOptions(viewYear, subPicker === "cal-month");
  const quickSolarMonthOpts = useSolarMonthOptions(
    qYear,
    subPicker === "quick-month" && qType === "solar"
  );
  const yearOpts = useMemo(() => buildYearOptions(1900, 2100), []);
  const quickDayOpts = useMemo(() => buildDayOptions(qType), [qType]);
  const quickLunarMonthOpts = useMemo(() => buildLunarMonthOptions(qYear, false), [qYear]);

  useEffect(() => {
    if (open) {
      setDraftDate(initialDate);
      const [y, m] = initialDate.split("-").map(Number);
      if (y && m) {
        setViewYear(y);
        setViewMonth(m);
      }
      setMode("calendar");
    }
  }, [open, initialDate]);

  useEffect(() => {
    if (!open) return;
    apiFetch<FullDayCalendarInfo>(`/calendar/day?date=${draftDate}`)
      .then(setDayInfo)
      .catch(() => {});
  }, [open, draftDate]);

  useEffect(() => {
    if (!open || mode !== "calendar") return;
    setLoadingMonth(true);
    apiFetch<MonthResponse>(`/calendar/month?year=${viewYear}&month=${viewMonth}`)
      .then(setMonthData)
      .finally(() => setLoadingMonth(false));
  }, [open, mode, viewYear, viewMonth]);

  if (!open) return null;

  const prevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const jumpToday = () => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
    setDraftDate(iso);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth() + 1);
  };

  const syncQuickFromInfo = (targetType: "solar" | "lunar") => {
    setQType(targetType);
    setQErr("");
    if (!dayInfo) return;
    if (targetType === "lunar") {
      setQDay(dayInfo.lunar.day);
      setQMonth(dayInfo.lunar.month);
      setQYear(dayInfo.lunar.year);
    } else {
      setQDay(dayInfo.solar.day);
      setQMonth(dayInfo.solar.month);
      setQYear(dayInfo.solar.year);
    }
  };

  const applyQuickChange = async (
    nextType: "solar" | "lunar",
    nextDay: number,
    nextMonth: number,
    nextYear: number
  ) => {
    setQDay(nextDay);
    setQMonth(nextMonth);
    setQYear(nextYear);
    setQErr("");
    try {
      const res = await apiFetch<{ result: FullDayCalendarInfo }>(
        `/calendar/convert?type=${nextType}&day=${nextDay}&month=${nextMonth}&year=${nextYear}&isLeap=false`
      );
      const iso = res.result.solar.date;
      setDraftDate(iso);
      setDayInfo(res.result);
      setViewYear(res.result.solar.year);
      setViewMonth(res.result.solar.month);
    } catch (err) {
      setQErr(err instanceof Error ? err.message : "Ngày không tồn tại");
    }
  };

  const leadingBlanks = monthData
    ? monthData.firstWeekdayIndex === 0
      ? 6
      : monthData.firstWeekdayIndex - 1
    : 0;

  const [dy, dm, dd] = draftDate.split("-");

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-[20px] border-2 border-[#D97706] bg-[#FFFDF7] shadow-2xl"
      >
        {/* Top Crimson Header + Dark Maroon Live Preview Card */}
        <div
          className="shrink-0 p-3.5 text-[#FEF3C7]"
          style={{ background: "linear-gradient(180deg, #7F1D1D 0%, #581010 100%)" }}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-vn text-[13px] font-extrabold uppercase leading-snug tracking-wide text-[#FEF08A]">
              ✦ {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="flex shrink-0 flex-col items-center justify-center rounded-[10px] border border-[#F59E0B]/75 bg-black/25 px-3 py-1 text-[11px] font-bold text-[#FEF3C7] hover:bg-black/45"
            >
              <span className="leading-none">✕</span>
              <span>Đóng</span>
            </button>
          </div>

          {/* Inner Dark Maroon Summary Card */}
          <div className="mt-2.5 flex items-center gap-3 rounded-[14px] border border-[#D97706]/65 bg-[#3B0909]/85 p-2.5">
            <div className="flex w-[86px] shrink-0 flex-col items-center justify-center rounded-[12px] border-[1.5px] border-[#F59E0B] bg-[#8B1E1E] py-2 text-center shadow-inner">
              <div className="text-[10px] font-extrabold uppercase text-[#FEF3C7]">
                {dayInfo?.solar.weekdayName || "..."}
              </div>
              <div className="my-0.5 font-serif-vn text-[30px] font-black leading-none text-[#FEF08A]">
                {dd}
              </div>
              <div className="text-[10px] font-bold text-[#FEF3C7]">
                THÁNG {Number(dm)}/{dy}
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-1 text-xs">
              <div className="font-extrabold text-[#86EFAC]">
                🌙 Âm lịch:{" "}
                {dayInfo
                  ? `${pad2(dayInfo.lunar.day)}/${pad2(dayInfo.lunar.month)} • Năm ${dayInfo.lunar.yearName}`
                  : "..."}
              </div>
              <div className="font-bold text-white">
                {dayInfo
                  ? `Ngày ${dayInfo.lunar.dayName} • Tháng ${dayInfo.lunar.monthName}`
                  : "Đang tải chi tiết..."}
              </div>
              {dayInfo && (
                <div
                  className={`text-[11.5px] font-bold ${
                    dayInfo.dayStatus.isHoangDao ? "text-[#FDE047]" : "text-[#FCA5A5]"
                  }`}
                >
                  ★ Ngày {dayInfo.dayStatus.starName} ({dayInfo.dayStatus.isHoangDao ? "Tốt" : "Xấu"})
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5">
          {/* 2 Mode Tabs */}
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode("calendar")}
              className={`rounded-[12px] px-2 py-2.5 text-xs font-extrabold transition ${
                mode === "calendar"
                  ? "bg-[#8B1E1E] text-white shadow-sm"
                  : "border border-[#8B1E1E]/60 bg-white text-[#4A1912] hover:bg-[#FAF3E3]"
              }`}
            >
              📅 Bảng Lịch Âm Dương
            </button>
            <button
              type="button"
              onClick={() => {
                syncQuickFromInfo("lunar");
                setMode("quick");
              }}
              className={`rounded-[12px] px-2 py-2.5 text-xs font-extrabold transition ${
                mode === "quick"
                  ? "bg-[#8B1E1E] text-white shadow-sm"
                  : "border border-[#8B1E1E]/60 bg-white text-[#4A1912] hover:bg-[#FAF3E3]"
              }`}
            >
              🌙 Chọn Nhanh Ngày Âm/Dương
            </button>
          </div>

          {mode === "calendar" ? (
            <div>
              {/* Month/Year Control Bar */}
              <div className="mb-2.5 flex items-center justify-between gap-2 rounded-[12px] border border-[#DFC9A3] bg-[#FAF3E3] p-1.5">
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label="Tháng trước"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#8B1E1E] text-xs font-bold text-[#FEF3C7] hover:bg-[#6D1212]"
                >
                  ◀
                </button>
                <div className="flex flex-1 items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSubPicker("cal-month")}
                    className="flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C28E3A] bg-white px-2.5 text-xs font-bold text-[#4A1912] transition hover:bg-[#FEF3C7]"
                  >
                    <span>Tháng {pad2(viewMonth)}</span>
                    <span className="text-[10px] opacity-75">▾</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubPicker("cal-year")}
                    className="flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C28E3A] bg-white px-2.5 text-xs font-bold text-[#4A1912] transition hover:bg-[#FEF3C7]"
                  >
                    <span>
                      {viewYear} ({getYearCanChi(viewYear)})
                    </span>
                    <span className="text-[10px] opacity-75">▾</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label="Tháng sau"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#8B1E1E] text-xs font-bold text-[#FEF3C7] hover:bg-[#6D1212]"
                >
                  ▶
                </button>
              </div>

              {/* Weekday Headers */}
              <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[11px] font-extrabold text-[#4A3525]">
                {HEADERS.map((h, i) => (
                  <div key={h} className={i === 6 ? "text-[#B91C1C]" : ""}>
                    {h}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              {loadingMonth ? (
                <div className="flex items-center justify-center py-12 text-xs text-[#6E533E]">
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Đang tải lịch...
                </div>
              ) : (
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: leadingBlanks }).map((_, i) => (
                    <div key={`b-${i}`} />
                  ))}
                  {monthData?.days.map((d) => {
                    const isSel = d.solarDate === draftDate;
                    const isSun = d.weekdayIndex === 0;
                    const isLunarRed = d.lunarDay === 1 || d.lunarDay === 15;
                    const lunarLabel =
                      d.lunarDay === 1 || d.lunarDay === 15 || d.solarDay === 1
                        ? `${d.lunarDay}/${d.lunarMonth}`
                        : String(d.lunarDay);

                    return (
                      <button
                        key={d.solarDate}
                        type="button"
                        onClick={() => setDraftDate(d.solarDate)}
                        className={`relative flex min-h-[54px] flex-col items-center justify-center rounded-[10px] border px-1 py-1 transition ${
                          isSel
                            ? "border-2 border-[#D97706] bg-[#8B1E1E] shadow"
                            : isLunarRed
                            ? "border-[#E5D3B3] bg-[#FEF9EC] hover:bg-[#FAF1DE]"
                            : "border-[#E5D3B3] bg-white hover:bg-[#FAF1DE]"
                        }`}
                      >
                        {/* Top-right Green Hoàng Đạo dot (gold when selected) */}
                        {d.isHoangDao && (
                          <span
                            className={`absolute right-1.5 top-1.5 h-[6px] w-[6px] rounded-full ${
                              isSel ? "bg-[#FDE047]" : "bg-[#16A34A]"
                            }`}
                          />
                        )}
                        <span
                          className={`text-[15px] font-extrabold leading-none ${
                            isSel ? "text-[#FEF08A]" : isSun ? "text-[#B91C1C]" : "text-[#1C130B]"
                          }`}
                        >
                          {d.solarDay}
                        </span>
                        <span
                          className={`mt-1 text-[10.5px] font-bold leading-none ${
                            isSel
                              ? "text-[#FEF3C7]"
                              : isLunarRed
                              ? "text-[#B91C1C]"
                              : "text-[#6E533E]"
                          }`}
                        >
                          {lunarLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Bottom Legend */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#1C130B]">• Chấm xanh: Ngày Hoàng Đạo</span>
                <span className="text-[#B91C1C]">Chữ đỏ dưới: Mùng 1 / Rằm Âm lịch</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => syncQuickFromInfo("lunar")}
                  className={`rounded-[11px] px-2.5 py-2.5 text-[12px] font-bold transition ${
                    qType === "lunar"
                      ? "border-[1.8px] border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D] shadow-sm"
                      : "border border-[#C28E3A]/80 bg-white text-[#7F1D1D] hover:bg-[#FAF3E3]"
                  }`}
                >
                  🌙 Nhập Theo Ngày Âm Lịch
                </button>
                <button
                  type="button"
                  onClick={() => syncQuickFromInfo("solar")}
                  className={`rounded-[11px] px-2.5 py-2.5 text-[12px] font-bold transition ${
                    qType === "solar"
                      ? "border-[1.8px] border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D] shadow-sm"
                      : "border border-[#C28E3A]/80 bg-white text-[#7F1D1D] hover:bg-[#FAF3E3]"
                  }`}
                >
                  🗓️ Nhập Theo Ngày Dương Lịch
                </button>
              </div>

              <div className="space-y-3 rounded-[14px] border border-[#DFC9A3] bg-[#FAF3E3]/70 p-3.5">
                <p className="text-[12px] font-bold leading-snug text-[#7F1D1D]">
                  {qType === "lunar"
                    ? "Chọn Ngày, Tháng, Năm Âm Lịch (Tự động quy đổi sang Dương Lịch):"
                    : "Chọn Ngày, Tháng, Năm Dương Lịch (Tự động quy đổi sang Âm Lịch):"}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block text-[11.5px] font-bold text-[#4A3525]">
                      {qType === "lunar" ? "Ngày Âm lịch:" : "Ngày Dương lịch:"}
                    </label>
                    <button
                      type="button"
                      onClick={() => setSubPicker("quick-day")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-2.5 py-2 text-left text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                    >
                      <span className="truncate">
                        {qType === "lunar" ? getLunarDayLabel(qDay) : `Ngày ${qDay}`}
                      </span>
                      <span className="shrink-0 text-[10px] opacity-75">▾</span>
                    </button>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11.5px] font-bold text-[#4A3525]">
                      {qType === "lunar" ? "Tháng Âm lịch:" : "Tháng Dương lịch:"}
                    </label>
                    <button
                      type="button"
                      onClick={() => setSubPicker("quick-month")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-2.5 py-2 text-left text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                    >
                      <span className="truncate">
                        {qType === "lunar" ? LUNAR_MONTH_LABELS[qMonth - 1] : `Tháng ${qMonth}`}
                      </span>
                      <span className="shrink-0 text-[10px] opacity-75">▾</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-bold text-[#4A3525]">
                    {qType === "lunar" ? "Năm Âm lịch:" : "Năm Dương lịch:"}
                  </label>
                  <button
                    type="button"
                    onClick={() => setSubPicker("quick-year")}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-2.5 py-2 text-left text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                  >
                    <span className="truncate">
                      Năm {qYear} – {getYearCanChi(qYear)}
                    </span>
                    <span className="shrink-0 text-[10px] opacity-75">▾</span>
                  </button>
                </div>

                {qErr && <div className="font-semibold text-red-700">{qErr}</div>}
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex shrink-0 items-center gap-2.5 border-t border-[#DFC9A3] bg-[#FAF3E3]/80 p-3">
          <button
            type="button"
            onClick={jumpToday}
            className="shrink-0 rounded-[10px] border border-[#C28E3A] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#7F1D1D] hover:bg-[#FEF3C7]"
          >
            📍 Hôm Nay
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(draftDate);
              onClose();
            }}
            className="flex-1 rounded-[10px] bg-[#8B1E1E] py-2.5 text-xs font-extrabold text-[#FEF3C7] shadow hover:bg-[#6D1212]"
          >
            ✓ Chọn Ngày {dd}/{dm}
            {dayInfo ? ` (Âm: ${pad2(dayInfo.lunar.day)}/${pad2(dayInfo.lunar.month)})` : ""}
          </button>
        </div>
      </div>

      {/* Unified Traditional Radio-Card Picker Modals */}
      <TraditionalPickerModal
        open={subPicker === "cal-month"}
        title={`Chọn Tháng Dương Lịch (Năm ${viewYear})`}
        options={calSolarMonthOpts}
        selectedKey={String(viewMonth)}
        onSelect={(k) => setViewMonth(Number(k))}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "cal-year"}
        title="Chọn Năm Dương Lịch"
        options={yearOpts}
        selectedKey={String(viewYear)}
        searchable
        searchPlaceholder="Tìm nhanh năm (vd: 2026, Bính Ngọ...)"
        onSelect={(k) => setViewYear(Number(k))}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "quick-day"}
        title={qType === "lunar" ? "Chọn Ngày Âm Lịch" : "Chọn Ngày Dương Lịch"}
        options={quickDayOpts}
        selectedKey={String(qDay)}
        onSelect={(k) => applyQuickChange(qType, Number(k), qMonth, qYear)}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "quick-month"}
        title={
          qType === "lunar"
            ? `Chọn Tháng Âm Lịch (Năm ${qYear})`
            : `Chọn Tháng Dương Lịch (Năm ${qYear})`
        }
        options={qType === "lunar" ? quickLunarMonthOpts : quickSolarMonthOpts}
        selectedKey={String(qMonth)}
        onSelect={(k) => applyQuickChange(qType, qDay, Number(k), qYear)}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "quick-year"}
        title={qType === "lunar" ? "Chọn Năm Âm Lịch" : "Chọn Năm Dương Lịch"}
        options={yearOpts}
        selectedKey={String(qYear)}
        searchable
        searchPlaceholder="Tìm nhanh năm (vd: 2026, Bính Ngọ...)"
        onSelect={(k) => applyQuickChange(qType, qDay, qMonth, Number(k))}
        onClose={() => setSubPicker(null)}
      />
    </div>
  );
}
