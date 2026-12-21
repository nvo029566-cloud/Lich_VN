"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, Check, CheckCircle2, Download, Upload, X } from "lucide-react";
import { apiFetch } from "@/lib/api";

const SAMPLE_GOOGLE_VN_ICAL =
  "https://calendar.google.com/calendar/ical/vi.vietnamese%23holiday%40group.v.calendar.google.com/public/basic.ics";

export function GoogleCalendarIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="17" rx="3.2" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
      <path d="M2.5 8.5H21.5" stroke="#2563EB" strokeWidth="1.6" />
      <rect x="3.4" y="4.9" width="17.2" height="3.2" rx="1.6" fill="#2563EB" />
      <path d="M16.5 4.9H19C19.9 4.9 20.6 5.6 20.6 6.5V8.1H16.5V4.9Z" fill="#DC2626" />
      <path d="M8.2 13.4H14.5M14.5 13.4L12.6 11.5M14.5 13.4L12.6 15.3" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.8 17.4H9.5M9.5 17.4L11.4 15.5M9.5 17.4L11.4 19.3" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GoogleCalendarSyncModal({
  open,
  year,
  onClose,
  onSynced,
}: {
  open: boolean;
  year: number;
  onClose: () => void;
  onSynced?: () => void;
}) {
  // Section 1: 1-tap holiday sync
  const [syncNational, setSyncNational] = useState(true);
  const [syncTraditional, setSyncTraditional] = useState(true);
  const [syncInternational, setSyncInternational] = useState(false);
  const [reminderMode, setReminderMode] = useState<"silent" | "alarm">("silent");
  const [syncingHolidays, setSyncingHolidays] = useState(false);

  // Section 2: Import .ics / .zip or iCal URL
  const [importAlarm, setImportAlarm] = useState(false);
  const [includePast, setIncludePast] = useState(false);
  const [icalUrl, setIcalUrl] = useState("");
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Section 3: Export count
  const [existingCount, setExistingCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadCounts = async () => {
    try {
      const [notesRes, memRes] = await Promise.all([
        apiFetch<{ stats: { total: number } }>("/notes"),
        apiFetch<{ memorials: unknown[] }>("/memorials"),
      ]);
      setExistingCount((notesRes.stats?.total || 0) + (memRes.memorials?.length || 0));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (open) {
      setStatusMsg(null);
      void loadCounts();
    }
  }, [open]);

  if (!open) return null;

  const handleSyncHolidays = async () => {
    if (!syncNational && !syncTraditional && !syncInternational) {
      setStatusMsg({ type: "err", text: "Vui lòng chọn ít nhất 1 bộ ngày lễ để đồng bộ." });
      return;
    }
    setSyncingHolidays(true);
    setStatusMsg(null);
    try {
      const res = await apiFetch<{ addedCount: number; skippedCount: number }>("/notes/sync-holidays", {
        method: "POST",
        body: JSON.stringify({
          year,
          national: syncNational,
          traditional: syncTraditional,
          international: syncInternational,
          reminder: reminderMode === "alarm",
        }),
      });
      setStatusMsg({
        type: "ok",
        text: `Đã đồng bộ thành công ${res.addedCount} ngày lễ năm ${year} vào Lịch Việt${
          res.skippedCount > 0 ? ` (${res.skippedCount} mục đã có sẵn)` : ""
        }.`,
      });
      await loadCounts();
      onSynced?.();
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Không thể đồng bộ ngày lễ.",
      });
    } finally {
      setSyncingHolidays(false);
    }
  };

  const handleFileImport = async (file: File) => {
    setImporting(true);
    setStatusMsg(null);
    try {
      const text = await file.text();
      if (!text.includes("BEGIN:VEVENT")) {
        setStatusMsg({
          type: "err",
          text: file.name.toLowerCase().endsWith(".zip")
            ? "Vui lòng giải nén tệp .zip và chọn tệp .ics bên trong để nhập chính xác."
            : "Tệp .ics không chứa sự kiện hợp lệ (BEGIN:VEVENT).",
        });
        return;
      }
      const res = await apiFetch<{ addedCount: number; skippedCount: number }>("/notes/import-ics", {
        method: "POST",
        body: JSON.stringify({
          icsText: text,
          includePast,
          reminder: importAlarm,
        }),
      });
      setStatusMsg({
        type: "ok",
        text: `Đã nhập ${res.addedCount} sự kiện từ "${file.name}"${
          res.skippedCount > 0 ? ` (${res.skippedCount} mục trùng đã bỏ qua)` : ""
        }.`,
      });
      await loadCounts();
      onSynced?.();
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Không thể đọc tệp .ics.",
      });
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleImportIcalUrl = async () => {
    if (!icalUrl.trim()) {
      setStatusMsg({ type: "err", text: "Vui lòng dán địa chỉ iCal (.ics) hoặc bấm Điền mẫu Link Lễ VN." });
      return;
    }
    setImporting(true);
    setStatusMsg(null);
    try {
      const res = await apiFetch<{ addedCount: number; skippedCount: number }>("/notes/import-ical-url", {
        method: "POST",
        body: JSON.stringify({
          url: icalUrl.trim(),
          includePast,
          reminder: importAlarm,
        }),
      });
      setStatusMsg({
        type: "ok",
        text: `Đã đồng bộ ${res.addedCount} sự kiện từ đường dẫn iCal Google Lịch${
          res.skippedCount > 0 ? ` (${res.skippedCount} mục đã có)` : ""
        }.`,
      });
      await loadCounts();
      onSynced?.();
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Không thể đồng bộ từ đường dẫn iCal.",
      });
    } finally {
      setImporting(false);
    }
  };

  const handleExportIcs = async () => {
    try {
      const data = await apiFetch<{
        notes: Array<{
          id: string;
          title: string;
          content: string;
          solarDate: string;
          category: string;
        }>;
      }>("/notes");
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Lich Viet & Gia Le//VN",
        "CALSCALE:GREGORIAN",
        "X-WR-CALNAME:Lịch Việt & Gia Lễ",
      ];
      for (const n of data.notes || []) {
        const ymd = (n.solarDate || "").replace(/-/g, "");
        if (!/^\d{8}$/.test(ymd)) continue;
        lines.push("BEGIN:VEVENT");
        lines.push(`UID:${n.id}@lichvietgiale`);
        lines.push(`DTSTART;VALUE=DATE:${ymd}`);
        lines.push(`SUMMARY:${(n.title || "Sự kiện").replace(/\r?\n/g, " ")}`);
        if (n.content) lines.push(`DESCRIPTION:${n.content.replace(/\r?\n/g, "\\n")}`);
        lines.push("END:VEVENT");
      }
      lines.push("END:VCALENDAR");
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `lich-viet-gia-le-${year}.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatusMsg({ type: "ok", text: "Đã tải tệp lich-viet-gia-le.ics về máy để nhập vào Google Lịch / iPhone." });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Lỗi khi xuất tệp .ics.",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-[470px] flex-col overflow-hidden rounded-[20px] border-2 border-[#C28E3A] bg-[#FFFDF7] shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-2.5 border-b border-[#E5D3B3] bg-[#FFFBF2] px-4 py-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#BFDBFE] bg-[#EFF6FF]">
              <GoogleCalendarIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif-vn text-[16px] font-extrabold leading-tight text-[#8B1E1E]">
                Đồng Bộ 2 Chiều Google Lịch
              </h3>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#6E533E]">
                Đưa Ngày Lễ &amp; Sự Kiện từ Google Lịch vào App hoặc xuất ngược lại
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C28E3A]/80 bg-white text-[#6E533E] transition hover:bg-[#FAF3E3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
          {statusMsg && (
            <div
              className={`rounded-[12px] border px-3 py-2 text-[12px] font-semibold ${
                statusMsg.type === "ok"
                  ? "border-[#16A34A]/45 bg-[#F0FDF4] text-[#14532D]"
                  : "border-[#DC2626]/45 bg-[#FEF2F2] text-[#991B1B]"
              }`}
            >
              {statusMsg.text}
            </div>
          )}

          {/* SECTION 1: 1-Tap Holiday Sync */}
          <div className="space-y-2.5 rounded-[14px] border border-[#DFC9A3] bg-[#FFFDF7] p-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#FECACA] bg-[#FEF2F2] text-[13px]">
                🗓️
              </span>
              <div>
                <h4 className="text-[13.5px] font-extrabold text-[#8B1E1E]">
                  1. Đồng Bộ Ngày Lễ Từ Google Lịch Vào App (1 Chạm)
                </h4>
                <p className="text-[11px] font-medium text-[#6E533E]">
                  Hiển thị trực tiếp trên Lịch Tháng, Tờ Lịch Ngày &amp; Sổ Ghi Chú
                </p>
              </div>
            </div>

            {/* Checkbox Card 1: 22 National Holidays */}
            <label
              className={`flex cursor-pointer items-start gap-2.5 rounded-[11px] border p-2.5 transition ${
                syncNational
                  ? "border-[#8B1E1E] bg-[#FEF9EC]"
                  : "border-[#E2CFA8] bg-white hover:bg-[#FAF3E3]/50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition ${
                  syncNational
                    ? "border-[#8B1E1E] bg-[#8B1E1E] text-white"
                    : "border-[#B89D7A] bg-white"
                }`}
              >
                {syncNational && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
              <input
                type="checkbox"
                checked={syncNational}
                onChange={(e) => setSyncNational(e.target.checked)}
                className="sr-only"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#1C130B]">
                    Ngày Lễ Quốc Gia &amp; Kỷ Niệm Việt Nam
                  </span>
                  <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[10.5px] font-bold text-[#B91C1C]">
                    22 ngày lễ
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6E533E]">
                  Trọn bộ ngày lễ chính thức theo lịch Ngày lễ ở Việt Nam của Google Lịch
                </p>
              </div>
            </label>

            {/* Checkbox Card 2: 10 Traditional Lunar Holidays */}
            <label
              className={`flex cursor-pointer items-start gap-2.5 rounded-[11px] border p-2.5 transition ${
                syncTraditional
                  ? "border-[#8B1E1E] bg-[#FEF9EC]"
                  : "border-[#E2CFA8] bg-white hover:bg-[#FAF3E3]/50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition ${
                  syncTraditional
                    ? "border-[#8B1E1E] bg-[#8B1E1E] text-white"
                    : "border-[#B89D7A] bg-white"
                }`}
              >
                {syncTraditional && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
              <input
                type="checkbox"
                checked={syncTraditional}
                onChange={(e) => setSyncTraditional(e.target.checked)}
                className="sr-only"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#1C130B]">
                    Lễ Tết Truyền Thống Việt Nam (Tự Quy Đổi Âm – Dương)
                  </span>
                  <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[10.5px] font-bold text-[#B91C1C]">
                    10 lễ Tết ÂL
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6E533E]">
                  Tự động tính ngày Dương lịch tương ứng chuẩn xác cho từng năm
                </p>
              </div>
            </label>

            {/* Checkbox Card 3: 9 International Holidays */}
            <label
              className={`flex cursor-pointer items-start gap-2.5 rounded-[11px] border p-2.5 transition ${
                syncInternational
                  ? "border-[#8B1E1E] bg-[#FEF9EC]"
                  : "border-[#E2CFA8] bg-white hover:bg-[#FAF3E3]/50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition ${
                  syncInternational
                    ? "border-[#8B1E1E] bg-[#8B1E1E] text-white"
                    : "border-[#B89D7A] bg-white"
                }`}
              >
                {syncInternational && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
              <input
                type="checkbox"
                checked={syncInternational}
                onChange={(e) => setSyncInternational(e.target.checked)}
                className="sr-only"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#1C130B]">
                    Ngày Lễ Quốc Tế Phổ Biến Trên Google Lịch
                  </span>
                  <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[10.5px] font-bold text-[#B91C1C]">
                    9 ngày lễ
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6E533E]">
                  Giáng Sinh Noel, Valentine, Ngày của Mẹ, Ngày của Cha, Halloween...
                </p>
              </div>
            </label>

            {/* 2 Reminder Mode Pills */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setReminderMode("silent")}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] py-2 text-[11.5px] font-bold transition ${
                  reminderMode === "silent"
                    ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-sm"
                    : "border border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF3E3]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Chỉ hiện trên lịch (Im lặng)</span>
              </button>
              <button
                type="button"
                onClick={() => setReminderMode("alarm")}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] py-2 text-[11.5px] font-bold transition ${
                  reminderMode === "alarm"
                    ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-sm"
                    : "border border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF3E3]"
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
                <span>Nhắc chuông 07:30 sáng</span>
              </button>
            </div>

            {/* Primary Crimson CTA */}
            <button
              type="button"
              disabled={syncingHolidays}
              onClick={handleSyncHolidays}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-gradient-to-b from-[#991B1B] to-[#7F1D1D] py-2.5 text-[13px] font-extrabold text-[#FEF3C7] shadow transition hover:brightness-105 disabled:opacity-60"
            >
              <GoogleCalendarIcon className="h-4 w-4" />
              <span>
                {syncingHolidays ? "Đang đồng bộ..." : "Đồng Bộ Ngày Lễ Vào Lịch Việt Ngay"}
              </span>
            </button>
          </div>

          {/* SECTION 2: Import Personal Google Calendar (.ics / .zip or iCal URL) */}
          <div className="space-y-2.5 rounded-[14px] border border-[#93C5FD] bg-[#F8FAFC] p-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#BFDBFE] bg-[#EFF6FF] text-[13px]">
                📅
              </span>
              <div>
                <h4 className="text-[13.5px] font-extrabold text-[#1E3A8A]">
                  2. Nhập Lịch Cá Nhân &amp; Sự Kiện Riêng Từ Google Lịch
                </h4>
                <p className="text-[11px] font-medium text-[#475569]">
                  Hỗ trợ chọn thẳng tệp .ics hoặc tệp nén .zip xuất từ Google Lịch
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-semibold text-[#334155]">
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={importAlarm}
                  onChange={(e) => setImportAlarm(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#1D4ED8]"
                />
                <span>Bật chuông nhắc sự kiện nhập vào</span>
              </label>
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={includePast}
                  onChange={(e) => setIncludePast(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#1D4ED8]"
                />
                <span>Nhập cả sự kiện cũ đã qua</span>
              </label>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".ics,.zip"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleFileImport(file);
              }}
            />
            <button
              type="button"
              disabled={importing}
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#60A5FA] bg-[#EFF6FF] py-2.5 text-[12.5px] font-extrabold text-[#1D4ED8] transition hover:bg-[#DBEAFE] disabled:opacity-60"
            >
              <Upload className="h-4 w-4" />
              <span>{importing ? "Đang xử lý tệp..." : "Chọn Tệp .ics / .zip Xuất Từ Google Lịch"}</span>
            </button>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-white px-2.5 py-2 text-[11px] leading-relaxed text-[#475569]">
              <strong className="text-[#1E293B]">Mẹo lấy tệp từ Google Lịch (3 giây):</strong> Mở{" "}
              <a
                href="https://calendar.google.com"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#1D4ED8] underline"
              >
                calendar.google.com
              </a>{" "}
              → Bấm <strong>Cài đặt (⚙)</strong> → <strong>Nhập và xuất</strong> → Bấm{" "}
              <strong>Xuất</strong> rồi chọn ngay tệp vừa tải về tại đây.
            </div>

            <div className="space-y-1.5 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-[11.5px] font-bold text-[#1E293B]">
                  Hoặc dán Địa chỉ iCal Google Lịch (.ics):
                </span>
                <button
                  type="button"
                  onClick={() => setIcalUrl(SAMPLE_GOOGLE_VN_ICAL)}
                  className="cursor-pointer rounded-full border border-[#93C5FD] bg-[#EFF6FF] px-2.5 py-0.5 text-[10.5px] font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                >
                  Điền mẫu Link Lễ VN của Google
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="url"
                  value={icalUrl}
                  onChange={(e) => setIcalUrl(e.target.value)}
                  placeholder="https://calendar.google.com/calendar/ical/.../basic.ics"
                  className="min-w-0 flex-1 rounded-[9px] border border-[#CBD5E1] bg-white px-2.5 py-2 text-[11.5px] text-[#0F172A] outline-none focus:border-[#2563EB]"
                />
                <button
                  type="button"
                  disabled={importing}
                  onClick={handleImportIcalUrl}
                  className="shrink-0 cursor-pointer rounded-[9px] bg-[#1D4ED8] px-3.5 py-2 text-[12px] font-extrabold text-white transition hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  Đồng bộ
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 3: Export from Lịch Việt -> Google Calendar / iPhone */}
          <div className="flex items-center justify-between gap-2.5 rounded-[12px] border border-dashed border-[#C28E3A] bg-[#FAF3E3]/55 px-3 py-2.5">
            <div className="min-w-0">
              <div className="text-[12.5px] font-extrabold text-[#4A1912]">
                3. Xuất Từ Lịch Việt → Google Lịch / iPhone
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[#6E533E]">
                Tải tệp .ics quy đổi sẵn cả lịch Âm định kỳ ({existingCount} mục hiện có)
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportIcs}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[9px] border border-[#C28E3A] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Xuất tệp .ics</span>
            </button>
          </div>

          {/* Bottom Done & Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-[11px] border-[1.5px] border-[#8B1E1E] bg-[#FAF3E3] py-2.5 text-[13px] font-extrabold text-[#7F1D1D] transition hover:bg-[#F3E3C3]"
          >
            Hoàn Tất &amp; Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
