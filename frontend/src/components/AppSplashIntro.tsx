"use client";

import React, { useEffect, useState } from "react";
import { DongSonDrumLogo } from "@/components/TraditionalIcons";
import { getFullDayInfo } from "@/lib/engine/lunar";

export function AppSplashIntro() {
  const [phase, setPhase] = useState<"hidden" | "show" | "fade">("hidden");
  const [todayLabel, setTodayLabel] = useState("");
  const [lunarLabel, setLunarLabel] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (window.sessionStorage.getItem("lv_splash_seen") === "1") {
        return;
      }
      window.sessionStorage.setItem("lv_splash_seen", "1");
    } catch {
      // ignore storage errors
    }

    const now = new Date();
    const info = getFullDayInfo(now.getFullYear(), now.getMonth() + 1, now.getDate());
    setTodayLabel(
      `${info.solar.weekdayName}, ${String(info.solar.day).padStart(2, "0")}/${String(
        info.solar.month
      ).padStart(2, "0")}/${info.solar.year}`
    );
    setLunarLabel(
      `Ngày ${info.lunar.day}/${info.lunar.month} ÂL • Năm ${info.lunar.yearName}`
    );

    setPhase("show");
    const t1 = window.setTimeout(() => setPhase("fade"), 1350);
    const t2 = window.setTimeout(() => setPhase("hidden"), 1950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      onClick={() => setPhase("hidden")}
      role="presentation"
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-center transition-all duration-500 ${
        phase === "fade" ? "pointer-events-none scale-105 opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 38%, #991B1B 0%, #6D1212 52%, #3B0909 100%)",
      }}
    >
      {/* Subtle Ornate Double Gold Border Frame */}
      <div className="pointer-events-none absolute inset-4 rounded-[26px] border-2 border-[#F59E0B]/55" />
      <div className="pointer-events-none absolute inset-6 rounded-[22px] border border-[#FDE68A]/30" />

      {/* Ambient Floating Gold Dust */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[
          { left: "16%", top: "24%", delay: "0s" },
          { left: "82%", top: "28%", delay: "0.3s" },
          { left: "24%", top: "74%", delay: "0.6s" },
          { left: "78%", top: "70%", delay: "0.2s" },
        ].map((dot, idx) => (
          <span
            key={idx}
            className="absolute h-2 w-2 animate-ping rounded-full bg-[#FDE047]/60"
            style={{ left: dot.left, top: dot.top, animationDelay: dot.delay, animationDuration: "2.2s" }}
          />
        ))}
      </div>

      {/* Central Spinning Aura + Đông Sơn Bronze Drum */}
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-36 w-36 rounded-full border border-dashed border-[#FDE68A]/50"
          style={{ animation: "lvSplashSpin 14s linear infinite" }}
        />
        <div className="absolute h-28 w-28 rounded-full bg-[#F59E0B]/25 blur-xl" />
        <div style={{ animation: "lvSplashPop 650ms cubic-bezier(0.22, 1, 0.36, 1) forwards" }}>
          <DongSonDrumLogo size={96} />
        </div>
      </div>

      {/* Brand Title & Today's Lunar Badge */}
      <div
        className="mt-6 space-y-2"
        style={{ animation: "lvSplashRise 700ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both" }}
      >
        <div className="text-[11px] font-extrabold uppercase tracking-[3px] text-[#FDE68A]/85">
          ✦ ẤN BẢN CỔ TRUYỀN ✦
        </div>
        <h1 className="font-serif-vn text-[28px] font-bold tracking-wide text-[#FEF3C7] drop-shadow">
          Lịch Việt &amp; Gia Lễ
        </h1>
        {todayLabel && (
          <div className="mx-auto mt-3 inline-flex flex-col items-center rounded-2xl border border-[#F59E0B]/70 bg-black/25 px-5 py-2 backdrop-blur-[2px]">
            <span className="text-[12.5px] font-bold text-[#FEF3C7]">{todayLabel}</span>
            <span className="mt-0.5 text-[11.5px] font-semibold text-[#FDE68A]">{lunarLabel}</span>
          </div>
        )}
      </div>

      {/* Bottom Progress Bar */}
      <div className="mt-8 h-1 w-36 overflow-hidden rounded-full bg-black/30">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FEF08A] to-[#F59E0B]"
          style={{ animation: "lvSplashBar 1.3s ease-out forwards" }}
        />
      </div>
      <div className="mt-3 text-[10.5px] font-medium text-[#FDE68A]/65">
        Chạm nhẹ để vào ngay
      </div>
    </div>
  );
}
