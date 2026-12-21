"use client";

import React, { useEffect, useRef, useState } from "react";
import { Ruler, MoveHorizontal } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { apiFetch } from "@/lib/api";

interface RulerEntry {
  label: string;
  usage: string;
  cung: string;
  subCung: string;
  isGood: boolean;
}

interface LoBanRes {
  mm: number;
  cm: number;
  rulers: {
    thongThuy522: RulerEntry;
    duongTrach429: RulerEntry;
    amPhan388: RulerEntry;
  };
}

const PRESETS = [
  { label: "Bàn thờ treo (81cm)", mm: 810 },
  { label: "Bàn thờ đứng (127cm)", mm: 1270 },
  { label: "Tủ thờ lớn (153cm)", mm: 1530 },
  { label: "Cửa chính (215cm)", mm: 2150 },
  { label: "Cửa thông phòng (88cm)", mm: 880 },
  { label: "Mặt bếp (60cm)", mm: 600 },
  { label: "Bậc tam cấp (107cm)", mm: 1070 },
];

const SEGMENTS_522 = [
  { name: "Quý Nhân", good: true },
  { name: "Hiểm Họa", good: false },
  { name: "Thiên Tai", good: false },
  { name: "Thiên Tài", good: true },
  { name: "Nhân Lộc", good: true },
  { name: "Cô Độc", good: false },
  { name: "Thiên Tặc", good: false },
  { name: "Tể Tướng", good: true },
];

const SEGMENTS_429 = [
  { name: "Tài", good: true },
  { name: "Bệnh", good: false },
  { name: "Ly", good: false },
  { name: "Nghĩa", good: true },
  { name: "Quan", good: true },
  { name: "Kiếp", good: false },
  { name: "Hại", good: false },
  { name: "Bản", good: true },
];

const SEGMENTS_388 = [
  { name: "Đinh", good: true },
  { name: "Hại", good: false },
  { name: "Vượng", good: true },
  { name: "Khổ", good: false },
  { name: "Nghĩa", good: true },
  { name: "Quan", good: true },
  { name: "Tử", good: false },
  { name: "Hưng", good: true },
  { name: "Thất", good: false },
  { name: "Tài", good: true },
];

