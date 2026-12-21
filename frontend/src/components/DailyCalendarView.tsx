"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, RefreshCw, Shuffle, X, ImageDown, BellRing } from "lucide-react";
import { apiFetch, FullDayCalendarInfo } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import {
  FOLK_PAINTINGS,
  GALLERY_CATEGORIES,
  resolvePaintingForDay,
} from "@/lib/paintings";
import { LunarDatePickerModal } from "@/components/LunarDatePickerModal";
import { exportDailyCalendarPoster } from "@/lib/exportDailyPoster";

const LTP_HOURS = [
  { range: "23h – 01h & 11h – 13h", chi: "Giờ Tý • Giờ Ngọ" },
  { range: "01h – 03h & 13h – 15h", chi: "Giờ Sửu • Giờ Mùi" },
  { range: "03h – 05h & 15h – 17h", chi: "Giờ Dần • Giờ Thân" },
  { range: "05h – 07h & 17h – 19h", chi: "Giờ Mão • Giờ Dậu" },
  { range: "07h – 09h & 19h – 21h", chi: "Giờ Thìn • Giờ Tuất" },
  { range: "09h – 11h & 21h – 23h", chi: "Giờ Tỵ • Giờ Hợi" },
];

const decodedPaintingUrls = new Set<string>();

function preloadAndDecode(url: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (decodedPaintingUrls.has(url)) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new window.Image();
    img.decoding = "async";
    img.src = url;
    const done = () => {
      decodedPaintingUrls.add(url);
      resolve();
    };
    if (typeof img.decode === "function") {
      img.decode().then(done).catch(done);
    } else {
      img.onload = done;
      img.onerror = done;
    }
  });
}

type TransitionDir = "next" | "prev" | "fade";
type PaintingFx = "mist" | "iris" | "slide";
type PaintingFxMode = "auto" | PaintingFx;

const FX_CYCLE: PaintingFx[] = ["mist", "iris", "slide"];

const FX_OPTIONS: { id: PaintingFxMode; label: string }[] = [
  { id: "auto", label: "✨ Tự động đa hiệu ứng" },
  { id: "mist", label: "Sương tan" },
  { id: "iris", label: "Gợn thủy mặc" },
  { id: "slide", label: "Lướt êm" },
];

function getFxClasses(fx: PaintingFx, dir: TransitionDir): { inClass: string; outClass: string } {
  const d = dir === "prev" ? "prev" : "next";
  switch (fx) {
    case "mist":
      return { inClass: "lv-fx-mist-in", outClass: "lv-fx-mist-out" };
    case "iris":
      return { inClass: "lv-fx-iris-in", outClass: "lv-fx-iris-out" };
    case "slide":
    default:
      return { inClass: `lv-fx-slide-in-${d}`, outClass: `lv-fx-slide-out-${d}` };
  }
}

