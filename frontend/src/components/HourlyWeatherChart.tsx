"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Droplets, Pause, Play, Wind } from "lucide-react";
import { WeatherArtIcon } from "@/components/WeatherArtIcons";

export interface ChartHourlyPoint {
  hourLabel: string;
  temp: number;
  feelsLike?: number;
  humidity?: number;
  wind?: number;
  windDir?: string;
  uvIndex?: number;
  rainProb: number;
  icon: string;
  desc: string;
}

const QUICK_SESSIONS = [
  { label: "Sáng", targetHour: 7, icon: "🌅" },
  { label: "Trưa", targetHour: 12, icon: "☀️" },
  { label: "Chiều", targetHour: 16, icon: "🌤️" },
  { label: "Tối", targetHour: 20, icon: "🌙" },
];

export function HourlyWeatherChart({
  hours,
  activeIndex,
  minSelectableIndex = 0,
  onSelectIndex,
}: {
  hours: ChartHourlyPoint[];
  activeIndex: number;
  minSelectableIndex?: number;
  onSelectIndex: (idx: number) => void;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingChartRef = useRef(false);
  const draggingTrackRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const minIdx = Math.max(0, Math.min(hours.length - 1, minSelectableIndex));
  const safeIdx = Math.max(minIdx, Math.min(hours.length - 1, activeIndex));
  const active = hours[safeIdx] || hours[0];

  const selectClamped = (idx: number) => {
    const clamped = Math.max(minIdx, Math.min(hours.length - 1, idx));
    onSelectIndex(clamped);
  };

  // Autoplay sweep from minIdx -> last hour
  useEffect(() => {
    if (!playing || hours.length <= 1) return;
    const id = window.setInterval(() => {
      const next = safeIdx + 1 >= hours.length ? minIdx : safeIdx + 1;
      onSelectIndex(next);
    }, 550);
    return () => window.clearInterval(id);
  }, [playing, safeIdx, minIdx, hours.length, onSelectIndex]);

  const W = 600;
  const H = 170;
  const PAD_L = 36;
  const PAD_R = 16;
  const PAD_T = 22;
  const PAD_B = 28;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const { minT, maxT, points, linePath, areaPath } = useMemo(() => {
    if (!hours.length) {
      return { minT: 15, maxT: 30, points: [], linePath: "", areaPath: "" };
    }
    const temps = hours.map((h) => h.temp);
    const rawMin = Math.min(...temps);
    const rawMax = Math.max(...temps);
    const min = rawMin - 2;
    const max = Math.max(rawMax + 2, min + 4);

    const pts = hours.map((h, i) => {
      const x = PAD_L + (hours.length > 1 ? (i / (hours.length - 1)) * plotW : plotW / 2);
      const y = PAD_T + ((max - h.temp) / (max - min)) * plotH;
      return { x, y, h };
    });

    let d = "";
    pts.forEach((p, i) => {
      if (i === 0) {
        d += `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      } else {
        const prev = pts[i - 1];
        const midX = ((prev.x + p.x) / 2).toFixed(1);
        d += ` C ${midX} ${prev.y.toFixed(1)}, ${midX} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }
    });

    const bottomY = PAD_T + plotH;
    const area =
      pts.length > 0
        ? `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${bottomY} L ${pts[0].x.toFixed(1)} ${bottomY} Z`
        : "";

    return { minT: min, maxT: max, points: pts, linePath: d, areaPath: area };
  }, [hours, plotH, plotW]);

  const updateFromChartX = (clientX: number) => {
    if (!svgRef.current || hours.length <= 1) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * W;
    const ratio = Math.max(0, Math.min(1, (relX - PAD_L) / plotW));
    const idx = Math.round(ratio * (hours.length - 1));
    selectClamped(idx);
  };

  const updateFromTrackX = (clientX: number) => {
    if (!trackRef.current || hours.length <= 1) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (hours.length - 1));
    selectClamped(idx);
  };

  const jumpToHour = (targetHour: number) => {
    setPlaying(false);
    const targetPrefix = `${String(targetHour).padStart(2, "0")}:`;
    const found = hours.findIndex((h) => h.hourLabel.startsWith(targetPrefix));
    if (found >= minIdx) {
      selectClamped(found);
    }
  };

  if (!active || points.length === 0) return null;

  const activePt = points[safeIdx] || points[0];
  const midT = Math.round((minT + maxT) / 2);
  const pct = hours.length > 1 ? (safeIdx / (hours.length - 1)) * 100 : 0;

  return (
    <div className="space-y-2.5">
      {/* Live Scrubbed Hour Detail Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[13px] border border-[#C28E3A]/60 bg-gradient-to-r from-[#FEF9EC] via-[#FFFDF7] to-[#FAF3E3] px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFC9A3] bg-white shadow-2xs">
            <WeatherArtIcon icon={active.icon} size={36} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#8B1E1E] px-2 py-0.5 text-[11px] font-extrabold text-[#FEF08A]">
                {active.hourLabel}
              </span>
              <span className="font-serif-vn text-[18px] font-extrabold leading-none text-[#7F1D1D]">
                {active.temp}°C
              </span>
              <span className="text-[12px] font-bold text-[#3B2A1E]">{active.desc}</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-semibold text-[#5C4028]">
              {active.feelsLike !== undefined && <span>Cảm giác: {active.feelsLike}°C</span>}
              {active.humidity !== undefined && <span>Độ ẩm: {active.humidity}%</span>}
              {active.wind !== undefined && (
                <span className="inline-flex items-center gap-0.5">
                  <Wind className="h-3 w-3 text-[#15803D]" />
                  {active.wind} km/h
                </span>
              )}
              <span className="inline-flex items-center gap-0.5 text-[#2563EB]">
                <Droplets className="h-3 w-3" />
                Mưa: {active.rainProb}%
              </span>
            </div>
          </div>
        </div>

        {/* Step Previous / Next Hour Buttons */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={safeIdx <= minIdx}
            onClick={() => {
              setPlaying(false);
              selectClamped(safeIdx - 1);
            }}
            aria-label="Giờ trước"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#C28E3A] bg-white text-[#7F1D1D] transition hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={safeIdx >= hours.length - 1}
            onClick={() => {
              setPlaying(false);
              selectClamped(safeIdx + 1);
            }}
            aria-label="Giờ tiếp theo"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#C28E3A] bg-white text-[#7F1D1D] transition hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive SVG Area + Rain Bar Chart + Luxury Daylight Timeline Scrubber */}
      <div className="relative rounded-[14px] border border-[#E5D3B3] bg-[#FFFDF8] p-2.5">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="h-[155px] w-full cursor-ew-resize select-none touch-none"
          onPointerDown={(e) => {
            setPlaying(false);
            draggingChartRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromChartX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingChartRef.current) {
              updateFromChartX(e.clientX);
            }
          }}
          onPointerUp={() => {
            draggingChartRef.current = false;
          }}
          onPointerCancel={() => {
            draggingChartRef.current = false;
          }}
        >
          <defs>
            <linearGradient id="lvTempArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.42" />
              <stop offset="60%" stopColor="#DC2626" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="lvTempStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="50%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {[
            { t: maxT, y: PAD_T },
            { t: midT, y: PAD_T + plotH / 2 },
            { t: minT, y: PAD_T + plotH },
          ].map((g, gi) => (
            <g key={gi}>
              <line
                x1={PAD_L}
                y1={g.y}
                x2={W - PAD_R}
                y2={g.y}
                stroke="#E5D3B3"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={PAD_L - 6}
                y={g.y + 4}
                textAnchor="end"
                fontSize="10.5"
                fontWeight="700"
                fill="#8B5E34"
              >
                {Math.round(g.t)}°
              </text>
            </g>
          ))}

          {/* Rain Probability Mini Bars along bottom */}
          {points.map((p, i) => {
            const barH = (p.h.rainProb / 100) * (plotH * 0.42);
            if (barH < 1) return null;
            return (
              <rect
                key={`rain-${i}`}
                x={p.x - 4}
                y={PAD_T + plotH - barH}
                width="8"
                height={barH}
                rx="2"
                fill={i === safeIdx ? "rgba(37, 99, 235, 0.48)" : "rgba(59, 130, 246, 0.2)"}
              />
            );
          })}

          {/* Temperature Area & Smooth Line */}
          <path d={areaPath} fill="url(#lvTempArea)" />
          <path d={linePath} fill="none" stroke="url(#lvTempStroke)" strokeWidth="2.8" strokeLinecap="round" />

          {/* Dimmed Past-Hours Veil when minIdx > 0 (past hours on Today are locked) */}
          {minIdx > 0 && points[minIdx] && (
            <rect
              x={PAD_L}
              y={PAD_T - 4}
              width={Math.max(0, points[minIdx].x - PAD_L)}
              height={plotH + 4}
              fill="rgba(255, 253, 248, 0.62)"
              pointerEvents="none"
            />
          )}

          {/* Active Vertical Cursor Line + Glowing Point + Floating Temp Pill */}
          <line
            x1={activePt.x}
            y1={PAD_T - 4}
            x2={activePt.x}
            y2={PAD_T + plotH}
            stroke="#8B1E1E"
            strokeWidth="1.6"
            strokeDasharray="3 2"
          />
          <circle cx={activePt.x} cy={activePt.y} r="8" fill="rgba(185, 28, 28, 0.2)" />
          <circle cx={activePt.x} cy={activePt.y} r="4.8" fill="#FEF08A" stroke="#8B1E1E" strokeWidth="2.4" />

          {/* Floating Temperature Callout above active dot */}
          <g
            transform={`translate(${Math.max(
              PAD_L + 22,
              Math.min(W - PAD_R - 22, activePt.x)
            )}, ${Math.max(12, activePt.y - 12)})`}
          >
            <rect x="-20" y="-11" width="40" height="17" rx="8.5" fill="#8B1E1E" />
            <text x="0" y="1" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FEF08A">
              {active.temp}°C
            </text>
          </g>

          {/* X-Axis Hour Ticks */}
          {points.map((p, i) => {
            const showTick = i === 0 || i === points.length - 1 || i % 4 === 0;
            if (!showTick) return null;
            return (
              <text
                key={`x-${i}`}
                x={p.x}
                y={H - 8}
                textAnchor="middle"
                fontSize="10"
                fontWeight={i === safeIdx ? "800" : "600"}
                fill={i === safeIdx ? "#8B1E1E" : "#6E533E"}
              >
                {p.h.hourLabel}
              </text>
            );
          })}
        </svg>

        {/* Custom Daylight Gradient Timeline Scrubber with 24 Ruler Ticks & Pill Thumb */}
        <div className="mt-1.5 border-t border-[#E5D3B3]/75 pt-2.5">
          <div className="px-3">
            <div
              ref={trackRef}
              role="slider"
              aria-label="Thanh thời gian 24 giờ"
              aria-valuemin={minIdx}
              aria-valuemax={hours.length - 1}
              aria-valuenow={safeIdx}
              aria-valuetext={active.hourLabel}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setPlaying(false);
                  selectClamped(safeIdx - 1);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setPlaying(false);
                  selectClamped(safeIdx + 1);
                }
              }}
              onPointerDown={(e) => {
                setPlaying(false);
                draggingTrackRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromTrackX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingTrackRef.current) {
                  updateFromTrackX(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingTrackRef.current = false;
              }}
              onPointerCancel={() => {
                draggingTrackRef.current = false;
              }}
              className="relative flex h-9 cursor-ew-resize select-none items-center touch-none"
            >
              {/* Daylight Gradient Track */}
              <div
                className="relative h-2.5 w-full overflow-hidden rounded-full border border-[#C28E3A]/60 shadow-inner"
                style={{
                  background:
                    "linear-gradient(90deg, #CBD5E1 0%, #94A3B8 16%, #FDE68A 30%, #FBBF24 52%, #FB923C 72%, #94A3B8 88%, #CBD5E1 100%)",
                }}
              >
                {/* Active Crimson Progress Overlay */}
                <div
                  className="h-full rounded-full transition-[width] duration-75"
                  style={{
                    width: `${pct}%`,
                    background: "linear-gradient(90deg, rgba(139,30,30,0.22) 0%, rgba(139,30,30,0.58) 100%)",
                  }}
                />
              </div>

              {/* 24 Subtle Hour Ruler Ticks */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-[2px]">
                {hours.map((_, i) => (
                  <span
                    key={i}
                    className={`block w-[1px] rounded-full ${
                      i % 4 === 0 ? "h-3.5 bg-[#5C4028]/45" : "h-2 bg-[#5C4028]/25"
                    }`}
                  />
                ))}
              </div>

              {/* Lacquer-Gold Pill Thumb displaying live hour */}
              <div
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-75"
                style={{ left: `${pct}%` }}
              >
                <div className="flex items-center gap-1 rounded-full border-2 border-[#FDE047] bg-gradient-to-b from-[#991B1B] to-[#6D1212] px-2.5 py-1 text-[10.5px] font-extrabold text-[#FEF08A] shadow-[0_3px_10px_rgba(109,18,18,0.42)]">
                  <span className="h-2.5 w-[1.5px] rounded-full bg-[#FDE047]/65" />
                  <span className="tabular-nums">{active.hourLabel}</span>
                  <span className="h-2.5 w-[1.5px] rounded-full bg-[#FDE047]/65" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Controls Row: Play 24h + 4 Quick Session Jump Pills */}
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5 px-0.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                playing
                  ? "bg-[#8B1E1E] text-[#FEF08A] shadow-sm"
                  : "border border-[#C28E3A] bg-[#FAF3E3] text-[#7F1D1D] hover:bg-[#FEF3C7]"
              }`}
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
              <span>{playing ? "Dừng" : "Phát 24h"}</span>
            </button>

            <div className="flex flex-wrap items-center gap-1">
              {QUICK_SESSIONS.map((s) => {
                const targetPrefix = `${String(s.targetHour).padStart(2, "0")}:`;
                const foundIdx = hours.findIndex((h) => h.hourLabel.startsWith(targetPrefix));
                const isPast = foundIdx >= 0 && foundIdx < minIdx;
                const isAtSession = active.hourLabel.startsWith(targetPrefix);
                return (
                  <button
                    key={s.label}
                    type="button"
                    disabled={isPast}
                    onClick={() => jumpToHour(s.targetHour)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      isPast
                        ? "cursor-not-allowed border-[#E5D3B3] bg-[#FAF6EC] text-[#A89680] opacity-55"
                        : isAtSession
                        ? "cursor-pointer border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D]"
                        : "cursor-pointer border-[#DFC9A3] bg-white text-[#5C4028] hover:bg-[#FAF3E3]"
                    }`}
                  >
                    <span>{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
