"use client";

import React, { useEffect, useState } from "react";
import { DongSonDrumLogo } from "@/components/TraditionalIcons";
import { getFullDayInfo } from "@/lib/engine/lunar";

export function AppSplashIntro() {
  const [phase, setPhase] = useState<"show" | "fade" | "hidden">("show");
  const [todayLabel, setTodayLabel] = useState("");
  const [lunarLabel, setLunarLabel] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (window.sessionStorage.getItem("lv_splash_seen") === "1") {
        document.documentElement.classList.add("lv-splash-done");
        setPhase("hidden");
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

    // Reveal calendar underneath smoothly right when fade starts
    const t1 = window.setTimeout(() => {
      document.documentElement.classList.add("lv-splash-done");
      setPhase("fade");
    }, 1150);
    const t2 = window.setTimeout(() => {
      setPhase("hidden");
    }, 1620);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      onClick={() => {
        document.documentElement.classList.add("lv-splash-done");
        setPhase("fade");
        window.setTimeout(() => setPhase("hidden"), 300);
      }}
      role="presentation"
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-center transition-opacity duration-450 ease-out ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 38%, #991B1B 0%, #6D1212 52%, #3B0909 100%)",
      }}
    >
      {/* Subtle Ornate Double Gold Border Frame */}
      <div className="pointer-events-none absolute inset-4 rounded-[26px] border-2 border-[#F59E0B]/55" />
      <div className="pointer-events-none absolute inset-6 rounded-[22px] border border-[#FDE68A]/30" />

      {/* Central Spinning Aura + Đông Sơn Bronze Drum */}
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-36 w-36 rounded-full border border-dashed border-[#FDE68A]/50"
          style={{ animation: "lvSplashSpin 14s linear infinite" }}
        />
        <div className="absolute h-28 w-28 rounded-full bg-[#F59E0B]/25 blur-xl" />
        <DongSonDrumLogo size={96} />
      </div>

      {/* Brand Title & Today's Lunar Badge */}
      <div className="mt-6 space-y-2">
        <div className="text-[11px] font-extrabold uppercase tracking-[3px] text-[#FDE68A]/85">
          ✦ ẤN BẢN CỔ TRUYỀN ✦
        </div>
        <h1 className="font-serif-vn text-[28px] font-bold tracking-wide text-[#FEF3C7] drop-shadow">
          Lịch Việt &amp; Gia Lễ
        </h1>
        <div className="mx-auto mt-3 inline-flex min-h-[48px] flex-col items-center justify-center rounded-2xl border border-[#F59E0B]/70 bg-black/25 px-5 py-2 backdrop-blur-[2px]">
          <span className="text-[12.5px] font-bold text-[#FEF3C7]">
            {todayLabel || "Lịch Vạn Niên Việt Nam"}
          </span>
          <span className="mt-0.5 text-[11.5px] font-semibold text-[#FDE68A]">
            {lunarLabel || "Âm Dương Chuẩn Thiên Văn"}
          </span>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="mt-8 h-1 w-36 overflow-hidden rounded-full bg-black/30">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FEF08A] to-[#F59E0B]"
          style={{ animation: "lvSplashBar 1.1s ease-out forwards" }}
        />
      </div>
      <div className="mt-3 text-[10.5px] font-medium text-[#FDE68A]/65">
        Chạm nhẹ để vào ngay
      </div>
    </div>
  );
}