function InteractiveRulerTape({
  mm,
  cycleMm,
  segments,
  onDragDeltaMm,
}: {
  mm: number;
  cycleMm: number;
  segments: Array<{ name: string; good: boolean }>;
  onDragDeltaMm: (deltaMm: number) => void;
}) {
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const posPct = (((mm % cycleMm) + cycleMm) % cycleMm) / cycleMm;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    if (Math.abs(dx) >= 2) {
      dragRef.current.lastX = e.clientX;
      // Dragging right increases or decreases mm smoothly (1px ~ 1mm)
      onDragDeltaMm(Math.round(-dx * 0.8));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title="Kéo ngang trái/phải trực tiếp trên thước để đo kích thước"
      className="relative mt-2.5 select-none touch-none overflow-hidden rounded-xl border-2 border-[#C28E3A] bg-[#FFFDF7] shadow-inner cursor-grab active:cursor-grabbing"
    >
      {/* mm tick marks */}
      <div className="flex h-4 items-end justify-between border-b border-[#C28E3A]/40 bg-gradient-to-b from-[#FAF0D7] to-[#EFE0BE] px-1">
        {Array.from({ length: 48 }).map((_, idx) => (
          <span
            key={idx}
            className={`w-[1px] bg-[#6E533E]/70 ${
              idx % 8 === 0 ? "h-3.5 bg-[#7F1D1D]" : idx % 4 === 0 ? "h-2.5" : "h-1.5"
            }`}
          />
        ))}
      </div>
      {/* Red/Black Cung segments */}
      <div className="flex w-full">
        {segments.map((seg) => (
          <div
            key={seg.name}
            style={{ width: `${100 / segments.length}%` }}
            className={`border-r border-white/25 py-2.5 text-center text-[10px] font-extrabold leading-tight ${
              seg.good
                ? "bg-gradient-to-b from-[#B91C1C] to-[#8B1E1E] text-[#FEF3C7]"
                : "bg-gradient-to-b from-[#292524] to-[#1C1917] text-stone-300"
            }`}
          >
            <span className="block truncate px-0.5">{seg.name}</span>
          </div>
        ))}
      </div>
      {/* Gold-Crimson Position Indicator Needle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2.5px] bg-[#FACC15] shadow-[0_0_10px_#facc15]"
        style={{ left: `${posPct * 100}%` }}
      >
        <div className="absolute -left-[7px] -top-0.5 h-3 w-4 rounded-b-full border border-[#6D1212] bg-[#F59E0B] shadow" />
      </div>
    </div>
  );
}

export default function ThuocLoBanPage() {
  const [mm, setMm] = useState(1270);
  const [data, setData] = useState<LoBanRes | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      apiFetch<LoBanRes>(`/horoscope/loban?mm=${mm}`).then(setData).catch(() => {});
    }, 40);
    return () => window.clearTimeout(id);
  }, [mm]);

  const handleDragDelta = (delta: number) => {
    setMm((prev) => Math.max(10, Math.min(20000, prev + delta)));
  };

  return (
    <AppShell>
      <div className="space-y-3.5">
        <section className="vn-card-ornate p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                <Ruler className="h-5 w-5 text-[var(--vermilion)]" />
                Thước Lỗ Ban 3 Loại Đồng Bộ
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Kéo trực tiếp trên mặt thước, trượt thanh đo hoặc nhập mm/cm để tra cung Đỏ (Cát) / Đen (Hung).
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C28E3A] bg-[#FEF3C7] px-2.5 py-1 text-[10.5px] font-extrabold text-[#7F1D1D]">
              <MoveHorizontal className="h-3 w-3" /> Kéo thước
            </span>
          </div>

          {/* Numeric Input & Steppers */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMm((v) => Math.max(10, v - 10))}
              className="vn-pill-idle rounded-xl px-2.5 py-2 text-xs font-bold hover:bg-[#FEF3C7]"
            >
              -1 cm
            </button>
            <button
              type="button"
              onClick={() => setMm((v) => Math.max(1, v - 1))}
              className="vn-pill-idle rounded-xl px-2.5 py-2 text-xs font-bold hover:bg-[#FEF3C7]"
            >
              -1 mm
            </button>
            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-[var(--vermilion)] bg-white px-3 py-1.5 shadow-inner">
              <input
                type="number"
                min={1}
                max={20000}
                value={mm}
                onChange={(e) => setMm(Math.max(1, Math.min(20000, Number(e.target.value) || 1)))}
                className="w-24 text-center font-serif-vn text-xl font-bold text-[var(--vermilion-dark)] outline-none"
              />
              <span className="text-xs font-bold text-[var(--ink-muted)]">
                mm ({(mm / 10).toFixed(1)} cm)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMm((v) => Math.min(20000, v + 1))}
              className="vn-pill-idle rounded-xl px-2.5 py-2 text-xs font-bold hover:bg-[#FEF3C7]"
            >
              +1 mm
            </button>
            <button
              type="button"
              onClick={() => setMm((v) => Math.min(20000, v + 10))}
              className="vn-pill-idle rounded-xl px-2.5 py-2 text-xs font-bold hover:bg-[#FEF3C7]"
            >
              +1 cm
            </button>
          </div>

          <input
            type="range"
            min={300}
            max={3000}
            value={Math.min(3000, Math.max(300, mm))}
            onChange={(e) => setMm(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--vermilion)]"
          />

          {/* Presets */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setMm(p.mm)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                  mm === p.mm
                    ? "vn-pill-active"
                    : "border-[var(--gold-border)] bg-[var(--bg-card-warm)] text-[var(--ink-secondary)] hover:bg-[var(--gold-light)]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </section>

        {/* 3 Visual Draggable Ruler Cards */}
        {data && (
          <div className="space-y-3">
            {[
              { entry: data.rulers.thongThuy522, cycle: 522, segs: SEGMENTS_522 },
              { entry: data.rulers.duongTrach429, cycle: 429, segs: SEGMENTS_429 },
              { entry: data.rulers.amPhan388, cycle: 388, segs: SEGMENTS_388 },
            ].map(({ entry, cycle, segs }) => (
              <div
                key={entry.label}
                className={`vn-card border-l-4 p-4 ${
                  entry.isGood ? "border-l-[var(--vermilion-bright)]" : "border-l-stone-700"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-serif-vn text-sm font-bold text-[var(--ink-primary)]">
                      {entry.label}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)]">{entry.usage}</div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold ${
                      entry.isGood
                        ? "border border-red-200 bg-red-100 text-[var(--vermilion-bright)]"
                        : "border border-stone-300 bg-stone-200 text-stone-700"
                    }`}
                  >
                    {entry.isGood ? "✦ CUNG ĐỎ (TỐT)" : "✕ CUNG ĐEN (XẤU)"}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-extrabold text-[var(--vermilion-dark)]">Cung {entry.cung}</span>
                  <span className="text-[var(--ink-muted)]">→</span>
                  <span className="font-bold text-[var(--ink-primary)]">{entry.subCung}</span>
                </div>

                <InteractiveRulerTape
                  mm={mm}
                  cycleMm={cycle}
                  segments={segs}
                  onDragDeltaMm={handleDragDelta}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
