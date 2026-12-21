"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, Volume2, Compass, Bell } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export default function MoTinhTamPage() {
  const [subTab, setSubTab] = useState<"mo" | "level">("mo");

  // Mõ Tịnh Tâm 108 Hạt state
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [bpm, setBpm] = useState(60);
  const [toneMode, setToneMode] = useState<"classic" | "deep">("classic");
  const [pulse, setPulse] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Thước Thủy Cân Bằng state
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [sensorActive, setSensorActive] = useState(false);

  const playSound = useCallback(
    (type: "mo" | "bell") => {
      if (typeof window === "undefined") return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;

      if (type === "mo") {
        // Authentic hollow wooden fish (Mõ gỗ): dual resonant sine/triangle + wood tap click
        const baseFreq = toneMode === "classic" ? 560 : 390;
        const endFreq = toneMode === "classic" ? 210 : 145;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(baseFreq, now);
        osc1.frequency.exponentialRampToValueAtTime(endFreq, now + 0.065);

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(baseFreq * 1.48, now);
        osc2.frequency.exponentialRampToValueAtTime(endFreq * 1.35, now + 0.05);

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(toneMode === "classic" ? 780 : 520, now);
        filter.Q.setValueAtTime(2.8, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.55, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.17);
        osc2.stop(now + 0.17);
      } else {
        // Temple Bronze Bell (Chuông đồng chùa): multi-harmonic shimmer decay
        const partials = [
          { freq: 432, amp: 0.34, dur: 2.5 },
          { freq: 864, amp: 0.14, dur: 1.9 },
          { freq: 1190, amp: 0.08, dur: 1.4 },
          { freq: 1728, amp: 0.04, dur: 0.9 },
        ];
        partials.forEach((p) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(p.freq, now);
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(p.amp, now + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0008, now + p.dur);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + p.dur + 0.05);
        });
      }
    },
    [toneMode]
  );

  const strikeMo = useCallback(() => {
    setPulse(true);
    setTimeout(() => setPulse(false), 120);
    setCount((prev) => {
      const next = prev + 1;
      if (next >= 108) {
        playSound("bell");
        setRounds((r) => r + 1);
        return 0;
      }
      playSound("mo");
      return next;
    });
  }, [playSound]);

  // Spacebar shortcut to strike Mõ
  useEffect(() => {
    if (subTab !== "mo") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" && (e.target as HTMLElement)?.tagName !== "INPUT") {
        e.preventDefault();
        strikeMo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [subTab, strikeMo]);

  useEffect(() => {
    if (!autoPlay) return;
    const ms = Math.round(60000 / bpm);
    const id = setInterval(strikeMo, ms);

    // Keep phone screen awake while auto-chanting
    let sentinel: { release: () => Promise<void> } | null = null;
    const wl = (navigator as unknown as { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock;
    wl?.request("screen").then((s) => { sentinel = s; }).catch(() => {});

    return () => {
      clearInterval(id);
      sentinel?.release().catch(() => {});
    };
  }, [autoPlay, bpm, strikeMo]);

  useEffect(() => {
    if (!sensorActive || typeof window === "undefined") return;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null) setTiltX(Math.max(-45, Math.min(45, Math.round(e.gamma * 10) / 10)));
      if (e.beta !== null) setTiltY(Math.max(-45, Math.min(45, Math.round(e.beta * 10) / 10)));
    };
    window.addEventListener("deviceorientation", onOrient);
    return () => window.removeEventListener("deviceorientation", onOrient);
  }, [sensorActive]);

  const isLevel = Math.abs(tiltX) <= 1.2 && Math.abs(tiltY) <= 1.2;

  return (
    <AppShell>
      <div className="space-y-3.5">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("mo")}
            className={`rounded-full py-2 text-xs font-bold ${subTab === "mo" ? "vn-pill-active" : "vn-pill-idle"}`}
          >
            Mõ Tịnh Tâm 108 Hạt
          </button>
          <button
            type="button"
            onClick={() => setSubTab("level")}
            className={`rounded-full py-2 text-xs font-bold ${subTab === "level" ? "vn-pill-active" : "vn-pill-idle"}`}
          >
            Thước Thủy Cân Bằng
          </button>
        </div>

        {subTab === "mo" ? (
          <section className="vn-card-ornate space-y-4 p-5 text-center">
            <div>
              <h2 className="font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">
                Mõ Tịnh Tâm 108 Hạt
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Chạm vào mõ (hoặc bấm phím Cách) • Tự điểm chuông đồng ngân khi tròn 108 hạt
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs">
              <div className="vn-card-warm px-4 py-2">
                <div className="text-[10px] font-bold uppercase text-[var(--ink-muted)]">Hạt hiện tại</div>
                <div className="font-serif-vn text-2xl font-bold text-[var(--vermilion-dark)]">
                  {count} / 108
                </div>
              </div>
              <div className="vn-card-warm px-4 py-2">
                <div className="text-[10px] font-bold uppercase text-[var(--ink-muted)]">Số tràng hoàn tất</div>
                <div className="font-serif-vn text-2xl font-bold text-[var(--jade-green)]">{rounds}</div>
              </div>
            </div>

            {/* 108-Bead Animated SVG Mala Ring + Interactive Lacquer Wooden Fish */}
            <div className="relative mx-auto flex h-60 w-60 items-center justify-center">
              <svg viewBox="0 0 240 240" className="pointer-events-none absolute inset-0 h-full w-full">
                {Array.from({ length: 108 }).map((_, i) => {
                  const angle = (i / 108) * Math.PI * 2 - Math.PI / 2;
                  const r = 108;
                  const cx = 120 + r * Math.cos(angle);
                  const cy = 120 + r * Math.sin(angle);
                  const lit = i < count;
                  const isGuru = i === 0;
                  return (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={isGuru ? 4.2 : lit ? 2.8 : 2.0}
                      fill={isGuru ? "#F59E0B" : lit ? "#B91C1C" : "#D6C2A3"}
                      stroke={lit || isGuru ? "#FDE68A" : "none"}
                      strokeWidth={0.7}
                    />
                  );
                })}
              </svg>

              <button
                type="button"
                onClick={strikeMo}
                className={`relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-[#F59E0B] shadow-[0_10px_28px_rgba(127,29,29,0.45)] transition-transform ${
                  pulse ? "scale-95" : "scale-100 hover:scale-[1.02]"
                }`}
                style={{
                  background: "radial-gradient(circle at 35% 30%, #B91C1C, #6D1212 75%)",
                }}
              >
                <Volume2 className="h-10 w-10 text-[#FDE68A]" />
                <span className="mt-1.5 font-serif-vn text-base font-bold text-[#FEF3C7]">Gõ Mõ</span>
                <span className="text-[10px] text-[#FDE68A]/90">Nam Mô A Di Đà Phật</span>
              </button>
            </div>

            {/* Tone Selector */}
            <div className="flex items-center justify-center gap-2 text-xs">
              <span className="font-semibold text-[var(--ink-muted)]">Âm sắc mõ:</span>
              <button
                type="button"
                onClick={() => setToneMode("classic")}
                className={`rounded-full px-3 py-1 font-bold ${
                  toneMode === "classic" ? "vn-pill-active" : "vn-pill-idle"
                }`}
              >
                Thanh trong
              </button>
              <button
                type="button"
                onClick={() => setToneMode("deep")}
                className={`rounded-full px-3 py-1 font-bold ${
                  toneMode === "deep" ? "vn-pill-active" : "vn-pill-idle"
                }`}
              >
                Trầm ấm
              </button>
            </div>

            {/* Auto-rhythm Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className="vn-btn-primary flex items-center gap-1.5 px-4 py-2"
              >
                {autoPlay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {autoPlay ? "Dừng Nhịp" : "Gõ Tự Động"}
              </button>
              <button
                type="button"
                onClick={() => playSound("bell")}
                className="vn-pill-idle inline-flex items-center gap-1 rounded-xl px-3 py-2 font-bold"
              >
                <Bell className="h-3.5 w-3.5 text-[#B45309]" /> Điểm Chuông
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setCount(0);
                }}
                className="vn-pill-idle flex items-center gap-1 rounded-xl px-3 py-2 font-bold"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Đặt lại
              </button>
            </div>

            <div className="mx-auto max-w-xs text-xs">
              <label className="font-semibold text-[var(--ink-secondary)]">
                Tốc độ nhịp: {bpm} nhịp/phút
              </label>
              <input
                type="range"
                min={30}
                max={120}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="mt-1 w-full accent-[var(--vermilion)]"
              />
            </div>
          </section>
        ) : (
          <section className="vn-card-ornate space-y-4 p-5 text-center">
            <h2 className="flex items-center justify-center gap-2 font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">
              <Compass className="h-5 w-5 text-[var(--vermilion)]" />
              Thước Thủy Cân Bằng Gia Trạch
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Dùng để căn chỉnh độ phẳng bàn thờ, khung ảnh, tranh treo tường. Bật cảm biến trên điện thoại hoặc kéo thử độ nghiêng bên dưới.
            </p>

            {/* Circular Bubble Level */}
            <div className="flex justify-center py-2">
              <div
                className={`relative flex h-48 w-48 items-center justify-center rounded-full border-4 transition-colors ${
                  isLevel
                    ? "border-emerald-600 bg-emerald-50 shadow-[0_0_24px_rgba(21,128,61,0.3)]"
                    : "border-[var(--gold-border)] bg-[var(--bg-card-warm)]"
                }`}
              >
                <div className="h-14 w-14 rounded-full border-2 border-dashed border-[var(--ink-muted)]/60" />
                <div
                  className={`absolute h-10 w-10 rounded-full border-2 shadow-md transition-transform ${
                    isLevel ? "border-emerald-700 bg-emerald-400/90" : "border-amber-700 bg-amber-300/90"
                  }`}
                  style={{
                    transform: `translate(${Math.max(-65, Math.min(65, tiltX * 2.2))}px, ${Math.max(
                      -65,
                      Math.min(65, tiltY * 2.2)
                    )}px)`,
                  }}
                />
              </div>
            </div>

            <div className="text-sm font-extrabold">
              {isLevel ? (
                <span className="text-[var(--jade-green)]">✓ ĐÃ CÂN BẰNG CHUẨN (0°)</span>
              ) : (
                <span className="text-[var(--vermilion)]">
                  Nghiêng X: {tiltX}° • Nghiêng Y: {tiltY}°
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSensorActive((v) => !v)}
              className="vn-btn-primary px-4 py-2 text-xs"
            >
              {sensorActive ? "Đang đọc cảm biến nghiêng..." : "Bật Cảm Biến Thiết Bị"}
            </button>

            <div className="mx-auto grid max-w-sm grid-cols-2 gap-3 pt-2 text-xs">
              <div>
                <label className="font-semibold">Mô phỏng ngang (X): {tiltX}°</label>
                <input
                  type="range"
                  min={-30}
                  max={30}
                  step={0.5}
                  value={tiltX}
                  onChange={(e) => setTiltX(Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--vermilion)]"
                />
              </div>
              <div>
                <label className="font-semibold">Mô phỏng dọc (Y): {tiltY}°</label>
                <input
                  type="range"
                  min={-30}
                  max={30}
                  step={0.5}
                  value={tiltY}
                  onChange={(e) => setTiltY(Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--vermilion)]"
                />
              </div>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
