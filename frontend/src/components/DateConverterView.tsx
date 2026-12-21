"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { apiFetch, FullDayCalendarInfo } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { LunarDatePickerModal } from "@/components/LunarDatePickerModal";
import {
  TraditionalPickerModal,
  LEAP_MONTH_BY_YEAR,
  buildDayOptions,
  buildLunarMonthOptions,
  buildYearOptions,
  useSolarMonthOptions,
} from "@/components/TraditionalPickerModal";

function fmtDmy(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function DateConverterView({ onOpenDay }: { onOpenDay: () => void }) {
  const { selectedDate, setSelectedDate } = useApp();
  const [direction, setDirection] = useState<"lunar" | "solar">("lunar");
  const [day, setDay] = useState(15);
  const [month, setMonth] = useState(1);
  const [year, setYear] = useState(2026);
  const [isLeap, setIsLeap] = useState(false);
  const [result, setResult] = useState<FullDayCalendarInfo | null>(null);
  const [error, setError] = useState("");

  // Custom Picker Modal state ("day" | "month" | "year" | null)
  const [pickerType, setPickerType] = useState<"day" | "month" | "year" | null>(null);

  // Section 2 Milestone Date & Rich Dual-Calendar Modal
  const [milestoneDate, setMilestoneDate] = useState("2027-02-06");
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);

  // Reset leap flag if chosen year doesn't have that leap month
  useEffect(() => {
    const leapM = LEAP_MONTH_BY_YEAR[year];
    if (isLeap && leapM !== month) {
      setIsLeap(false);
    }
  }, [year, month, isLeap]);

  // Auto-convert whenever any value changes
  useEffect(() => {
    let active = true;
    setError("");
    apiFetch<{ result: FullDayCalendarInfo }>(
      `/calendar/convert?type=${direction}&day=${day}&month=${month}&year=${year}&isLeap=${
        direction === "lunar" ? isLeap : false
      }`
    )
      .then((res) => {
        if (active) setResult(res.result);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Ngày không tồn tại");
          setResult(null);
        }
      });
    return () => {
      active = false;
    };
  }, [direction, day, month, year, isLeap]);

  // Unified Traditional Picker Options (with exact Solar lunar-ranges & Lunar leap months)
  const solarMonthOptions = useSolarMonthOptions(
    year,
    pickerType === "month" && direction === "solar"
  );
  const lunarMonthOptions = useMemo(() => buildLunarMonthOptions(year, true), [year]);
  const dayOptions = useMemo(() => buildDayOptions(direction), [direction]);
  const yearOptions = useMemo(() => buildYearOptions(1950, 2050), []);

  const openPicker = (type: "day" | "month" | "year") => {
    setPickerType(type);
  };

  const handlePickerSelect = (key: string) => {
    if (pickerType === "day") {
      setDay(Number(key));
    } else if (pickerType === "month") {
      if (direction === "lunar") {
        const [mStr, leapStr] = key.split("-");
        setMonth(Number(mStr));
        setIsLeap(leapStr === "1");
      } else {
        setMonth(Number(key));
        setIsLeap(false);
      }
    } else if (pickerType === "year") {
      setYear(Number(key));
    }
    setPickerType(null);
  };

  // Exact day difference from currently viewed date (selectedDate) to milestoneDate
  const [sy, sm, sd] = selectedDate.split("-").map(Number);
  const [ty, tm, td] = milestoneDate.split("-").map(Number);
  const diffDays = Math.round(
    (Date.UTC(ty || 2027, (tm || 2) - 1, td || 6) -
      Date.UTC(sy || 2026, (sm || 12) - 1, sd || 13)) /
      86400000
  );

  const monthTriggerLabel =
    direction === "lunar"
      ? isLeap
        ? `Tháng ${month} Nhuận`
        : `Tháng ${month} ÂL`
      : `Tháng ${month}`;

  return (
    <section
      className="relative rounded-[15px] p-[14px] shadow-[0_6px_18px_rgba(127,29,29,0.09)]"
      style={{
        background: "linear-gradient(180deg, #FFFDF7 0%, #FAF3E3 100%)",
        border: "1.5px solid rgba(139, 30, 30, 0.36)",
      }}
    >
      {/* SECTION 1: Tra Cứu Đổi Ngày */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
        <h3 className="m-0 font-serif-vn text-[0.95rem] font-bold text-[#7F1D1D]">
          1. Tra Cứu Đổi Ngày Âm ↔ Dương (Hỗ Trợ Tháng Nhuận)
        </h3>
      </div>

      {/* Exact Mode Toggle Buttons */}
      <div className="mb-2 grid grid-cols-2 gap-[5px]">
        <button
          type="button"
          onClick={() => {
            setDirection("lunar");
            if (day > 30) setDay(30);
          }}
          className="cursor-pointer rounded-[8px] px-2 py-[6px] text-[0.76rem] font-black transition"
          style={{
            background: direction === "lunar" ? "#991B1B" : "#FFFDF7",
            color: direction === "lunar" ? "#FEF08A" : "#4A3728",
            border: "1.5px solid #991B1B",
          }}
        >
          🌙 Đổi Âm ➔ Dương
        </button>
        <button
          type="button"
          onClick={() => {
            setDirection("solar");
            setIsLeap(false);
          }}
          className="cursor-pointer rounded-[8px] px-2 py-[6px] text-[0.76rem] font-black transition"
          style={{
            background: direction === "solar" ? "#991B1B" : "#FFFDF7",
            color: direction === "solar" ? "#FEF08A" : "#4A3728",
            border: "1.5px solid #991B1B",
          }}
        >
          ☀️ Đổi Dương ➔ Âm
        </button>
      </div>

      {/* 3 Custom Select Triggers (Exact grid proportions & styling) */}
      <div
        className="mb-2 grid gap-[5px]"
        style={{
          gridTemplateColumns:
            direction === "lunar" ? "0.92fr 1.12fr 1.12fr" : "0.92fr 1.04fr 1.16fr",
        }}
      >
        <button
          type="button"
          onClick={() => openPicker("day")}
          title={direction === "lunar" ? "Chọn Ngày Âm Lịch" : "Chọn Ngày Dương Lịch"}
          className="flex w-full cursor-pointer items-center justify-between gap-1 overflow-hidden rounded-[8px] border border-[#C28E3A] bg-[#FAF1DE] px-2 py-[7px] text-left text-[0.78rem] font-bold text-[#1C130B] hover:bg-[#F3E3C3]"
        >
          <span className="truncate">Ngày {day}</span>
          <span className="shrink-0 text-[0.78em] opacity-90">▾</span>
        </button>

        <button
          type="button"
          onClick={() => openPicker("month")}
          title={
            direction === "lunar"
              ? "Chọn Tháng Âm Lịch (Tự Động Kèm Tháng Nhuận)"
              : "Chọn Tháng Dương Lịch"
          }
          className="flex w-full cursor-pointer items-center justify-between gap-1 overflow-hidden rounded-[8px] border border-[#C28E3A] bg-[#FAF1DE] px-2 py-[7px] text-left text-[0.78rem] font-bold text-[#1C130B] hover:bg-[#F3E3C3]"
        >
          <span className="truncate">{monthTriggerLabel}</span>
          <span className="shrink-0 text-[0.78em] opacity-90">▾</span>
        </button>

        <button
          type="button"
          onClick={() => openPicker("year")}
          title={direction === "lunar" ? "Chọn Năm Âm Lịch" : "Chọn Năm Dương Lịch"}
          className="flex w-full cursor-pointer items-center justify-between gap-1 overflow-hidden rounded-[8px] border border-[#C28E3A] bg-[#FAF1DE] px-2 py-[7px] text-left text-[0.78rem] font-bold text-[#1C130B] hover:bg-[#F3E3C3]"
        >
          <span className="truncate">Năm {year}</span>
          <span className="shrink-0 text-[0.78em] opacity-90">▾</span>
        </button>
      </div>

      {/* Exact Result Box (#FFFBEB bg, #D97706 border, 2-line Solar->Lunar with Can Chi + Tiết Khí) */}
      <div
        className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[8px] px-[10px] py-[8px] text-[0.82rem]"
        style={{
          background: "#FFFBEB",
          border: "1px solid #D97706",
        }}
      >
        {error ? (
          <span className="font-semibold text-[#991B1B]">{error}</span>
        ) : result ? (
          <>
            <div>
              {direction === "lunar" ? (
                <div>
                  Ngày Âm{" "}
                  <strong>
                    {day}/{month}
                    {isLeap ? " (Nhuận)" : ""}/{year}
                  </strong>{" "}
                  ứng với Dương lịch:{" "}
                  <strong className="text-[0.92rem] text-[#991B1B]">
                    {fmtDmy(result.solar.date)}
                  </strong>
                </div>
              ) : (
                <>
                  <div>
                    Dương lịch{" "}
                    <strong>
                      {String(day).padStart(2, "0")}/{String(month).padStart(2, "0")}/{year}
                    </strong>{" "}
                    là ngày Âm:{" "}
                    <strong className="text-[0.92rem] text-[#991B1B]">
                      {result.lunar.day}/{result.lunar.month}
                      {result.lunar.isLeap ? " (Nhuận)" : ""} năm {result.lunar.yearName}
                    </strong>
                  </div>
                  <div className="mt-0.5 text-[0.75rem] text-[#5C4028]">
                    Ngày {result.lunar.dayName} • Tháng {result.lunar.monthName} • Tiết{" "}
                    {result.tietKhi.name}
                  </div>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedDate(result.solar.date);
                onOpenDay();
              }}
              className="shrink-0 cursor-pointer rounded-[6px] bg-[#991B1B] px-[9px] py-[5px] text-[0.75rem] font-bold text-[#FEF3C7] transition hover:bg-[#7F1D1D]"
            >
              Mở Ngày Này
            </button>
          </>
        ) : (
          <span className="text-[#6E533E]">Đang tính quy đổi...</span>
        )}
      </div>

      {/* SECTION 2: Đếm Khoảng Cách */}
      <h3 className="mb-1.5 mt-0 font-serif-vn text-[0.96rem] font-bold text-[#7F1D1D]">
        2. Đếm Khoảng Cách Từ Ngày Đang Xem ({fmtDmy(selectedDate)}) Tới Ngày Mốc
      </h3>

      <div className="flex flex-wrap items-center gap-2 text-[0.83rem]">
        <button
          type="button"
          onClick={() => setMilestoneModalOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-[10px] py-[7px] text-[0.82rem] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF9EC]"
          style={{
            border: "1.5px solid #991B1B",
            background: "#FFFDF7",
          }}
        >
          <span>📅 {fmtDmy(milestoneDate)} ▾</span>
        </button>

        <div className="font-extrabold text-[#991B1B]">
          {diffDays > 0
            ? `Còn ${diffDays} ngày nữa`
            : diffDays === 0
            ? "Trùng đúng ngày đang xem"
            : `Đã qua ${Math.abs(diffDays)} ngày`}
        </div>
      </div>

      <LunarDatePickerModal
        open={milestoneModalOpen}
        initialDate={milestoneDate}
        onClose={() => setMilestoneModalOpen(false)}
        onConfirm={(iso) => setMilestoneDate(iso)}
      />

      {/* Bottom 2px Dashed Gold Divider + Văn Khấn CTA Button */}
      <div className="mt-[14px] border-t-2 border-dashed border-[#C28E3A] pt-[12px]">
        <Link
          href="/van-khan"
          className="flex w-full items-center justify-center gap-1.5 rounded-[10px] px-[14px] py-[11px] text-[0.88rem] font-black text-[#FEF3C7] shadow-[0_3px_10px_rgba(127,29,29,0.25)] transition hover:brightness-105"
          style={{
            background: "linear-gradient(180deg, #991B1B 0%, #7F1D1D 100%)",
            border: "2px solid #F59E0B",
          }}
        >
          <span>📜 Mở Kho Văn Khấn &amp; In Sớ A4 Chuẩn Cổ Truyền ➔</span>
        </Link>
      </div>

      {/* Unified Traditional Radio-Card Picker Modal */}
      <TraditionalPickerModal
        open={pickerType !== null}
        title={
          pickerType === "day"
            ? direction === "lunar"
              ? "Chọn Ngày Âm Lịch"
              : "Chọn Ngày Dương Lịch"
            : pickerType === "month"
            ? direction === "lunar"
              ? `Chọn Tháng Âm Lịch (Năm ${year})`
              : `Chọn Tháng Dương Lịch (Năm ${year})`
            : direction === "lunar"
            ? "Chọn Năm Âm Lịch"
            : "Chọn Năm Dương Lịch"
        }
        options={
          pickerType === "day"
            ? dayOptions
            : pickerType === "month"
            ? direction === "lunar"
              ? lunarMonthOptions
              : solarMonthOptions
            : yearOptions
        }
        selectedKey={
          pickerType === "day"
            ? String(day)
            : pickerType === "month"
            ? direction === "lunar"
              ? `${month}-${isLeap ? 1 : 0}`
              : String(month)
            : String(year)
        }
        searchable={pickerType === "year"}
        searchPlaceholder="Tìm nhanh năm (vd: 2025, 2026, Bính Ngọ...)"
        onSelect={handlePickerSelect}
        onClose={() => setPickerType(null)}
      />
    </section>
  );
}