function shiftDate(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

export function DailyCalendarView() {
  const { selectedDate, setSelectedDate } = useApp();
  const [info, setInfo] = useState<FullDayCalendarInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);

  // Painting Gallery State (autoPainting defaults to true -> Holiday-aware + daily rotation)
  const [autoPainting, setAutoPainting] = useState(true);
  const [paintingIdx, setPaintingIdx] = useState(0);
  const [dayOverride, setDayOverride] = useState<{ date: string; idx: number } | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryCat, setGalleryCat] = useState("Tất cả");
  const [fxMode, setFxMode] = useState<PaintingFxMode>("auto");

  // Load saved transition effect preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lv_painting_fx") as PaintingFxMode | null;
      if (saved && FX_OPTIONS.some((o) => o.id === saved)) {
        setFxMode(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSelectFxMode = (mode: PaintingFxMode) => {
    setFxMode(mode);
    try {
      localStorage.setItem("lv_painting_fx", mode);
    } catch {
      // ignore storage errors
    }
  };

  // Scalable 2-layer GPU Multi-Effect Buffer (pre-decoded before animating)
  const [layers, setLayers] = useState<{
    current: string;
    previous: string | null;
    dir: TransitionDir;
    fx: PaintingFx;
    key: number;
  }>({
    current: FOLK_PAINTINGS[0].image,
    previous: null,
    dir: "fade",
    fx: "mist",
    key: 0,
  });
  const currentImgRef = useRef(FOLK_PAINTINGS[0].image);
  const prevDateRef = useRef(selectedDate);
  const pendingDirRef = useRef<TransitionDir>("fade");
  const fxCursorRef = useRef(0);
  const fxModeRef = useRef<PaintingFxMode>("auto");
  fxModeRef.current = fxMode;
  const touchStartXRef = useRef<number | null>(null);

  // Support Author Tea Modal & Rich Lunar/Solar Date Picker Modal
  const [teaModalOpen, setTeaModalOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [exportingPoster, setExportingPoster] = useState(false);
  const [dismissedReminder, setDismissedReminder] = useState(false);

  // Live HH:mm clock for the GIỜ column
  const [liveTimeStr, setLiveTimeStr] = useState<string>("");
  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      const p = (n: number) => String(n).padStart(2, "0");
      setLiveTimeStr(`${p(d.getHours())}:${p(d.getMinutes())}`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  const loadDay = useCallback(async (dateStr: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<FullDayCalendarInfo>(`/calendar/day?date=${dateStr}`);
      setInfo(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể tải dữ liệu lịch ngày.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate !== prevDateRef.current) {
      pendingDirRef.current = selectedDate > prevDateRef.current ? "next" : "prev";
      prevDateRef.current = selectedDate;
    }
    loadDay(selectedDate);
  }, [selectedDate, loadDay]);

  const navigateDay = useCallback(
    (deltaDays: number) => {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(8);
        } catch {
          // ignore
        }
      }
      pendingDirRef.current = deltaDays >= 0 ? "next" : "prev";
      setSelectedDate(shiftDate(selectedDate, deltaDays));
    },
    [selectedDate, setSelectedDate]
  );

  // Support Left/Right keyboard arrows to switch previous/next day
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateDay(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateDay(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigateDay]);

  const resolved = info ? resolvePaintingForDay(info) : { index: 0, specialLabel: null };
  const hasDayOverride = dayOverride !== null && dayOverride.date === selectedDate;
  const effectiveIdx = hasDayOverride
    ? dayOverride.idx
    : autoPainting
    ? resolved.index
    : paintingIdx;
  const currentTheme = FOLK_PAINTINGS[effectiveIdx] || FOLK_PAINTINGS[0];
  const specialBadge = !hasDayOverride && autoPainting ? resolved.specialLabel : null;

  // Preload & decode current + 4 neighboring paintings in background for 0ms smooth transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    const total = FOLK_PAINTINGS.length;
    const indices = [
      effectiveIdx,
      (effectiveIdx + 1) % total,
      (effectiveIdx - 1 + total) % total,
      (effectiveIdx + 2) % total,
      (effectiveIdx - 2 + total) % total,
    ];
    indices.forEach((i) => {
      void preloadAndDecode(FOLK_PAINTINGS[i].image);
    });
  }, [effectiveIdx]);

  // Pre-decode target image before triggering keyed 2-layer GPU slide/crossfade
  useEffect(() => {
    const nextUrl = currentTheme.image;
    if (nextUrl === currentImgRef.current) return;
    let cancelled = false;
    const dir = pendingDirRef.current;

    preloadAndDecode(nextUrl).then(() => {
      if (cancelled) return;
      const outgoing = currentImgRef.current;
      currentImgRef.current = nextUrl;
      const chosenFx: PaintingFx =
        fxModeRef.current === "auto"
          ? FX_CYCLE[fxCursorRef.current++ % FX_CYCLE.length]
          : fxModeRef.current;
      setLayers((prev) => ({
        current: nextUrl,
        previous: outgoing,
        dir,
        fx: chosenFx,
        key: prev.key + 1,
      }));
    });

    return () => {
      cancelled = true;
    };
  }, [currentTheme.image]);

  // Clean up outgoing layer after transition finishes
  useEffect(() => {
    if (!layers.previous) return;
    const timer = window.setTimeout(() => {
      setLayers((prev) => (prev.key === layers.key ? { ...prev, previous: null } : prev));
    }, 880);
    return () => window.clearTimeout(timer);
  }, [layers.key, layers.previous]);

  if (loading && !info) {
    return (
      <div className="vn-card-ornate flex flex-col items-center justify-center py-16 text-sm text-[var(--ink-muted)]">
        <RefreshCw className="mb-2 h-6 w-6 animate-spin text-[var(--vermilion)]" />
        Đang tính toán lịch thiên văn âm dương...
      </div>
    );
  }

  if (error || !info) {
    return (
      <div className="vn-card p-5 text-center text-sm text-red-700">
        <p>{error || "Không có dữ liệu."}</p>
        <button
          type="button"
          onClick={() => loadDay(selectedDate)}
          className="vn-btn-primary mt-3 px-4 py-2 text-xs"
        >
          Thử lại
        </button>
      </div>
    );
  }

  const isSunday = info.solar.weekdayIndex === 0;
  const now = new Date();
  const pad2 = (n: number) => String(n).padStart(2, "0");
  const todayStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
  const isViewingToday = selectedDate === todayStr;
  const filteredPaintings =
    galleryCat === "Tất cả"
      ? FOLK_PAINTINGS
      : FOLK_PAINTINGS.filter((p) => p.category === galleryCat);

  const handleRandomPainting = () => {
    pendingDirRef.current = "fade";
    let next = Math.floor(Math.random() * FOLK_PAINTINGS.length);
    if (next === effectiveIdx) next = (effectiveIdx + 1) % FOLK_PAINTINGS.length;
    setDayOverride({ date: selectedDate, idx: next });
  };

  const handleCyclePainting = () => {
    pendingDirRef.current = "next";
    const next = (effectiveIdx + 1) % FOLK_PAINTINGS.length;
    setDayOverride({ date: selectedDate, idx: next });
  };

  // Smart Upcoming Mùng 1 / Rằm / Holiday Reminder Banner
  const smartReminder: { badge: string; text: string } | null = (() => {
    const ld = info.lunar.day;
    const lm = info.lunar.month;
    if (info.holidays.length > 0) {
      return {
        badge: "LỄ HÔM NAY",
        text: `${info.holidays[0]} — Bấm xem Sớ Khấn & Phong Tục ngày lễ`,
      };
    }
    if (ld === 1) {
      return {
        badge: "MÙNG 1 ÂL",
        text: `Hôm nay là Mùng 1 tháng ${lm} Âm lịch — Mở Sớ Khấn Sóc Vọng & mâm lễ`,
      };
    }
    if (ld === 15) {
      return {
        badge: "NGÀY RẰM",
        text: `Hôm nay là Rằm tháng ${lm} Âm lịch — Mở Sớ Khấn Ngày Rằm & mâm lễ`,
      };
    }
    if (ld >= 12 && ld <= 14) {
      return {
        badge: `CÒN ${15 - ld} NGÀY`,
        text: `Sắp tới Rằm tháng ${lm} Âm lịch — Chuẩn bị mâm lễ & Văn khấn ngay`,
      };
    }
    if (ld >= 28 && ld <= 30) {
      return {
        badge: "SẮP MÙNG 1",
        text: `Sắp sang Mùng 1 đầu tháng Âm lịch mới — Xem Văn khấn & Giờ đẹp`,
      };
    }
    return null;
  })();

  return (
    <div className="space-y-2.5">
      {/* 0. SMART MÙNG 1 / RẰM / HOLIDAY REMINDER BANNER */}
      {smartReminder && !dismissedReminder && (
        <div
          className="no-print flex items-center justify-between gap-2 rounded-2xl border border-[#F59E0B] px-3 py-2 text-xs shadow-sm"
          style={{
            background: "linear-gradient(90deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)",
          }}
        >
          <Link href="/van-khan" className="flex min-w-0 flex-1 items-center gap-2 text-[#7F1D1D] hover:underline">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#8B1E1E] px-2 py-0.5 text-[10px] font-extrabold text-[#FEF3C7]">
              <BellRing className="h-3 w-3 text-[#FDE047]" />
              {smartReminder.badge}
            </span>
            <span className="truncate font-bold">{smartReminder.text} →</span>
          </Link>
          <button
            type="button"
            onClick={() => setDismissedReminder(true)}
            aria-label="Ẩn nhắc lịch"
            className="shrink-0 rounded-full p-1 text-[#7F1D1D]/70 hover:bg-[#8B1E1E]/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 1. HERO BLOC LỊCH CARD */}
      <section
        className="overflow-hidden rounded-[18px] shadow-[0_10px_28px_rgba(68,32,14,0.2)]"
        style={{
          background: "#FAF3E3",
          border: "2.5px solid #8B1E1E",
          outline: "1.5px solid rgba(217, 119, 6, 0.72)",
          outlineOffset: "-5px",
        }}
      >
        {/* Top Crown Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-[11.5px] font-bold text-[#FEF3C7]"
          style={{
            background: "linear-gradient(90deg, #6D1212 0%, #991B1B 50%, #6D1212 100%)",
            borderBottom: "2px solid #F59E0B",
          }}
        >
          <span className="truncate">
            Di Sản • Tiết {info.tietKhi.name} ({info.tietKhi.desc})
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              disabled={exportingPoster}
              onClick={async () => {
                setExportingPoster(true);
                try {
                  await exportDailyCalendarPoster(info, currentTheme.image, currentTheme.title);
                } finally {
                  setExportingPoster(false);
                }
              }}
              title="Lưu ảnh Tờ Lịch Hôm Nay chất lượng cao để gửi Zalo / Facebook"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#FDE68A]/70 bg-black/25 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#FEF3C7] transition hover:bg-[#F59E0B] hover:text-[#451A03] disabled:opacity-50"
            >
              <ImageDown className="h-3 w-3" />
              {exportingPoster ? "Đang xuất..." : "Lưu ảnh Zalo"}
            </button>
            <span className="hidden font-extrabold text-[#FDE68A] sm:inline">Ấn Bản Cổ Truyền</span>
          </div>
        </div>

        {/* Full-Bleed Art Window with 60fps GPU Directional Slide + Crossfade + Ken Burns */}
        <div
          className="relative flex h-[246px] w-full flex-col justify-between overflow-hidden bg-[#2C1810] touch-pan-y"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? touchStartXRef.current) - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(dx) > 48) {
              navigateDay(dx < 0 ? 1 : -1);
            }
          }}
        >
          {(() => {
            const { inClass, outClass } = getFxClasses(layers.fx, layers.dir);
            return (
              <>
                {layers.previous && (
                  <img
                    key={`prev-${layers.key}`}
                    src={layers.previous}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center saturate-[1.2] contrast-[1.08] brightness-[0.95] will-change-[opacity,transform,clip-path,filter] ${outClass}`}
                  />
                )}
                <img
                  key={`curr-${layers.key}`}
                  src={layers.current}
                  alt={currentTheme.title}
                  decoding="async"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center saturate-[1.2] contrast-[1.08] brightness-[0.95] will-change-[opacity,transform,clip-path,filter] ${
                    layers.key === 0 ? "lv-painting-ambient" : inClass
                  }`}
                />
              </>
            );
          })()}

          {/* Subtle edge vignette only */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(28,19,11,0.14) 0%, rgba(28,19,11,0) 26%, rgba(28,19,11,0) 72%, rgba(28,19,11,0.34) 100%)",
            }}
          />

          {/* Floating Top Row */}
          <div className="relative z-10 flex items-center justify-between px-2.5 pt-2">
            <button
              type="button"
              onClick={() => setDatePickerOpen(true)}
              title="Chọn ngày tờ lịch (Âm lịch / Dương lịch)"
              className="relative flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide text-[#8B1E1E] shadow-sm backdrop-blur-[4px] transition hover:bg-white active:scale-[0.98]"
              style={{
                background: "rgba(255, 253, 247, 0.92)",
                border: "1.2px solid rgba(194, 142, 58, 0.7)",
              }}
            >
              <span>
                THÁNG {info.solar.month} • <span className="text-[#1C130B]">{info.solar.year}</span> ▾
              </span>
            </button>

            <div className="flex items-center gap-1.5">
              {!isViewingToday && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(todayStr)}
                  className="rounded-full border border-[#F59E0B] bg-[#7F1D1D]/90 px-2.5 py-1 text-[11px] font-extrabold text-[#FEF3C7] shadow-sm transition hover:bg-[#991B1B]"
                >
                  Về hôm nay
                </button>
              )}
              <div
                className="flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[11px] font-bold text-[#FEF3C7] shadow-sm"
                style={{
                  background: "rgba(127, 29, 29, 0.92)",
                  border: "1.5px solid #F59E0B",
                }}
              >
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] border border-[#F59E0B] bg-[#520D0D] text-[11px] font-bold text-[#FDE68A]">
                  {info.lunar.dayChiHan}
                </span>
                <span>
                  Ngày {info.lunar.dayChi} ({info.lunar.dayAnimal})
                </span>
              </div>
            </div>
          </div>

          {/* Floating Left & Right Prev/Next Day Arrows */}
          <button
            type="button"
            onClick={() => navigateDay(-1)}
            aria-label="Ngày trước"
            title="Ngày trước (←)"
            className="absolute left-2.5 top-[53%] z-20 flex h-[38px] w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[9px] border border-[#C28E3A]/60 text-[#5C4028] shadow backdrop-blur-[3px] transition hover:bg-white active:scale-95"
            style={{ background: "rgba(255, 253, 247, 0.88)" }}
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateDay(1)}
            aria-label="Ngày sau"
            title="Ngày tiếp theo (→)"
            className="absolute right-2.5 top-[53%] z-20 flex h-[38px] w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[9px] border border-[#C28E3A]/60 text-[#5C4028] shadow backdrop-blur-[3px] transition hover:bg-white active:scale-95"
            style={{ background: "rgba(255, 253, 247, 0.88)" }}
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>

          {/* Centered Large Solar Day Number */}
          <div
            key={selectedDate}
            className="lv-day-pop pointer-events-none relative z-10 flex flex-col items-center justify-center pb-2"
          >
            <div
              className="select-none font-extrabold leading-[0.92] tracking-[-2px]"
              style={{
                fontSize: "clamp(72px, 19vw, 90px)",
                color: isSunday ? "#DC1E1E" : "#8B1E1E",
                WebkitTextStroke: "5.5px #FFFFFF",
                paintOrder: "stroke fill",
                filter: "drop-shadow(0 4px 10px rgba(185, 20, 20, 0.34))",
                fontVariantNumeric: "lining-nums tabular-nums",
              }}
            >
              {info.solar.day}
            </div>
            <div
              className="mt-1 min-w-[104px] rounded-full border-[1.8px] border-white px-4 py-[3px] text-center text-[12px] font-extrabold uppercase tracking-[0.9px] text-white"
              style={{
                background: isSunday
                  ? "linear-gradient(180deg, #F02828 0%, #C41212 100%)"
                  : "linear-gradient(180deg, #991B1B 0%, #6D1212 100%)",
                boxShadow: "0 3px 10px rgba(185, 20, 20, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.38)",
              }}
            >
              {info.solar.weekdayName}
            </div>
            {info.holidays.length > 0 && (
              <div className="mt-1.5 rounded-full border border-[#F59E0B] bg-[#FFFBEB]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#7F1D1D] shadow">
                {info.holidays[0]}
              </div>
            )}
          </div>

          {/* Bottom-Right Floating Caption (click to cycle painting & title) + Tranh Trigger */}
          <div className="relative z-10 flex justify-end px-2.5 pb-2">
            <div className="flex max-w-[95%] items-center overflow-hidden rounded-full border border-[#F59E0B]/70 bg-black/70 text-[11px] text-[#FEF3C7] shadow backdrop-blur-[3px]">
              {specialBadge && (
                <span className="shrink-0 bg-[#B45309] px-2 py-1 text-[10px] font-extrabold text-[#FEF3C7]">
                  ✨ {specialBadge}
                </span>
              )}
              <button
                type="button"
                onClick={handleCyclePainting}
                title="Bấm để đổi sang bức tranh tiếp theo"
                className="min-w-0 flex-1 cursor-pointer truncate px-2.5 py-1 text-left font-medium transition hover:bg-white/15 active:bg-white/20"
              >
                {currentTheme.title}
              </button>
              <button
                type="button"
                onClick={() => setGalleryOpen((v) => !v)}
                className="shrink-0 cursor-pointer border-l border-[#F59E0B]/60 bg-[#7F1D1D]/90 px-2.5 py-1 font-extrabold text-[#FDE68A] transition hover:bg-[#991B1B]"
              >
                Tranh ▾
              </button>
            </div>
          </div>
        </div>

        {/* Inline Phòng Tranh Làng Quê Gallery Drawer */}
        {galleryOpen && (
          <div className="border-t-2 border-[#C28E3A] bg-[#FFFDF7] p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-serif-vn text-sm font-bold text-[#7F1D1D]">
                Phòng Tranh Làng Quê ({FOLK_PAINTINGS.length} họa phẩm)
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRandomPainting}
                  className="flex items-center gap-1 rounded-full border border-[#C28E3A] bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#7F1D1D] hover:bg-[#FDE68A]"
                >
                  <Shuffle className="h-3 w-3" /> Đổi ngẫu nhiên
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryOpen(false)}
                  aria-label="Đóng phòng tranh"
                  className="rounded-full border border-[#C28E3A] bg-white px-2 py-1 text-[11px] font-bold text-[#5C4028]"
                >
                  Đóng ✕
                </button>
              </div>
            </div>

            {/* Transition Effect Selector */}
            <div className="mt-2 flex flex-wrap items-center gap-1 rounded-xl border border-[#C28E3A]/45 bg-[#FAF3E3] px-2 py-1.5">
              <span className="mr-1 text-[10.5px] font-bold text-[#7F1D1D]">Hiệu ứng:</span>
              {FX_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectFxMode(opt.id)}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${
                    fxMode === opt.id
                      ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-sm"
                      : "bg-white/90 text-[#4A3525] hover:bg-[#FEF3C7]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  pendingDirRef.current = "fade";
                  setDayOverride(null);
                  setAutoPainting((v) => !v);
                }}
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                  autoPainting ? "vn-pill-active" : "vn-pill-idle"
                }`}
              >
                ✨ Tự động theo Lễ, Tết &amp; Ngày
              </button>
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCat(cat)}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                    galleryCat === cat ? "bg-[#8B1E1E] text-[#FEF3C7]" : "bg-[#F3E3C3] text-[#4A3525]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-2.5 grid max-h-[260px] grid-cols-2 gap-2 overflow-y-auto pr-0.5 sm:grid-cols-3">
              {filteredPaintings.map((p) => {
                const idx = FOLK_PAINTINGS.findIndex((item) => item.id === p.id);
                const selected = !autoPainting && idx === paintingIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      pendingDirRef.current = "fade";
                      setDayOverride({ date: selectedDate, idx });
                      setGalleryOpen(false);
                    }}
                    className={`overflow-hidden rounded-xl border-2 text-left transition ${
                      selected ? "border-[#B91C1C] shadow-md" : "border-[#C28E3A]/60 hover:border-[#8B1E1E]"
                    }`}
                  >
                    <div
                      className="h-20 w-full bg-cover bg-center saturate-[1.15]"
                      style={{ backgroundImage: `url("${p.image}")` }}
                    />
                    <div className="line-clamp-2 bg-[#FAF3E3] p-1.5 text-[10.5px] font-bold leading-tight text-[#1C130B]">
                      {p.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Daily Folk Proverb */}
        <div className="border-y border-[#C28E3A]/60 bg-[#F9EFD7] px-5 py-3.5 text-center">
          <p className="font-serif-vn text-[14.5px] italic leading-relaxed text-[#1C130B]">
            “{info.proverb.quote}”
          </p>
          <p className="mt-1 text-[11.5px] font-bold text-[#8B1E1E]">— {info.proverb.source}</p>
        </div>

        {/* 3-Column Footer Grid — Exact lichvietvn.com classical layout */}
        <div className="grid grid-cols-3 divide-x divide-[#C28E3A]/45 text-center">
          <div
            className="flex flex-col items-center justify-start px-2 pb-3 pt-2.5"
            style={{ background: "linear-gradient(180deg, #F8EBD4 0%, #F4E2C1 100%)" }}
          >
            <div className="font-serif-vn text-[11px] font-bold uppercase tracking-[1.2px] text-[#8B1E1E]">
              GIỜ
            </div>
            <div className="mt-1 font-serif-vn text-[28px] font-bold leading-none text-[#1C130B] tabular-nums">
              {liveTimeStr || info.currentHour.timeStr}
            </div>
            <div className="mt-1.5 text-[12px] font-semibold text-[#23150B]">
              {info.currentHour.canChi}
            </div>
            <div
              className={`mt-0.5 text-[11px] font-semibold leading-snug ${
                info.currentHour.starName.includes("Hoàng Đạo")
                  ? "text-[#15803D]"
                  : "text-[#9A3412]"
              }`}
            >
              ({info.currentHour.starName})
            </div>
          </div>

          <div className="flex flex-col items-center justify-start bg-[#FFFDF8] px-2 pb-3 pt-2.5">
            <div className="font-serif-vn text-[11px] font-bold uppercase tracking-[1.2px] text-[#8B1E1E]">
              NGÀY ÂM
            </div>
            <div className="mt-1 font-serif-vn text-[32px] font-bold leading-none text-[#8B1E1E] tabular-nums">
              {info.lunar.day}
            </div>
            <div className="mt-1.5 text-[12px] font-semibold text-[#23150B]">
              Ngày {info.lunar.dayName}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-[#4A3525]">
              {info.lunar.napAm.name} ({info.lunar.napAm.element})
            </div>
            <span
              className={`mt-1.5 inline-block rounded-[4px] border-[1.8px] px-3 py-[2px] font-serif-vn text-[11px] font-bold tracking-[1.1px] ${
                info.dayStatus.isHoangDao
                  ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                  : "border-[#B91C1C] bg-[#FFF5F5] text-[#991B1B]"
              }`}
            >
              {info.dayStatus.isHoangDao ? "HOÀNG ĐẠO" : "TỊNH NHẬT"}
            </span>
          </div>

          <div
            className="flex flex-col items-center justify-start px-2 pb-3 pt-2.5"
            style={{ background: "linear-gradient(180deg, #F8EBD4 0%, #F4E2C1 100%)" }}
          >
            <div className="font-serif-vn text-[11px] font-bold uppercase tracking-[1.2px] text-[#8B1E1E]">
              THÁNG
            </div>
            <div className="mt-1 font-serif-vn text-[28px] font-bold leading-none text-[#1C130B] tabular-nums">
              {info.lunar.month}
              {info.lunar.isLeap ? " (N)" : ""}
            </div>
            <div className="mt-1.5 text-[12px] font-semibold text-[#23150B]">
              Tháng {info.lunar.monthName}
            </div>
            <div className="mt-0.5 text-[12px] font-semibold text-[#23150B]">
              Năm {info.lunar.yearName}
            </div>
          </div>
        </div>
      </section>

      {/* 1B. MOBILE QUICK CALENDAR UTILITIES STRIP */}
      <div className="no-print grid grid-cols-4 gap-1.5 text-center">
        {[
          { href: "/tien-ich-di-dong?tab=compass", icon: "🧭", label: "La Bàn" },
          { href: "/tien-ich-di-dong?tab=wallpaper", icon: "📱", label: "Màn Hình Khóa" },
          { href: "/tien-ich-di-dong?tab=countdown", icon: "⏳", label: "Đếm Ngược" },
          { href: "/mo-tinh-tam", icon: "🪵", label: "Mõ 108 Hạt" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#C28E3A]/65 bg-[#FFFDF7] px-1 py-2 text-[10.5px] font-extrabold text-[#7F1D1D] shadow-2xs transition hover:border-[#8B1E1E] hover:bg-[#FEF3C7] active:scale-95"
          >
            <span className="text-base leading-none" aria-hidden="true">
              {item.icon}
            </span>
            <span className="leading-tight">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* 2. CENTERED TEACUP SUPPORT DIVIDER PILL */}
      <div className="my-1 flex items-center justify-center gap-2 px-2">
        <div
          className="h-[1px] flex-1"
          style={{ background: "linear-gradient(90deg, transparent, rgba(194, 142, 58, 0.58))" }}
        />
        <button
          type="button"
          onClick={() => setTeaModalOpen(true)}
          aria-label="Mời tách trà ủng hộ duy trì Lịch Việt"
          title="Mời tách trà ủng hộ tác giả"
          className="lv-tea-divider-btn group"
        >
          <span className="lv-tea-divider-beam" aria-hidden="true" />
          <span className="lv-tea-divider-inner">
            <svg width="11" height="11" viewBox="0 0 16 16" className="lv-star-twinkle">
              <path d="M8 1 L9.8 6.2 L15 8 L9.8 9.8 L8 15 L6.2 9.8 L1 8 L6.2 6.2 Z" fill="#F59E0B" />
              <circle cx="8" cy="8" r="1.5" fill="#FFFBEB" />
            </svg>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M9 5 C9 3.5 10.5 3.5 10.5 2" stroke="#C27803" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M13.5 5 C13.5 3.5 15 3.5 15 2" stroke="#C27803" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M5 8 H16 V14 C16 16.5 14 18 10.5 18 C7 18 5 16.5 5 14 V8 Z" fill="#FFF6DC" stroke="#8B1E1E" strokeWidth="1.6" />
              <path d="M16 9.5 H18 C19.4 9.5 20 10.5 20 11.7 C20 13 19.3 14 18 14 H16" stroke="#8B1E1E" strokeWidth="1.6" />
              <line x1="4" y1="20" x2="17.5" y2="20" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <svg width="11" height="11" viewBox="0 0 16 16" className="lv-star-twinkle" style={{ animationDelay: "0.7s" }}>
              <path d="M8 1 L9.8 6.2 L15 8 L9.8 9.8 L8 15 L6.2 9.8 L1 8 L6.2 6.2 Z" fill="#F59E0B" />
              <circle cx="8" cy="8" r="1.5" fill="#FFFBEB" />
            </svg>
          </span>
        </button>
        <div
          className="h-[1px] flex-1"
          style={{ background: "linear-gradient(90deg, rgba(194, 142, 58, 0.58), transparent)" }}
        />
      </div>

      {/* 3. SINGLE UNIFIED LOWER FOLK CARD */}
      <section
        className="rounded-[14px] px-3.5 py-3.5 shadow-[0_4px_14px_rgba(92,64,40,0.08)]"
        style={{
          background: "#FFFDF7",
          border: "1px solid rgba(194, 142, 58, 0.48)",
        }}
      >
        <div className="border-b border-[#C28E3A]/30 pb-2.5 font-serif-vn text-[14.5px] font-bold text-[#7F1D1D]">
          Tiết {info.tietKhi.name}: {info.tietKhi.advice}
        </div>

        <div className="mb-2 mt-2.5 flex items-center justify-between gap-2">
          <h2 className="font-serif-vn text-[14px] font-bold text-[#7F1D1D]">
            6 khung giờ Hoàng đạo ngày {info.solar.day}/{info.solar.month}
          </h2>
          <span className="text-[13.5px] font-bold text-[#15803D]">
            Trực {info.truc.name} ({info.truc.quality})
          </span>
        </div>

        <div className="mb-3 grid grid-cols-3 gap-1.5">
          {info.gioHoangDao.map((g) => (
            <div key={g.chiIndex} className="rounded-[8px] bg-[#FAF1DE] px-1.5 py-2 text-center">
              <div className="font-serif-vn text-[14px] font-extrabold text-[#8B1E1E]">{g.canChi}</div>
              <div className="text-[12.5px] font-semibold text-[#4A3728]">{g.timeRange}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C28E3A]/25 pt-2.5 text-[14px] text-[#3B2A1E]">
          <div>
            Hỷ Thần: <strong className="text-[#8B1E1E]">{info.directions.hyThan}</strong> • Tài Thần:{" "}
            <strong className="text-[#15803D]">{info.directions.taiThan}</strong>
          </div>
          <div>
            Sao: <strong className="text-[#8B1E1E]">{info.sao.name}</strong> ({info.sao.quality})
          </div>
        </div>

        <div className="mt-2.5 border-t border-[#C28E3A]/25 pt-2.5">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex w-full cursor-pointer items-center justify-center gap-1 py-1 text-[14px] font-bold text-[#8B1E1E] hover:underline"
          >
            <span>
              {expanded
                ? `Thu gọn luận giải Trực ${info.truc.name}, Sao ${info.sao.name} & Xuất hành Khổng Minh ▴`
                : `Xem luận giải Trực ${info.truc.name}, Sao ${info.sao.name} & Xuất hành Khổng Minh ▾`}
            </span>
          </button>

          {expanded && (
            <div className="mt-3 grid gap-3 text-[14.5px] leading-relaxed">
              <div className="space-y-3 rounded-[10px] bg-[#FAF3E3] px-4 py-3.5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-serif-vn text-[15.5px] font-bold text-[#8B1E1E]">
                      Luận giải Ngày {info.truc.hanNom || `Trực ${info.truc.name}`}
                    </div>
                    <span
                      className={`shrink-0 rounded-[4px] border-[1.5px] px-2.5 py-0.5 text-[11.5px] font-extrabold uppercase tracking-wider ${
                        info.truc.quality === "Tốt"
                          ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                          : info.truc.quality === "Xấu"
                          ? "border-[#B91C1C] bg-[#FFF5F5] text-[#991B1B]"
                          : "border-[#B45309] bg-[#FFFBEB] text-[#92400E]"
                      }`}
                    >
                      {info.truc.quality}
                    </span>
                  </div>

                  {info.truc.summary && (
                    <p className="mt-2 text-[#2D1B10]">{info.truc.summary}</p>
                  )}

                  {info.truc.origin && (
                    <div className="mt-2.5 rounded-lg border border-[#C28E3A]/35 bg-[#FFFDF7] px-3.5 py-2.5">
                      <div className="text-[13.5px] font-bold text-[#8B1E1E]">
                        • Nguồn gốc &amp; Khí vận cổ học:
                      </div>
                      <p className="mt-1 text-[14px] text-[#3B2A1E]">{info.truc.origin}</p>
                    </div>
                  )}

                  {info.truc.categories && (
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-[#15803D]/25 bg-[#F0FDF4]/75 px-3 py-2.5">
                        <div className="text-[13.5px] font-extrabold text-[#14532D]">
                          💼 Công danh &amp; Sự nghiệp
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#1C130B]">{info.truc.categories.work}</p>
                      </div>
                      <div className="rounded-lg border border-[#C28E3A]/35 bg-[#FFFBEB]/85 px-3 py-2.5">
                        <div className="text-[13.5px] font-extrabold text-[#92400E]">
                          🏮 Gia đạo &amp; Hỷ sự
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#1C130B]">{info.truc.categories.love}</p>
                      </div>
                      <div className="rounded-lg border border-[#1D4ED8]/25 bg-[#EFF6FF]/75 px-3 py-2.5">
                        <div className="text-[13.5px] font-extrabold text-[#1E3A8A]">
                          🧭 Xuất hành &amp; Tài lộc
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#1C130B]">{info.truc.categories.travel}</p>
                      </div>
                      <div className="rounded-lg border border-[#B91C1C]/25 bg-[#FEF2F2]/75 px-3 py-2.5">
                        <div className="text-[13.5px] font-extrabold text-[#991B1B]">
                          ⚠️ Đại kỵ &amp; Cách hóa giải
                        </div>
                        <p className="mt-1 text-[13.5px] text-[#1C130B]">{info.truc.categories.avoid}</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-2.5 space-y-1.5">
                    <p className="text-[#14532D]">
                      - <strong>Việc nên làm:</strong> {info.truc.good}.
                    </p>
                    <p className="text-[#7F1D1D]">
                      - <strong>Việc kiêng kỵ:</strong> {info.truc.bad}.
                    </p>
                    {info.truc.advice && (
                      <p className="text-[#4A3525]">
                        - <strong>Lời khuyên ứng dụng:</strong> {info.truc.advice}
                      </p>
                    )}
                  </div>

                  {info.truc.poem && (
                    <div className="mt-2.5 rounded-lg border border-[#C28E3A]/35 bg-[#FFFDF7] px-3.5 py-2.5">
                      <div className="text-[13.5px] font-bold text-[#8B1E1E]">
                        • Thơ quyết Thập Nhị Kiến Trừ:
                      </div>
                      <pre className="mt-1 whitespace-pre-line font-serif-vn text-[14.5px] italic leading-relaxed text-[#3B2A1E]">
                        {info.truc.poem}
                      </pre>
                      {info.truc.poemExplain && (
                        <p className="mt-1.5 border-t border-[#C28E3A]/20 pt-1.5 text-[13.5px] text-[#5C4028]">
                          {info.truc.poemExplain}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <div className="border-t border-[#C28E3A]/30 pt-3">
                  <div className="font-serif-vn text-[15px] font-bold text-[#8B1E1E]">
                    Luận giải Nhị Thập Bát Tú (Sao {info.sao.name}
                    {info.sao.fullName ? ` — ${info.sao.fullName}` : ` — Hành ${info.sao.element}`} • {info.sao.quality}):
                  </div>
                  <p className="mt-1.5 text-[#14532D]">
                    - <strong>Nên làm:</strong> {info.sao.good}.
                  </p>
                  <p className="mt-1 text-[#3B2A1E]">
                    - <strong>Kiêng làm:</strong> {info.sao.bad}.
                  </p>
                  {info.sao.exception && (
                    <p className="mt-1 text-[#4A3525]">
                      - <strong>Ngoại lệ:</strong> {info.sao.exception}
                    </p>
                  )}
                  {info.sao.poem && (
                    <div className="mt-2.5 rounded-lg border border-[#C28E3A]/35 bg-[#FFFDF7] px-3.5 py-2.5">
                      <div className="text-[13.5px] font-bold text-[#8B1E1E]">• Thơ cổ truyền:</div>
                      <pre className="mt-1 whitespace-pre-line font-serif-vn text-[14.5px] italic leading-relaxed text-[#3B2A1E]">
                        {info.sao.poem}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 rounded-[10px] bg-[#FAF3E3] px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-serif-vn text-[15px] font-bold text-[#7F1D1D]">
                    Xuất hành Khổng Minh ({info.lunar.day}/{info.lunar.month} ÂL): Ngày {info.khongMinh.name}
                  </div>
                  <span
                    className={`shrink-0 rounded-[4px] border-[1.5px] px-2.5 py-0.5 text-[11.5px] font-extrabold uppercase tracking-wider ${
                      info.khongMinh.quality === "Tốt"
                        ? "border-[#15803D] bg-[#FFFDF7] text-[#15803D]"
                        : "border-[#B91C1C] bg-[#FFFDF7] text-[#B91C1C]"
                    }`}
                  >
                    {info.khongMinh.quality}
                  </span>
                </div>
                <p className="text-[#3B2A1E]">{info.khongMinh.desc}</p>

                <div className="pt-1 text-[13.5px] font-bold text-[#7F1D1D]">
                  6 khung giờ Lý Thuần Phong trong ngày:
                </div>

                <div className="grid gap-2">
                  {info.lyThuanPhong.map((ltp, idx) => {
                    const isGood = ltp.quality === "Tốt" || ltp.quality === "Rất tốt";
                    const slotMeta = LTP_HOURS[idx] || { range: ltp.slot, chi: "" };
                    return (
                      <div
                        key={ltp.slot}
                        className="rounded-[7px] bg-[#FFFDF7] px-3 py-2.5 text-[13.5px] leading-relaxed shadow-2xs"
                        style={{
                          borderLeft: `3.5px solid ${isGood ? "#15803D" : "#991B1B"}`,
                        }}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-1">
                          <span className={`font-bold ${isGood ? "text-[#14532D]" : "text-[#7F1D1D]"}`}>
                            {ltp.name} ({ltp.quality}) — {slotMeta.range}
                          </span>
                          <span className="text-[12.5px] font-semibold text-[#5C4028]">{slotMeta.chi}</span>
                        </div>
                        <p className="mt-1 text-[#4A3525]">{ltp.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Support Author Tea Modal */}
      {teaModalOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]"
          onClick={() => setTeaModalOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="vn-card w-full max-w-sm p-5 text-center text-xs">
            <div className="flex items-center justify-between border-b border-[var(--gold-border)] pb-2.5">
              <h3 className="font-serif-vn text-base font-bold text-[#7F1D1D]">Mời Tách Trà Ủng Hộ</h3>
              <button
                type="button"
                onClick={() => setTeaModalOpen(false)}
                className="rounded-lg p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-card-warm)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 leading-relaxed text-[var(--ink-secondary)]">
              Cảm ơn bạn đã sử dụng ứng dụng <strong>Lịch Việt &amp; Gia Lễ</strong>! Ứng dụng hoạt động hoàn toàn độc lập, không quảng cáo, giữ gìn nét đẹp văn hóa lịch vạn niên &amp; gia lễ cổ truyền Việt Nam.
            </p>
            <button
              type="button"
              onClick={() => setTeaModalOpen(false)}
              className="vn-btn-primary mt-4 w-full py-2 text-xs"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
      {/* Rich Lunar / Solar Date Picker Modal (triggered by THÁNG • NĂM pill) */}
      <LunarDatePickerModal
        open={datePickerOpen}
        initialDate={selectedDate}
        title="CHỌN NGÀY TỜ LỊCH (ÂM LỊCH / DƯƠNG LỊCH)"
        onClose={() => setDatePickerOpen(false)}
        onConfirm={(iso) => setSelectedDate(iso)}
      />
    </div>
  );
}
