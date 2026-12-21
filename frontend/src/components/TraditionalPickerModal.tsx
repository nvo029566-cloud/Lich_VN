"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { apiFetch } from "@/lib/api";

export interface TraditionalPickerOption {
  key: string;
  label: string;
  subtitle?: string;
  badge?: string;
  group?: string;
}

export interface TraditionalQuickFilter {
  key: string;
  label: string;
}

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

export const LEAP_MONTH_BY_YEAR: Record<number, number> = {
  1952: 5, 1955: 3, 1957: 8, 1960: 6, 1963: 4, 1966: 3, 1968: 7, 1971: 5,
  1974: 4, 1976: 8, 1979: 6, 1982: 4, 1984: 10, 1987: 6, 1990: 5, 1993: 3,
  1995: 8, 1998: 5, 2001: 4, 2004: 2, 2006: 7, 2009: 5, 2012: 4, 2014: 9,
  2017: 6, 2020: 4, 2023: 2, 2025: 6, 2028: 5, 2031: 3, 2033: 11, 2036: 6,
  2039: 5, 2042: 2, 2044: 7, 2047: 5, 2050: 3,
};

export const LUNAR_MONTH_NAMES = [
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

export function getCanChiYearName(y: number): string {
  return `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;
}

interface YearMonthsApiResponse {
  year: number;
  yearCanChi: string;
  months: {
    month: number;
    lunarRange: string;
    tetDate: string | null;
  }[];
}

const yearMonthsCache = new Map<number, YearMonthsApiResponse["months"]>();

export function useSolarMonthOptions(year: number, active: boolean): TraditionalPickerOption[] {
  const [meta, setMeta] = useState<YearMonthsApiResponse["months"] | null>(
    () => yearMonthsCache.get(year) ?? null
  );

  useEffect(() => {
    if (!active) return;
    const cached = yearMonthsCache.get(year);
    if (cached) {
      setMeta(cached);
      return;
    }
    let mounted = true;
    apiFetch<YearMonthsApiResponse>(`/calendar/year-months?year=${year}`)
      .then((res) => {
        yearMonthsCache.set(year, res.months);
        if (mounted) setMeta(res.months);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [year, active]);

  return useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const m = i + 1;
      const info = meta?.find((x) => x.month === m);
      const isTet = Boolean(info?.tetDate);
      return {
        key: String(m),
        label: `Tháng ${m} / ${year}`,
        subtitle: isTet
          ? `🎉 Mùng 1 Tết Nguyên Đán rơi vào ${info?.tetDate}`
          : info?.lunarRange || `Tháng ${m} Dương lịch năm ${year}`,
        badge: isTet ? "Tết ÂL" : undefined,
      };
    });
  }, [year, meta]);
}

export function buildLunarMonthOptions(year: number, includeLeap = true): TraditionalPickerOption[] {
  const list: TraditionalPickerOption[] = [];
  const leapM = includeLeap ? LEAP_MONTH_BY_YEAR[year] : undefined;
  const subMap: Record<number, string> = {
    1: "Tháng Giêng • Khởi đầu năm mới Âm lịch",
    4: "Tháng Tư • Mùa Phật Đản",
    5: "Tháng Năm • Tết Đoan Ngọ (5/5 ÂL)",
    7: "Tháng Bảy • Mùa Vu Lan Báo Hiếu",
    8: "Tháng Tám • Tết Trung Thu (15/8 ÂL)",
    12: "Tháng Chạp • Tất niên & tiễn Ông Công Ông Táo",
  };

  for (let m = 1; m <= 12; m++) {
    list.push({
      key: includeLeap ? `${m}-0` : String(m),
      label: LUNAR_MONTH_NAMES[m - 1],
      subtitle: subMap[m] || `Tháng ${m} Âm lịch năm ${year} (${getCanChiYearName(year)})`,
      badge: m === 1 ? "Đầu năm" : m === 12 ? "Chạp" : undefined,
    });
    if (leapM === m) {
      list.push({
        key: `${m}-1`,
        label: `Tháng ${m} Nhuận (${m}N ÂL)`,
        subtitle: `Tháng ${m} Nhuận Âm lịch năm ${year} (${getCanChiYearName(year)})`,
        badge: "Nhuận",
      });
    }
  }
  return list;
}

export function buildYearOptions(minYear = 1900, maxYear = 2100): TraditionalPickerOption[] {
  const currentYear = new Date().getFullYear();
  const list: TraditionalPickerOption[] = [];
  for (let y = maxYear; y >= minYear; y--) {
    const lm = LEAP_MONTH_BY_YEAR[y];
    const cc = getCanChiYearName(y);
    list.push({
      key: String(y),
      label: `Năm ${y} • ${cc}`,
      subtitle: lm
        ? `Can Chi: ${cc} • Có tháng ${lm} Nhuận Âm lịch`
        : `Can Chi: ${cc} • Năm thường (12 tháng Âm lịch)`,
      badge: y === currentYear ? "Hiện tại" : lm ? `Nhuận T.${lm}` : undefined,
    });
  }
  return list;
}

export function buildDayOptions(type: "lunar" | "solar"): TraditionalPickerOption[] {
  const maxD = type === "lunar" ? 30 : 31;
  return Array.from({ length: maxD }, (_, i) => {
    const d = i + 1;
    if (type === "lunar") {
      const label = d <= 10 ? `Mùng ${d}` : `Ngày ${d}`;
      const sub =
        d === 1
          ? "Ngày Sóc • Mùng 1 đầu tháng Âm lịch"
          : d === 15
          ? "Ngày Vọng • Rằm giữa tháng Âm lịch"
          : d === 30
          ? "Ngày cuối tháng đủ Âm lịch"
          : `Ngày ${d} Âm lịch`;
      return {
        key: String(d),
        label,
        subtitle: sub,
        badge: d === 1 ? "Mùng 1" : d === 15 ? "Rằm" : undefined,
      };
    }
    return {
      key: String(d),
      label: `Ngày ${d}`,
      subtitle: `Ngày ${d} Dương lịch`,
    };
  });
}

export function TraditionalPickerModal({
  open,
  title,
  options,
  selectedKey,
  searchable = false,
  searchPlaceholder = "Tìm nhanh...",
  quickFilters,
  onSelect,
  onClose,
}: {
  open: boolean;
  title: string;
  options: TraditionalPickerOption[];
  selectedKey: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  quickFilters?: TraditionalQuickFilter[];
  onSelect: (key: string) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState("ALL");
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      setSearch("");
      setActiveGroup("ALL");
      const timer = window.setTimeout(() => {
        activeItemRef.current?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return options.filter((o) => {
      if (activeGroup !== "ALL" && o.group && o.group !== activeGroup) return false;
      if (!q) return true;
      return (
        o.label.toLowerCase().includes(q) ||
        (o.subtitle && o.subtitle.toLowerCase().includes(q)) ||
        (o.badge && o.badge.toLowerCase().includes(q))
      );
    });
  }, [options, search, activeGroup]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-[430px] flex-col overflow-hidden rounded-[18px] border-2 border-[#8B1E1E] bg-[#FFFDF7] shadow-2xl"
        style={{
          outline: "1.5px solid rgba(217, 119, 6, 0.78)",
          outlineOffset: "-4px",
        }}
      >
        {/* Top Crimson Header Bar matching lichvietvn.com */}
        <div
          className="flex shrink-0 items-center justify-between gap-2 px-3.5 py-2.5 text-[#FEF08A]"
          style={{
            background: "linear-gradient(90deg, #6D1212 0%, #8B1E1E 50%, #6D1212 100%)",
            borderBottom: "2px solid #D97706",
          }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 text-[13px] text-[#F59E0B]">❖</span>
            <h3 className="truncate text-[14px] font-extrabold tracking-wide text-[#FEF08A]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer rounded-[8px] border border-[#D97706]/80 bg-[#520D0D]/80 px-2.5 py-1 text-[11.5px] font-extrabold text-[#FEF08A] transition hover:bg-[#6D1212]"
          >
            ← Đóng
          </button>
        </div>

        {/* Optional Quick Search & Chọn Nhanh Chips */}
        {(searchable || (quickFilters && quickFilters.length > 0)) && (
          <div className="shrink-0 space-y-2 border-b border-[#E5D3B3] bg-[#FDF7E8] px-3 py-2.5">
            {searchable && (
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B5E34]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-xl border border-[#C28E3A]/80 bg-white py-2 pl-9 pr-3 text-[13px] font-medium text-[#1C130B] outline-none focus:border-[#8B1E1E]"
                />
              </div>
            )}

            {quickFilters && quickFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[12px] font-bold text-[#6B4E35]">Chọn nhanh:</span>
                {quickFilters.map((qf) => {
                  const active = activeGroup === qf.key;
                  return (
                    <button
                      key={qf.key}
                      type="button"
                      onClick={() => setActiveGroup(qf.key)}
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold transition ${
                        active
                          ? "bg-[#7B1113] text-white shadow-sm"
                          : "border border-[#DFC79A] bg-white text-[#4A2511] hover:bg-[#FAF0D8]"
                      }`}
                    >
                      {qf.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Scrollable Radio Option Cards (matching crimson-gold Đang chọn design) */}
        <div className="flex-1 space-y-2 overflow-y-auto bg-[#FFFBF2] p-3">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-semibold text-[#6E533E]">
              Không tìm thấy mục phù hợp.
            </div>
          ) : (
            filtered.map((opt) => {
              const isSel = opt.key === selectedKey;
              return (
                <button
                  key={opt.key}
                  ref={isSel ? activeItemRef : undefined}
                  type="button"
                  onClick={() => {
                    onSelect(opt.key);
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-[14px] border px-3.5 py-3 text-left transition ${
                    isSel
                      ? "border-[#D97706] bg-gradient-to-r from-[#8E1619] to-[#730F12] text-white shadow-md"
                      : "border-[#E2CFA8] bg-white text-[#1C130B] hover:border-[#C28E3A] hover:bg-[#FAF3E3]/70"
                  }`}
                >
                  {/* Custom Radio Indicator with Gold Star when Selected */}
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold transition ${
                      isSel
                        ? "border-[#FDE047] bg-[#FACC15] text-[#7B1113]"
                        : "border-[#B47D3B] bg-white text-transparent"
                    }`}
                  >
                    ✦
                  </span>

                  {/* Label + Rich Subtitle */}
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[14px] font-extrabold leading-snug ${
                        isSel ? "text-white" : "text-[#1C130B]"
                      }`}
                    >
                      {opt.label}
                    </div>
                    {opt.subtitle && (
                      <div
                        className={`mt-0.5 text-[11.5px] font-medium leading-snug ${
                          isSel ? "text-[#FDE68A]" : "text-[#6E533E]"
                        }`}
                      >
                        {opt.subtitle}
                      </div>
                    )}
                  </div>

                  {/* Right Badge: Đang chọn (when selected) or optional gold badge */}
                  {isSel ? (
                    <span className="shrink-0 rounded-full border border-[#FACC15]/75 bg-[#5E0B0D]/75 px-2.5 py-0.5 text-[11px] font-bold text-[#FEF08A]">
                      Đang chọn
                    </span>
                  ) : (
                    opt.badge && (
                      <span className="shrink-0 rounded-full border border-[#D97706] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#8B1E1E]">
                        {opt.badge}
                      </span>
                    )
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
