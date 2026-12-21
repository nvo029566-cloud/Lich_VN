"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Compass, Smartphone, Clock, Download, Sparkles, Navigation } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { convertLunar2Solar, getFullDayInfo } from "@/lib/engine/lunar";
import { getBatTrach } from "@/lib/engine/fengshui";
import { FOLK_PAINTINGS, resolvePaintingForDay } from "@/lib/paintings";

type MobileUtilTab = "compass" | "wallpaper" | "countdown";

const DIR_ANGLES: Record<string, number> = {
  "Bắc": 0,
  "Chính Bắc": 0,
  "Đông Bắc": 45,
  "Đông": 90,
  "Chính Đông": 90,
  "Đông Nam": 135,
  "Nam": 180,
  "Chính Nam": 180,
  "Tây Nam": 225,
  "Tây": 270,
  "Chính Tây": 270,
  "Tây Bắc": 315,
};

function parseDirectionAngle(label: string): number | null {
  for (const [k, deg] of Object.entries(DIR_ANGLES)) {
    if (label.includes(k)) return deg;
  }
  return null;
}

function headingToDirectionLabel(deg: number): string {
  const dirs = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function MobileUtilitiesPage() {
  const { profile, selectedDate } = useApp();
  const [tab, setTab] = useState<MobileUtilTab>("compass");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("tab");
    if (q === "compass" || q === "wallpaper" || q === "countdown") {
      setTab(q);
    }
  }, []);

  // Compass State
  const [heading, setHeading] = useState(0);
  const [compassActive, setCompassActive] = useState(false);
  const [compassNote, setCompassNote] = useState("");

  // Wallpaper Export State
  const [exportingKind, setExportingKind] = useState<"lockscreen" | "widget" | null>(null);
  const [exportSuccess, setExportSuccess] = useState("");

  // Live Clock for Countdown
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const dayInfo = useMemo(() => {
    const [y, m, d] = selectedDate.split("-").map(Number);
    const now = new Date();
    return getFullDayInfo(y || now.getFullYear(), m || now.getMonth() + 1, d || now.getDate());
  }, [selectedDate]);

  const batTrach = useMemo(
    () => getBatTrach(profile.birthYear || 2005, profile.gender || "MALE"),
    [profile.birthYear, profile.gender]
  );

  const hyThanDeg = parseDirectionAngle(dayInfo.directions.hyThan);
  const taiThanDeg = parseDirectionAngle(dayInfo.directions.taiThan);
  const currentPainting = useMemo(() => {
    const res = resolvePaintingForDay(dayInfo as unknown as Parameters<typeof resolvePaintingForDay>[0]);
    return FOLK_PAINTINGS[res.index] || FOLK_PAINTINGS[0];
  }, [dayInfo]);

  // Enable Native Mobile Compass Sensor (iOS Safari + Android Chrome/APK)
  const enableCompass = async () => {
    if (typeof window === "undefined") return;
    if (compassActive) {
      setCompassActive(false);
      setCompassNote("Đã tạm dừng cảm biến la bàn.");
      return;
    }
    const devOrient = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    if (typeof devOrient?.requestPermission === "function") {
      try {
        const perm = await devOrient.requestPermission();
        if (perm !== "granted") {
          setCompassNote("Bạn chưa cấp quyền cảm biến chuyển động & la bàn cho iPhone.");
          return;
        }
      } catch {
        setCompassNote("Không thể xin quyền cảm biến trên thiết bị này.");
        return;
      }
    }
    setCompassActive(true);
    setCompassNote("Đang đọc la bàn trực tiếp — xoay điện thoại theo chiều ngang để dò hướng.");
  };

  useEffect(() => {
    if (!compassActive || typeof window === "undefined") return;
    const handler = (e: DeviceOrientationEvent) => {
      const webkitHeading = (e as unknown as { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof webkitHeading === "number" && Number.isFinite(webkitHeading)) {
        setHeading(Math.round(webkitHeading));
      } else if (typeof e.alpha === "number" && Number.isFinite(e.alpha)) {
        setHeading(Math.round((360 - e.alpha) % 360));
      }
    };
    window.addEventListener("deviceorientationabsolute" as keyof WindowEventMap, handler as EventListener);
    window.addEventListener("deviceorientation", handler);
    return () => {
      window.removeEventListener("deviceorientationabsolute" as keyof WindowEventMap, handler as EventListener);
      window.removeEventListener("deviceorientation", handler);
    };
  }, [compassActive]);

  // Export Phone Lock-Screen Wallpaper (1170x2532) or Square Home Widget (1080x1080)
  const handleExportMobileCard = async (kind: "lockscreen" | "widget") => {
    setExportingKind(kind);
    setExportSuccess("");
    try {
      const W = kind === "lockscreen" ? 1170 : 1080;
      const H = kind === "lockscreen" ? 2532 : 1080;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Full Background Painting + Rich Lacquer Vignette
      const img = await loadImg(currentPainting.image);
      if (img) {
        const scale = Math.max(W / img.width, H / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = "#5B0E0E";
        ctx.fillRect(0, 0, W, H);
      }

      const overlay = ctx.createLinearGradient(0, 0, 0, H);
      if (kind === "lockscreen") {
        overlay.addColorStop(0, "rgba(42, 8, 8, 0.72)");
        overlay.addColorStop(0.32, "rgba(42, 8, 8, 0.25)");
        overlay.addColorStop(0.65, "rgba(38, 10, 10, 0.55)");
        overlay.addColorStop(1, "rgba(28, 6, 6, 0.92)");
      } else {
        overlay.addColorStop(0, "rgba(36, 8, 8, 0.45)");
        overlay.addColorStop(0.55, "rgba(36, 8, 8, 0.32)");
        overlay.addColorStop(1, "rgba(28, 6, 6, 0.88)");
      }
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, W, H);

      if (kind === "lockscreen") {
        // Reserve top 660px clean for iPhone/Android Lock Screen Clock!
        const cardX = 80;
        const cardY = 1480;
        const cardW = W - 160;
        const cardH = 820;

        drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 42);
        ctx.fillStyle = "rgba(250, 243, 227, 0.94)";
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#8B1E1E";
        ctx.stroke();

        drawRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 30);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#D97706";
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#8B1E1E";
        ctx.font = 'bold 34px "Lora", Georgia, serif';
        ctx.fillText(`✦ LỊCH VIỆT & GIA LỄ • TIẾT ${dayInfo.tietKhi.name.toUpperCase()} ✦`, W / 2, cardY + 92);

        // Solar & Lunar Side-by-side
        ctx.fillStyle = "#8B1E1E";
        ctx.font = 'bold 170px "Lora", Georgia, serif';
        ctx.fillText(String(dayInfo.solar.day), W / 2 - 220, cardY + 295);
        ctx.fillStyle = "#4A2511";
        ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`${dayInfo.solar.weekdayName} • Tháng ${dayInfo.solar.month}/${dayInfo.solar.year}`, W / 2 - 220, cardY + 355);

        ctx.fillStyle = "#C28E3A";
        ctx.fillRect(W / 2 - 2, cardY + 145, 4, 230);

        ctx.fillStyle = "#B45309";
        ctx.font = 'bold 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText("NGÀY ÂM LỊCH", W / 2 + 220, cardY + 175);
        ctx.fillStyle = "#8B1E1E";
        ctx.font = 'bold 110px "Lora", Georgia, serif';
        ctx.fillText(`${dayInfo.lunar.day}/${dayInfo.lunar.month}`, W / 2 + 220, cardY + 295);
        ctx.fillStyle = "#2C1208";
        ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Ngày ${dayInfo.lunar.dayName} • Năm ${dayInfo.lunar.yearName}`, W / 2 + 220, cardY + 355);

        // Status Pill
        drawRoundedRect(ctx, W / 2 - 230, cardY + 410, 460, 62, 31);
        ctx.fillStyle = dayInfo.dayStatus.isHoangDao ? "#15803D" : "#991B1B";
        ctx.fill();
        ctx.fillStyle = "#FEF3C7";
        ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          dayInfo.dayStatus.isHoangDao
            ? `✦ NGÀY HOÀNG ĐẠO (${dayInfo.dayStatus.starName.split(" ")[0]})`
            : `✦ NGÀY TỊNH NHẬT (${dayInfo.dayStatus.starName.split(" ")[0]})`,
          W / 2,
          cardY + 452
        );

        // Auspicious Hours & Directions
        ctx.fillStyle = "#7F1D1D";
        ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `Xuất hành: Hỷ Thần ${dayInfo.directions.hyThan}  •  Tài Thần ${dayInfo.directions.taiThan}`,
          W / 2,
          cardY + 535
        );

        const hdStr = dayInfo.gioHoangDao.slice(0, 4).map((h) => `${h.canChi.replace("Giờ ", "")} (${h.timeRange})`).join(" • ");
        ctx.fillStyle = "#4A2511";
        ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Giờ đẹp: ${hdStr}`, W / 2, cardY + 595);

        ctx.fillStyle = "#1C130B";
        ctx.font = 'italic 30px "Lora", Georgia, serif';
        const quote = dayInfo.proverb.quote.length > 64 ? `${dayInfo.proverb.quote.slice(0, 64)}…` : dayInfo.proverb.quote;
        ctx.fillText(`“${quote}”`, W / 2, cardY + 695);
        ctx.fillStyle = "#8B1E1E";
        ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`— ${dayInfo.proverb.source}`, W / 2, cardY + 748);
      } else {
        // 1080x1080 Compact Square Widget Card
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, W - 44, H - 44);

        ctx.textAlign = "center";
        ctx.fillStyle = "#FEF3C7";
        ctx.font = 'bold 34px "Lora", Georgia, serif';
        ctx.fillText(`LỊCH VIỆT • THÁNG ${dayInfo.solar.month}/${dayInfo.solar.year}`, W / 2, 110);

        ctx.font = 'bold 310px "Lora", Georgia, serif';
        ctx.lineWidth = 16;
        ctx.strokeStyle = "#FFFFFF";
        ctx.strokeText(String(dayInfo.solar.day), W / 2, 490);
        ctx.fillStyle = "#991B1B";
        ctx.fillText(String(dayInfo.solar.day), W / 2, 490);

        drawRoundedRect(ctx, W / 2 - 210, 540, 420, 68, 34);
        ctx.fillStyle = "#8B1E1E";
        ctx.fill();
        ctx.strokeStyle = "#FDE68A";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = "#FEF3C7";
        ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(dayInfo.solar.weekdayName.toUpperCase(), W / 2, 586);

        drawRoundedRect(ctx, 84, 670, W - 168, 310, 32);
        ctx.fillStyle = "rgba(250, 243, 227, 0.94)";
        ctx.fill();
        ctx.strokeStyle = "#D97706";
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = "#8B1E1E";
        ctx.font = 'bold 54px "Lora", Georgia, serif';
        ctx.fillText(`Âm lịch: ${dayInfo.lunar.day}/${dayInfo.lunar.month} (${dayInfo.lunar.dayName})`, W / 2, 760);

        ctx.fillStyle = "#4A2511";
        ctx.font = 'bold 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Tháng ${dayInfo.lunar.monthName} • Năm ${dayInfo.lunar.yearName} • Tiết ${dayInfo.tietKhi.name}`, W / 2, 830);

        ctx.fillStyle = dayInfo.dayStatus.isHoangDao ? "#15803D" : "#991B1B";
        ctx.font = 'bold 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `${dayInfo.dayStatus.isHoangDao ? "HOÀNG ĐẠO" : "TỊNH NHẬT"} • Hỷ Thần: ${dayInfo.directions.hyThan} • Tài Thần: ${dayInfo.directions.taiThan}`,
          W / 2,
          910
        );
      }

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download =
        kind === "lockscreen"
          ? `Man-Hinh-Khoa-Lich-Viet-${dayInfo.solar.date}.png`
          : `Widget-Lich-Viet-${dayInfo.solar.date}.png`;
      a.click();
      setExportSuccess(
        kind === "lockscreen"
          ? "Đã tải Hình Nền Màn Hình Khóa (9:19.5) — mở Ảnh trên điện thoại để đặt làm màn hình khóa!"
          : "Đã tải Thẻ Widget Lịch Vuông (1080×1080) — có thể gắn vào Photo Widget trên iPhone/Android!"
      );
    } finally {
      setExportingKind(null);
    }
  };

  // Upcoming Vietnamese Major Lunar Milestones Countdown
  const milestones = useMemo(() => {
    const now = new Date(nowMs);
    const curY = now.getFullYear();
    const defs: Array<{ title: string; subtitle: string; lunarDay: number; lunarMonth: number; badge: string }> = [
      { title: "Ông Công Ông Táo", subtitle: "23 tháng Chạp Âm lịch", lunarDay: 23, lunarMonth: 12, badge: "TẾT" },
      { title: "Mùng 1 Tết Nguyên Đán", subtitle: "Mùng 1 tháng Giêng Âm lịch", lunarDay: 1, lunarMonth: 1, badge: "ĐẠI LỄ" },
      { title: "Tết Nguyên Tiêu (Rằm Tháng Giêng)", subtitle: "15/1 Âm lịch", lunarDay: 15, lunarMonth: 1, badge: "RẰM LỚN" },
      { title: "Giỗ Tổ Hùng Vương", subtitle: "10/3 Âm lịch", lunarDay: 10, lunarMonth: 3, badge: "QUỐC LỄ" },
      { title: "Lễ Phật Đản", subtitle: "15/4 Âm lịch", lunarDay: 15, lunarMonth: 4, badge: "PHẬT GIÁO" },
      { title: "Tết Đoan Ngọ", subtitle: "5/5 Âm lịch", lunarDay: 5, lunarMonth: 5, badge: "TRUYỀN THỐNG" },
      { title: "Lễ Vu Lan Báo Hiếu", subtitle: "15/7 Âm lịch", lunarDay: 15, lunarMonth: 7, badge: "HIẾU HẠNH" },
      { title: "Tết Trung Thu", subtitle: "15/8 Âm lịch", lunarDay: 15, lunarMonth: 8, badge: "ĐOÀN VIÊN" },
    ];

    const list = defs
      .map((def) => {
        let conv = convertLunar2Solar(def.lunarDay, def.lunarMonth, curY, false);
        let dt = new Date(conv.year, conv.month - 1, conv.day, 0, 0, 0);
        if (dt.getTime() <= now.getTime()) {
          conv = convertLunar2Solar(def.lunarDay, def.lunarMonth, curY + 1, false);
          dt = new Date(conv.year, conv.month - 1, conv.day, 0, 0, 0);
        }
        const diffSec = Math.max(0, Math.floor((dt.getTime() - now.getTime()) / 1000));
        const days = Math.floor(diffSec / 86400);
        const hours = Math.floor((diffSec % 86400) / 3600);
        const mins = Math.floor((diffSec % 3600) / 60);
        const secs = diffSec % 60;
        const solarLabel = `${String(conv.day).padStart(2, "0")}/${String(conv.month).padStart(2, "0")}/${conv.year}`;
        return { ...def, solarLabel, diffSec, days, hours, mins, secs };
      })
      .sort((a, b) => a.diffSec - b.diffSec);

    return list;
  }, [nowMs]);

  const nextMilestone = milestones[0];

  return (
    <AppShell>
      <div className="lv-page-enter space-y-3.5">
        {/* Header Card */}
        <section className="vn-card-ornate p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B] bg-gradient-to-b from-[#991B1B] to-[#6D1212] text-[#FDE047] shadow">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-serif-vn text-[17px] font-bold text-[var(--vermilion-dark)]">
                Tiện Ích Lịch Trên Điện Thoại
              </h1>
              <p className="text-xs text-[var(--ink-muted)]">
                La bàn cảm biến xuất hành, hình nền màn hình khóa &amp; đếm ngược ngày lễ lớn
              </p>
            </div>
          </div>

          {/* 3 Sub-Tabs */}
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[
              { id: "compass" as const, label: "La Bàn", icon: Compass },
              { id: "wallpaper" as const, label: "Màn Hình Khóa", icon: Download },
              { id: "countdown" as const, label: "Đếm Ngược", icon: Clock },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex items-center justify-center gap-1 rounded-full py-2 text-xs font-extrabold transition ${
                    tab === t.id ? "vn-pill-active" : "vn-pill-idle hover:bg-[var(--bg-card-warm)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB 1: LIVE MOBILE COMPASS */}
        {tab === "compass" && (
          <section className="vn-card space-y-4 p-4 text-center">
            <div>
              <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                La Bàn Xuất Hành &amp; Bát Trạch Hôm Nay
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Đặt điện thoại nằm ngang và xoay để tìm chính xác hướng Hỷ Thần &amp; Tài Thần ngày{" "}
                <strong>
                  {dayInfo.lunar.day}/{dayInfo.lunar.month} ÂL
                </strong>
              </p>
            </div>

            {/* Interactive Traditional Compass Dial */}
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
              {/* Fixed Top Red Pointer Triangle */}
              <div className="pointer-events-none absolute -top-2 z-20 flex flex-col items-center">
                <div className="h-0 w-0 border-x-[9px] border-t-[14px] border-x-transparent border-t-[#DC2626] drop-shadow" />
              </div>

              <svg
                viewBox="0 0 260 260"
                className="h-full w-full drop-shadow-md transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${-heading}deg)` }}
              >
                {/* Outer Crimson-Gold Ring */}
                <circle cx="130" cy="130" r="124" fill="#7F1D1D" stroke="#F59E0B" strokeWidth="4" />
                <circle cx="130" cy="130" r="102" fill="#FAF3E3" stroke="#C28E3A" strokeWidth="2" />
                <circle cx="130" cy="130" r="76" fill="none" stroke="#C28E3A" strokeWidth="1" strokeDasharray="3 3" />

                {/* 36 Degree Tick Marks */}
                {Array.from({ length: 36 }).map((_, i) => {
                  const deg = i * 10;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const r1 = i % 9 === 0 ? 92 : 97;
                  const r2 = 102;
                  return (
                    <line
                      key={i}
                      x1={130 + r1 * Math.cos(rad)}
                      y1={130 + r1 * Math.sin(rad)}
                      x2={130 + r2 * Math.cos(rad)}
                      y2={130 + r2 * Math.sin(rad)}
                      stroke={i % 9 === 0 ? "#8B1E1E" : "#8B6B4A"}
                      strokeWidth={i % 9 === 0 ? 2.2 : 1}
                    />
                  );
                })}

                {/* 8 Direction Labels */}
                {[
                  { label: "B", deg: 0, main: true },
                  { label: "ĐB", deg: 45, main: false },
                  { label: "Đ", deg: 90, main: true },
                  { label: "ĐN", deg: 135, main: false },
                  { label: "N", deg: 180, main: true },
                  { label: "TN", deg: 225, main: false },
                  { label: "T", deg: 270, main: true },
                  { label: "TB", deg: 315, main: false },
                ].map((d) => {
                  const rad = ((d.deg - 90) * Math.PI) / 180;
                  const x = 130 + 113 * Math.cos(rad);
                  const y = 130 + 113 * Math.sin(rad) + 4;
                  return (
                    <text
                      key={d.label}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      fill={d.deg === 0 ? "#FDE047" : "#FEF3C7"}
                      fontSize={d.main ? "12" : "9.5"}
                      fontWeight="800"
                    >
                      {d.label}
                    </text>
                  );
                })}

                {/* Highlight Hỷ Thần Marker */}
                {hyThanDeg !== null && (() => {
                  const rad = ((hyThanDeg - 90) * Math.PI) / 180;
                  return (
                    <g>
                      <circle cx={130 + 82 * Math.cos(rad)} cy={130 + 82 * Math.sin(rad)} r="12" fill="#DC2626" stroke="#FEF3C7" strokeWidth="1.5" />
                      <text x={130 + 82 * Math.cos(rad)} y={130 + 82 * Math.sin(rad) + 4} textAnchor="middle" fill="#FEF3C7" fontSize="9" fontWeight="800">
                        HỶ
                      </text>
                    </g>
                  );
                })()}

                {/* Highlight Tài Thần Marker */}
                {taiThanDeg !== null && (() => {
                  const rad = ((taiThanDeg - 90) * Math.PI) / 180;
                  const rPos = taiThanDeg === hyThanDeg ? 58 : 82;
                  return (
                    <g>
                      <circle cx={130 + rPos * Math.cos(rad)} cy={130 + rPos * Math.sin(rad)} r="12" fill="#D97706" stroke="#7F1D1D" strokeWidth="1.5" />
                      <text x={130 + rPos * Math.cos(rad)} y={130 + rPos * Math.sin(rad) + 4} textAnchor="middle" fill="#FFFBEB" fontSize="9" fontWeight="800">
                        TÀI
                      </text>
                    </g>
                  );
                })()}

                {/* Traditional Center Needle */}
                <polygon points="130,68 139,130 130,140 121,130" fill="#B91C1C" />
                <polygon points="130,192 139,130 130,120 121,130" fill="#44403C" />
                <circle cx="130" cy="130" r="9" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="2" />
              </svg>
            </div>

            <div className="space-y-1">
              <div className="font-serif-vn text-2xl font-bold text-[var(--vermilion-dark)]">
                {heading}° — Hướng {headingToDirectionLabel(heading)}
              </div>
              {compassNote && <p className="text-[11.5px] text-[var(--ink-muted)]">{compassNote}</p>}
            </div>

            <button
              type="button"
              onClick={() => void enableCompass()}
              className="vn-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-xs"
            >
              <Navigation className="h-4 w-4 text-[#FDE047]" />
              {compassActive ? "Tạm Dừng Cảm Biến La Bàn" : "Bật Cảm Biến La Bàn Điện Thoại"}
            </button>

            {/* Manual Simulation Slider (for PC / testing) */}
            <div className="mx-auto max-w-xs text-xs">
              <label className="font-semibold text-[var(--ink-secondary)]">
                Hoặc xoay thủ công để đối chiếu: {heading}°
              </label>
              <input
                type="range"
                min={0}
                max={359}
                value={heading}
                onChange={(e) => setHeading(Number(e.target.value))}
                className="mt-1 w-full accent-[var(--vermilion)]"
              />
            </div>

            {/* Today's Auspicious Directions + Host Bát Trạch */}
            <div className="grid grid-cols-2 gap-2 text-left text-xs">
              <div className="rounded-xl border border-red-200 bg-red-50/80 p-3">
                <div className="text-[10.5px] font-extrabold uppercase text-[#991B1B]">✦ Hỷ Thần Hôm Nay</div>
                <div className="mt-0.5 font-serif-vn text-base font-bold text-[#7F1D1D]">
                  {dayInfo.directions.hyThan}
                </div>
                <div className="text-[11px] text-[#5C4028]">Tốt cho cưới hỏi, hỷ sự, gặp gỡ</div>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3">
                <div className="text-[10.5px] font-extrabold uppercase text-[#B45309]">✦ Tài Thần Hôm Nay</div>
                <div className="mt-0.5 font-serif-vn text-base font-bold text-[#7F1D1D]">
                  {dayInfo.directions.taiThan}
                </div>
                <div className="text-[11px] text-[#5C4028]">Tốt cho khai trương, ký kết, cầu tài</div>
              </div>
            </div>

            <div className="vn-card-warm p-3 text-left text-xs">
              <div className="font-bold text-[var(--vermilion-dark)]">
                Cung Phi Gia Chủ ({profile.birthYear} • {batTrach.cungPhi} — {batTrach.group}):
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {batTrach.goodDirs.map((g) => (
                  <span
                    key={g.dir}
                    className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800"
                  >
                    ✓ {g.dir} ({g.meaning})
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: LOCK-SCREEN WALLPAPER & WIDGET GENERATOR */}
        {tab === "wallpaper" && (
          <section className="vn-card space-y-4 p-4">
            <div>
              <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                Hình Nền Màn Hình Khóa &amp; Widget Lịch Hôm Nay
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Xuất ảnh sắc nét kết hợp tranh di sản hôm nay (<strong>{currentPainting.title}</strong>), ngày Âm–Dương, Giờ Hoàng Đạo &amp; hướng xuất hành để đặt ngay làm Màn hình khóa hoặc Photo Widget trên iPhone / Android.
              </p>
            </div>

            {/* Live Preview Card */}
            <div className="relative mx-auto max-w-[260px] overflow-hidden rounded-[28px] border-4 border-[#1C1917] bg-[#2C1810] shadow-xl">
              <div
                className="relative flex aspect-[9/16] flex-col justify-between bg-cover bg-center p-3.5 text-center"
                style={{ backgroundImage: `url("${currentPainting.image}")` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/85" />
                {/* Simulated Lock Screen Clock */}
                <div className="relative z-10 pt-3 text-white">
                  <div className="text-[11px] font-semibold opacity-90">{dayInfo.solar.weekdayName}</div>
                  <div className="text-4xl font-extrabold tracking-tight">09:41</div>
                </div>
                {/* Mini Lacquer Calendar Card */}
                <div className="relative z-10 rounded-2xl border-2 border-[#D97706] bg-[#FAF3E3]/95 p-2.5 text-[#1C130B] shadow-lg">
                  <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#8B1E1E]">
                    Lịch Việt • Tiết {dayInfo.tietKhi.name}
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-3">
                    <div>
                      <div className="font-serif-vn text-2xl font-bold leading-none text-[#8B1E1E]">
                        {dayInfo.solar.day}
                      </div>
                      <div className="text-[9.5px] font-bold text-[#5C4028]">
                        Tháng {dayInfo.solar.month}/{dayInfo.solar.year}
                      </div>
                    </div>
                    <div className="h-8 w-[1px] bg-[#C28E3A]/60" />
                    <div>
                      <div className="font-serif-vn text-lg font-bold leading-none text-[#8B1E1E]">
                        {dayInfo.lunar.day}/{dayInfo.lunar.month} ÂL
                      </div>
                      <div className="text-[9.5px] font-bold text-[#5C4028]">{dayInfo.lunar.dayName}</div>
                    </div>
                  </div>
                  <div className="mt-1.5 rounded-full bg-[#8B1E1E] py-0.5 text-[9px] font-extrabold text-[#FEF3C7]">
                    Hỷ Thần: {dayInfo.directions.hyThan} • Tài Thần: {dayInfo.directions.taiThan}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={exportingKind !== null}
                onClick={() => void handleExportMobileCard("lockscreen")}
                className="vn-btn-primary flex items-center justify-center gap-2 py-3 text-xs disabled:opacity-50"
              >
                <Download className="h-4 w-4 text-[#FDE047]" />
                {exportingKind === "lockscreen"
                  ? "Đang tạo ảnh..."
                  : "Tải Hình Nền Màn Hình Khóa (9:19.5)"}
              </button>
              <button
                type="button"
                disabled={exportingKind !== null}
                onClick={() => void handleExportMobileCard("widget")}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#D97706] bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A] py-3 text-xs font-extrabold text-[#7F1D1D] shadow-sm transition hover:brightness-105 disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4 text-[#B45309]" />
                {exportingKind === "widget"
                  ? "Đang tạo ảnh..."
                  : "Tải Thẻ Widget Lịch Vuông (1:1)"}
              </button>
            </div>

            {exportSuccess && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                ✓ {exportSuccess}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: LIVE HOLIDAY & TET COUNTDOWN */}
        {tab === "countdown" && (
          <div className="space-y-3">
            {nextMilestone && (
              <section
                className="overflow-hidden rounded-2xl border-2 border-[#F59E0B] p-4 text-center text-[#FEF3C7] shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #6D1212 0%, #991B1B 52%, #520D0D 100%)",
                }}
              >
                <span className="inline-block rounded-full border border-[#FDE68A]/60 bg-black/25 px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#FDE047]">
                  ✦ SỰ KIỆN LỚN SẮP TỚI ✦
                </span>
                <h2 className="mt-2 font-serif-vn text-xl font-bold">{nextMilestone.title}</h2>
                <p className="text-xs text-[#FDE68A]/90">
                  {nextMilestone.subtitle} • Dương lịch: {nextMilestone.solarLabel}
                </p>

                <div className="mt-4 grid grid-cols-4 gap-2">
                  {[
                    { val: nextMilestone.days, label: "Ngày" },
                    { val: String(nextMilestone.hours).padStart(2, "0"), label: "Giờ" },
                    { val: String(nextMilestone.mins).padStart(2, "0"), label: "Phút" },
                    { val: String(nextMilestone.secs).padStart(2, "0"), label: "Giây" },
                  ].map((box) => (
                    <div
                      key={box.label}
                      className="rounded-xl border border-[#FDE68A]/45 bg-black/30 py-2.5 backdrop-blur-xs"
                    >
                      <div className="font-serif-vn text-2xl font-bold leading-none text-[#FEF08A] tabular-nums">
                        {box.val}
                      </div>
                      <div className="mt-1 text-[10px] font-bold uppercase text-[#FEF3C7]/85">
                        {box.label}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="vn-card space-y-2 p-3.5 text-xs">
              <h3 className="font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">
                Lịch Đếm Ngược Các Ngày Lễ Truyền Thống Trong Năm
              </h3>
              <div className="space-y-2">
                {milestones.map((m) => (
                  <div
                    key={m.title}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[var(--gold-border)]/70 bg-white/95 p-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[9.5px] font-extrabold text-[#8B1E1E]">
                          {m.badge}
                        </span>
                        <span className="truncate font-bold text-[var(--ink-primary)]">{m.title}</span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                        {m.subtitle} • DL {m.solarLabel}
                      </div>
                    </div>
                    <div className="shrink-0 rounded-xl border border-[#C28E3A] bg-[#FAF3E3] px-3 py-1.5 text-center">
                      <div className="font-serif-vn text-base font-bold leading-none text-[#8B1E1E] tabular-nums">
                        {m.days}
                      </div>
                      <div className="text-[9.5px] font-bold text-[#5C4028]">ngày nữa</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  );
}
