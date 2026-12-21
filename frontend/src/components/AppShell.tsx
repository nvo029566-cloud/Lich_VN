"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Settings, LogIn, LogOut, Check, Share2, Moon, Sun, Bell, ScrollText, Smartphone } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { apiFetch, type HostProfile } from "@/lib/api";
import { DongSonDrumLogo, BottomNavIcon, DrawerFolkIcon, type DrawerIconKey } from "@/components/TraditionalIcons";
import { AppSplashIntro } from "@/components/AppSplashIntro";

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const NAP_AM_ELEMENTS = [
  "Kim", "Hỏa", "Mộc", "Thổ", "Kim", "Hỏa", "Thủy", "Thổ", "Kim", "Mộc",
  "Thủy", "Thổ", "Hỏa", "Mộc", "Thủy", "Kim", "Hỏa", "Mộc", "Thổ", "Kim",
  "Hỏa", "Thủy", "Thổ", "Kim", "Mộc", "Thủy", "Thổ", "Hỏa", "Mộc", "Thủy",
];

function yearToCanChi(y: number) {
  return `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;
}

function yearToElement(y: number) {
  const idx = ((((y - 4) % 60) + 60) % 60) >> 1;
  return NAP_AM_ELEMENTS[idx] || "Thổ";
}

const REGION_LABEL: Record<string, string> = {
  BAC: "Miền Bắc",
  TRUNG: "Miền Trung",
  NAM: "Miền Nam",
};

const NAV_ITEMS: Array<{
  href: string;
  label: string;
  iconId: "to-lich" | "xem-ngay" | "van-khan";
}> = [
  { href: "/", label: "Tờ Lịch", iconId: "to-lich" },
  { href: "/xem-ngay", label: "Xem Ngày", iconId: "xem-ngay" },
  { href: "/van-khan", label: "Văn Khấn", iconId: "van-khan" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    profile,
    user,
    authenticated,
    drawerOpen,
    setDrawerOpen,
    settingsOpen,
    setSettingsOpen,
    authModalOpen,
    setAuthModalOpen,
    updateProfile,
    login,
    register,
    logout,
  } = useApp();

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [formProfile, setFormProfile] = useState(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [backupNotice, setBackupNotice] = useState("");
  const [shareCopied, setShareCopied] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);
  const [isStandaloneApp, setIsStandaloneApp] = useState(false);
  const [iosGuideOpen, setIosGuideOpen] = useState(false);
  const [weatherBadge, setWeatherBadge] = useState<{ temp: number; city: string } | null>(null);

  // Register PWA Service Worker + Restore Dark Mode, Notifications & Mobile Install Prompt
  useEffect(() => {
    if (typeof window === "undefined") return;
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.location.protocol === "capacitor:";
    setIsStandaloneApp(standalone);

    if ("serviceWorker" in navigator && window.location.protocol !== "capacitor:") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    try {
      const savedDark = localStorage.getItem("lv_dark_mode") === "true";
      setDarkMode(savedDark);
      document.documentElement.setAttribute("data-dark-mode", savedDark ? "true" : "false");

      const savedNotify = localStorage.getItem("lv_notify_enabled") === "true";
      if (savedNotify && "Notification" in window && Notification.permission === "granted") {
        setNotifyEnabled(true);
      }
    } catch {
      // ignore
    }

    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-dark-mode", next ? "true" : "false");
      try {
        localStorage.setItem("lv_dark_mode", next ? "true" : "false");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleNotifications = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      alert("Trình duyệt hiện tại không hỗ trợ Web Notification.");
      return;
    }
    if (notifyEnabled) {
      setNotifyEnabled(false);
      try {
        localStorage.setItem("lv_notify_enabled", "false");
      } catch {
        // ignore
      }
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      setNotifyEnabled(true);
      try {
        localStorage.setItem("lv_notify_enabled", "true");
      } catch {
        // ignore
      }
      new Notification("Lịch Việt & Gia Lễ", {
        body: "Đã bật nhắc lịch Mùng 1, Rằm, Lễ Tết và Ghi chú quan trọng!",
        icon: "/icon-192.png",
      });
    } else {
      alert("Bạn chưa cấp quyền thông báo cho trình duyệt.");
    }
  };

  useEffect(() => {
    let qs = `region=${profile.region}`;
    try {
      const raw = localStorage.getItem("lv_weather_pref");
      if (raw) {
        const saved = JSON.parse(raw) as { cityId?: string; lat?: number; lon?: number };
        if (saved.lat && saved.lon) qs = `lat=${saved.lat}&lon=${saved.lon}`;
        else if (saved.cityId) qs = `city=${saved.cityId}`;
      }
    } catch {
      // ignore
    }
    apiFetch<{ temp: number; city: string }>(`/utilities/weather?${qs}`)
      .then((w) => setWeatherBadge({ temp: w.temp, city: w.city }))
      .catch(() => {});

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ temp: number; city: string }>).detail;
      if (detail?.city) setWeatherBadge(detail);
    };
    window.addEventListener("lv-weather-updated", onUpdated);
    return () => window.removeEventListener("lv-weather-updated", onUpdated);
  }, [profile.region]);

  const openSettings = () => {
    setFormProfile(profile);
    setDrawerOpen(false);
    setSettingsOpen(true);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      ownerName: formProfile.ownerName,
      spouseName: formProfile.spouseName,
      birthYear: Number(formProfile.birthYear),
      gender: formProfile.gender,
      region: formProfile.region,
      address: formProfile.address,
      uiSkin: formProfile.uiSkin,
      fontScale: Number(formProfile.fontScale),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      if (authMode === "login") {
        await login(email, password);
      } else {
        await register(email, password, fullName);
      }
      setEmail("");
      setPassword("");
      setFullName("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Lỗi xác thực");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 1800);
      } catch {
        // ignore clipboard denial
      }
    }
  };

  return (
    <div className="app-shell">
      {/* Royal Crimson-Gold App Launch Splash Intro (once per session) */}
      <AppSplashIntro />

      {/* Subtle Ambient Falling Blossoms (Traditional Skin) */}
      {petalsEnabled && profile.uiSkin === "traditional" && (
        <div className="no-print pointer-events-none" aria-hidden="true">
          {[
            { left: "18%", delay: "0s", dur: "11s", size: 8 },
            { left: "48%", delay: "4s", dur: "13s", size: 7 },
            { left: "78%", delay: "2s", dur: "10s", size: 9 },
          ].map((p, idx) => (
            <span
              key={idx}
              className="petal-dot rounded-full bg-amber-300/60 shadow-[0_0_6px_#fde68a]"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 0.7}px`,
                animationDelay: p.delay,
                animationDuration: p.dur,
              }}
            />
          ))}
        </div>
      )}

      {/* Top Banner (Exact Match to lichvietvn.com: Vermilion header, Gold-Cream Weather Pill & Hamburger Button) */}
      <header
        className="no-print sticky top-0 z-30 flex items-center justify-between px-3.5 py-2.5 text-[#FEF3C7] shadow-md"
        style={{
          background: "linear-gradient(180deg, var(--vermilion) 0%, var(--vermilion-dark) 100%)",
          borderBottom: "2px solid #F59E0B",
        }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <DongSonDrumLogo size={36} />
          <h1 className="font-serif-vn text-[19px] font-bold leading-none tracking-wide text-[#FEF3C7] drop-shadow-xs">
            Lịch Việt &amp; Gia Lễ
          </h1>
        </Link>

        <div className="flex items-center gap-1.5">
          <Link
            href="/thoi-tiet"
            className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold text-[#7F1D1D] shadow-[0_2px_6px_rgba(0,0,0,0.28)] transition hover:brightness-105"
            style={{
              background: "linear-gradient(180deg, #FFFBEB 0%, #FDE68A 100%)",
              border: "1.5px solid #F59E0B",
            }}
          >
            <span aria-hidden="true">⛅</span>
            <span>
              {weatherBadge ? `${weatherBadge.temp}°C • ${weatherBadge.city}` : "23°C • Hà Nội"}
            </span>
          </Link>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối sơn mài"}
            title={darkMode ? "Chế độ sáng cổ truyền" : "Chế độ tối sơn mài"}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] text-[#7F1D1D] shadow-[0_2px_6px_rgba(0,0,0,0.28)] transition hover:brightness-105"
            style={{
              background: "linear-gradient(180deg, #FFFBEB 0%, #FDE68A 100%)",
              border: "1.5px solid #F59E0B",
            }}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Mở menu tiện ích mở rộng và cài đặt"
            className="flex h-[34px] w-[36px] items-center justify-center rounded-[10px] text-[#7F1D1D] shadow-[0_2px_6px_rgba(0,0,0,0.28)] transition hover:brightness-105"
            style={{
              background: "linear-gradient(180deg, #FFFBEB 0%, #FDE68A 100%)",
              border: "1.5px solid #F59E0B",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <line x1="4" y1="6.5" x2="20" y2="6.5" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17.5" x2="20" y2="17.5" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main key={pathname} className="lv-page-enter px-3 py-3 sm:px-4">{children}</main>

      {/* Fixed Bottom Navigation (3 Main Tabs: Tờ Lịch, Xem Ngày, Văn Khấn) */}
      <nav
        aria-label="Điều hướng chính"
        className="no-print bottom-nav-shell fixed bottom-0 left-1/2 z-30 grid w-full -translate-x-1/2 grid-cols-3 gap-1.5 px-2 py-1.5 shadow-[0_-6px_20px_rgba(35,18,11,0.18)]"
        style={{
          background: "linear-gradient(180deg, #FFFDF7 0%, #EFE0C2 100%)",
          borderTop: "3px double #8B1E1E",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                if (typeof navigator !== "undefined" && "vibrate" in navigator) {
                  try {
                    navigator.vibrate(10);
                  } catch {
                    // ignore
                  }
                }
              }}
              className={`flex flex-col items-center justify-center gap-[3px] rounded-[10px] border-[1.5px] px-1 py-1.5 text-[11px] font-extrabold transition-all ${
                active
                  ? "border-[#F59E0B] text-[#FEF3C7] shadow-[0_3px_10px_rgba(139,30,30,0.35)]"
                  : "border-transparent text-[#5C4028] hover:bg-[#F3E3C3]/70"
              }`}
              style={
                active
                  ? { background: "linear-gradient(180deg, #991B1B 0%, #6D1212 100%)" }
                  : undefined
              }
            >
              <BottomNavIcon id={item.iconId} active={active} />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Slide-out Utilities Drawer (Exact 64x64 Folk Badges + 4-Group Layout) */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[2px]"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[390px] flex-col overflow-hidden shadow-2xl"
            style={{ background: "var(--bg-xuan-paper)", borderLeft: "2.5px solid var(--gold-border)" }}
          >
            {/* Drawer Header */}
            <div
              className="shrink-0 p-4 text-[#FEF3C7]"
              style={{
                background: "linear-gradient(180deg, var(--vermilion-dark) 0%, var(--vermilion) 100%)",
                borderBottom: "2px solid #F59E0B",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-serif-vn text-[15px] font-bold text-[#FEF3C7]">
                    Gia chủ {profile.birthYear} ({yearToCanChi(profile.birthYear)})
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#FDE68A]/90">
                    Mệnh {yearToElement(profile.birthYear)} • Vùng {REGION_LABEL[profile.region] || "Miền Trung"}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={openSettings}
                    className="flex items-center gap-1 rounded-full bg-gradient-to-b from-[#FDE68A] to-[#F59E0B] px-3 py-1 text-xs font-extrabold text-[#451A03] shadow"
                  >
                    <Settings className="h-3.5 w-3.5" /> Cài Đặt
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FDE68A]/45 bg-black/25 hover:bg-black/40"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Skin Selector */}
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="w-12 shrink-0 font-semibold text-[#FDE68A]/90">Mẫu:</span>
                <div className="grid flex-1 grid-cols-3 gap-1 rounded-full border border-[#FDE68A]/30 bg-black/25 p-0.5">
                  {[
                    { id: "traditional", label: "Cổ truyền" },
                    { id: "youth-jade", label: "Men ngọc" },
                    { id: "royal-hue", label: "Pháp lam" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => updateProfile({ uiSkin: s.id as HostProfile["uiSkin"] })}
                      className={`rounded-full py-1 text-[11px] font-bold transition ${
                        profile.uiSkin === s.id
                          ? "bg-[#FEF3C7] text-[#520D0D] shadow"
                          : "text-[#FEF3C7]/90 hover:bg-white/10"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Scale Selector */}
              <div className="mt-2 flex items-center gap-2 text-xs">
                <span className="w-12 shrink-0 font-semibold text-[#FDE68A]/90">Cỡ chữ:</span>
                <div className="grid flex-1 grid-cols-3 gap-1 rounded-full border border-[#FDE68A]/30 bg-black/25 p-0.5">
                  {[
                    { val: 1.0, label: "Thường" },
                    { val: 1.1, label: "A+ To" },
                    { val: 1.22, label: "A++ Rất To" },
                  ].map((f) => (
                    <button
                      key={f.val}
                      type="button"
                      onClick={() => updateProfile({ fontScale: f.val })}
                      className={`rounded-full py-1 text-[11px] font-bold transition ${
                        Math.abs(profile.fontScale - f.val) < 0.02
                          ? "bg-[#FEF3C7] text-[#520D0D] shadow"
                          : "text-[#FEF3C7]/90 hover:bg-white/10"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrollable 4-Group Utilities Body with Exact 64x64 Folk Badges */}
            <div className="flex-1 space-y-4 overflow-y-auto p-3.5 text-xs">
              {/* Group I */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-extrabold tracking-wide text-[var(--vermilion-dark)]">
                    ❖ I. KHAI XUÂN &amp; ĐÓN TẾT 2027
                  </span>
                  <span className="rounded-full bg-[var(--vermilion)] px-2 py-0.5 text-[10px] font-extrabold text-[#FEF3C7]">
                    MÙA TẾT
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/tien-ich?tab=xong-dat"
                    onClick={() => setDrawerOpen(false)}
                    className="vn-drawer-tile flex items-center gap-2 p-2 font-bold text-[var(--ink-primary)]"
                  >
                    <DrawerFolkIcon kind="xong-dat" size={32} />
                    <span className="leading-tight">Xông Đất &amp; Mở Hàng</span>
                  </Link>
                  <Link
                    href="/tien-ich?tab=xin-xam"
                    onClick={() => setDrawerOpen(false)}
                    className="vn-drawer-tile flex items-center gap-2 p-2 font-bold text-[var(--ink-primary)]"
                  >
                    <DrawerFolkIcon kind="xin-xam" size={32} />
                    <span className="leading-tight">Xin Xăm Đầu Xuân</span>
                  </Link>
                </div>
                <Link
                  href="/tien-ich-di-dong"
                  onClick={() => setDrawerOpen(false)}
                  className="vn-drawer-tile mt-2 flex items-center justify-between p-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <DrawerFolkIcon kind="dem-nguoc" size={34} />
                    <div>
                      <div className="font-bold text-[var(--ink-primary)]">Tiện Ích Lịch Điện Thoại</div>
                      <div className="text-[10.5px] text-[var(--ink-muted)]">
                        La bàn xuất hành, hình nền màn hình khóa &amp; đếm ngược Tết
                      </div>
                    </div>
                  </div>
                  <span className="text-[var(--ink-muted)]">›</span>
                </Link>
              </div>

              {/* Group II */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-extrabold tracking-wide text-[var(--vermilion-dark)]">
                    ❖ II. GIA PHẢ, HÔN NHÂN &amp; NGHI LỄ
                  </span>
                  <span className="rounded-full bg-[var(--vermilion-bright)] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    MỚI
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { href: "/tien-ich?tab=so-hieu-hy", label: "Sổ Hiếu Hỷ & Lì Xì", kind: "hieu-hy" },
                      { href: "/tien-ich?tab=hop-tuoi", label: "Hợp Tuổi & Sinh Con", kind: "hop-tuoi" },
                      { href: "/van-khan", label: "Sắm Lễ & Mâm Cỗ", kind: "sam-le" },
                      { href: "/tien-ich?tab=dat-ten", label: "Đặt Tên Đẹp Cho Bé", kind: "dat-ten" },
                      { href: "/tien-ich?tab=xung-ho", label: "Xưng Hô Họ Hàng", kind: "xung-ho" },
                    ] as Array<{ href: string; label: string; kind: DrawerIconKey }>
                  ).map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="vn-drawer-tile flex items-center gap-2 p-2 font-bold text-[var(--ink-primary)]"
                    >
                      <DrawerFolkIcon kind={item.kind} size={32} />
                      <span className="leading-tight">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Group III */}
              <div>
                <div className="mb-2 font-extrabold tracking-wide text-[var(--vermilion-dark)]">
                  ❖ III. ĐO ĐẠC GIA TRẠCH &amp; TỊNH TÂM
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/mo-tinh-tam"
                    onClick={() => setDrawerOpen(false)}
                    className="vn-drawer-tile flex items-center gap-2 p-2 font-bold text-[var(--ink-primary)]"
                  >
                    <DrawerFolkIcon kind="thuoc-thuy" size={32} />
                    <span className="leading-tight">Thước Thủy Cân Bằng</span>
                  </Link>
                  <Link
                    href="/thuoc-lo-ban"
                    onClick={() => setDrawerOpen(false)}
                    className="vn-drawer-tile flex items-center gap-2 p-2 font-bold text-[var(--ink-primary)]"
                  >
                    <DrawerFolkIcon kind="lo-ban" size={32} />
                    <span className="leading-tight">Thước Lỗ Ban 3 Loại</span>
                  </Link>
                </div>
                <Link
                  href="/mo-tinh-tam"
                  onClick={() => setDrawerOpen(false)}
                  className="vn-drawer-tile mt-2 flex items-center justify-between p-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <DrawerFolkIcon kind="mo-tinh-tam" size={34} />
                    <div>
                      <div className="font-bold text-[var(--ink-primary)]">Mõ Tịnh Tâm 108 Hạt</div>
                      <div className="text-[10.5px] text-[var(--ink-muted)]">
                        Gõ mõ tụng kinh tự động đều nhịp, chuông kết tràng
                      </div>
                    </div>
                  </div>
                  <span className="text-[var(--ink-muted)]">›</span>
                </Link>
              </div>

              {/* Group IV */}
              <div>
                <div className="mb-2 font-extrabold tracking-wide text-[var(--vermilion-dark)]">
                  ❖ IV. TIỆN ÍCH KHÁC
                </div>
                <Link
                  href="/tien-ich?tab=thoi-tiet"
                  onClick={() => setDrawerOpen(false)}
                  className="vn-drawer-tile flex items-center justify-between p-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <DrawerFolkIcon kind="thoi-tiet" size={34} />
                    <div>
                      <div className="font-bold text-[var(--ink-primary)]">Dự Báo Thời Tiết &amp; Sức Khỏe</div>
                      <div className="text-[10.5px] text-[var(--ink-muted)]">Dữ liệu thời tiết thực tế &amp; dưỡng sinh</div>
                    </div>
                  </div>
                  <span className="text-[var(--ink-muted)]">›</span>
                </Link>

                <div className="vn-card-warm mt-2.5 space-y-2 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--vermilion-dark)]">🌙 Chế độ tối sơn mài</span>
                    <button
                      type="button"
                      onClick={toggleDarkMode}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        darkMode ? "bg-[var(--jade-bg)] text-[var(--jade-green)]" : "bg-stone-200 text-stone-600"
                      }`}
                    >
                      {darkMode ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--gold-border)]/30 pt-2">
                    <span className="flex items-center gap-1 font-bold text-[var(--vermilion-dark)]">
                      <Bell className="h-3.5 w-3.5" /> Nhắc Mùng 1, Rằm &amp; Ghi chú
                    </span>
                    <button
                      type="button"
                      onClick={() => void toggleNotifications()}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        notifyEnabled ? "bg-[var(--jade-bg)] text-[var(--jade-green)]" : "bg-stone-200 text-stone-600"
                      }`}
                    >
                      {notifyEnabled ? "ĐANG BẬT" : "BẬT NHẮC"}
                    </button>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--gold-border)]/30 pt-2">
                    <span className="font-bold text-[var(--vermilion-dark)]">Hiệu ứng hoa rơi nhẹ</span>
                    <button
                      type="button"
                      onClick={() => setPetalsEnabled((v) => !v)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        petalsEnabled ? "bg-[var(--jade-bg)] text-[var(--jade-green)]" : "bg-stone-200 text-stone-600"
                      }`}
                    >
                      {petalsEnabled ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                  {!isStandaloneApp && (
                    <div className="border-t border-[var(--gold-border)]/30 pt-2">
                      <button
                        type="button"
                        onClick={async () => {
                          if (installPrompt) {
                            await installPrompt.prompt();
                            setInstallPrompt(null);
                          } else {
                            setIosGuideOpen((v) => !v);
                          }
                        }}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#F59E0B] bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] py-2 text-xs font-extrabold text-[#7F1D1D] shadow-xs hover:brightness-105"
                      >
                        <Smartphone className="h-3.5 w-3.5" /> Cài App Lên Điện Thoại (iOS / Android)
                      </button>
                      {iosGuideOpen && (
                        <div className="mt-2 rounded-lg border border-[#C28E3A]/60 bg-white/95 p-2.5 text-[11px] leading-relaxed text-[#4A2511]">
                          <p className="font-bold text-[#7F1D1D]">Hướng dẫn cài thành App toàn màn hình:</p>
                          <p className="mt-1">• <strong>iPhone (Safari):</strong> Bấm nút <strong>Chia sẻ (⎋)</strong> ở thanh dưới → chọn <strong>«Thêm vào Màn hình chính»</strong>.</p>
                          <p className="mt-0.5">• <strong>Android (Chrome):</strong> Bấm nút <strong>⋮</strong> góc trên phải → chọn <strong>«Cài đặt ứng dụng»</strong> (hoặc cài file APK).</p>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="border-t border-[var(--gold-border)]/40 pt-2">
                    {authenticated && user ? (
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate text-[11px] text-[var(--ink-secondary)]">
                          <strong>{user.fullName}</strong> ({user.email})
                        </div>
                        <button
                          type="button"
                          onClick={logout}
                          className="flex shrink-0 items-center gap-1 rounded-lg border border-[var(--vermilion)] px-2 py-1 text-[11px] font-bold text-[var(--vermilion)]"
                        >
                          <LogOut className="h-3 w-3" /> Thoát
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          setAuthModalOpen(true);
                        }}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--gold-border)] bg-white py-2 text-xs font-bold text-[var(--vermilion-dark)] hover:bg-[var(--gold-light)]"
                      >
                        <LogIn className="h-3.5 w-3.5" /> Đăng nhập đồng bộ Cloud
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div
              className="grid shrink-0 grid-cols-2 gap-2 p-3"
              style={{ background: "var(--bg-card-cream)", borderTop: "1.5px solid var(--gold-border)" }}
            >
              <Link
                href="/van-khan"
                onClick={() => setDrawerOpen(false)}
                className="vn-btn-primary flex items-center justify-center gap-1.5 py-2.5 text-xs"
              >
                <ScrollText className="h-4 w-4 text-[#FDE047]" /> Văn Khấn &amp; In Sớ
              </Link>
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--gold-border)] bg-white py-2.5 text-xs font-bold text-[var(--vermilion-dark)] hover:bg-[var(--gold-light)]"
              >
                <Share2 className="h-4 w-4 text-[#8B1E1E]" /> {shareCopied ? "Đã chép link!" : "Chia Sẻ App"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]">
          <div className="vn-card max-h-[90vh] w-full max-w-md overflow-y-auto p-5">
            <div className="flex items-center justify-between border-b border-[var(--gold-border)] pb-3">
              <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                Hồ Sơ Gia Chủ &amp; Cài Đặt
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="rounded-lg p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-card-warm)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSettings} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-[var(--ink-secondary)]">Họ tên gia chủ (điền Sớ A4)</label>
                <input
                  type="text"
                  required
                  value={formProfile.ownerName}
                  onChange={(e) => setFormProfile({ ...formProfile, ownerName: e.target.value })}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block font-semibold text-[var(--ink-secondary)]">Năm sinh</label>
                  <input
                    type="number"
                    min={1920}
                    max={2026}
                    value={formProfile.birthYear}
                    onChange={(e) => setFormProfile({ ...formProfile, birthYear: Number(e.target.value) })}
                    className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[var(--ink-secondary)]">Giới tính</label>
                  <select
                    value={formProfile.gender}
                    onChange={(e) => setFormProfile({ ...formProfile, gender: e.target.value as "MALE" | "FEMALE" })}
                    className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                  >
                    <option value="MALE">Nam Mạng</option>
                    <option value="FEMALE">Nữ Mạng</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[var(--ink-secondary)]">Vùng miền phong tục</label>
                <select
                  value={formProfile.region}
                  onChange={(e) => setFormProfile({ ...formProfile, region: e.target.value as "BAC" | "TRUNG" | "NAM" })}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                >
                  <option value="BAC">Miền Bắc</option>
                  <option value="TRUNG">Miền Trung</option>
                  <option value="NAM">Miền Nam</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[var(--ink-secondary)]">Địa chỉ cư trú (điền Sớ A4)</label>
                <input
                  type="text"
                  value={formProfile.address}
                  onChange={(e) => setFormProfile({ ...formProfile, address: e.target.value })}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              <button type="submit" className="vn-btn-primary flex w-full items-center justify-center gap-1.5 py-2.5 text-sm">
                {savedNotice ? (
                  <>
                    <Check className="h-4 w-4" /> Đã lưu hồ sơ!
                  </>
                ) : (
                  "Lưu Hồ Sơ Gia Chủ"
                )}
              </button>
            </form>

            {/* 1-Tap Personal Data Backup & Restore (JSON) */}
            <div className="mt-4 border-t border-[var(--gold-border)] pt-3.5 text-xs">
              <div className="mb-1.5 font-bold text-[var(--vermilion-dark)]">
                💾 Sao Lưu &amp; Khôi Phục Dữ Liệu (JSON)
              </div>
              <p className="mb-2 text-[11px] text-[var(--ink-muted)]">
                Xuất toàn bộ Hồ sơ gia chủ, Ghi chú ngày giỗ/sự kiện và Sổ Hiếu Hỷ ra file JSON để lưu trữ hoặc chuyển máy.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const data = await apiFetch<Record<string, unknown>>("/notes/backup/export");
                      const payload = { ...data, profile };
                      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `LichViet-Backup-${new Date().toISOString().slice(0, 10)}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      setBackupNotice("Đã tải file sao lưu JSON thành công!");
                      setTimeout(() => setBackupNotice(""), 3000);
                    } catch {
                      setBackupNotice("Không thể xuất sao lưu lúc này.");
                    }
                  }}
                  className="rounded-xl border border-[var(--gold-border)] bg-[#FEF3C7] py-2 font-bold text-[#7F1D1D] hover:bg-[#FDE68A]"
                >
                  ⬇ Xuất File (.json)
                </button>
                <label className="flex cursor-pointer items-center justify-center rounded-xl border border-[var(--gold-border)] bg-white py-2 font-bold text-[#7F1D1D] hover:bg-[#FAF3E3]">
                  ⬆ Nhập File (.json)
                  <input
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const text = await file.text();
                        const parsed = JSON.parse(text);
                        if (parsed.profile) {
                          await updateProfile({
                            ownerName: parsed.profile.ownerName || profile.ownerName,
                            birthYear: Number(parsed.profile.birthYear) || profile.birthYear,
                            gender: parsed.profile.gender === "FEMALE" ? "FEMALE" : "MALE",
                            region: parsed.profile.region || profile.region,
                            address: parsed.profile.address || profile.address,
                          });
                        }
                        const res = await apiFetch<{ restoredNotes: number; restoredLedger: number }>(
                          "/notes/backup/import",
                          {
                            method: "POST",
                            body: JSON.stringify({
                              notes: parsed.notes || [],
                              ledger: parsed.ledger || [],
                            }),
                          }
                        );
                        setBackupNotice(
                          `Đã khôi phục ${res.restoredNotes} ghi chú & ${res.restoredLedger} mục Sổ Hiếu Hỷ!`
                        );
                        setTimeout(() => setBackupNotice(""), 4000);
                      } catch {
                        setBackupNotice("File JSON không hợp lệ.");
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              {backupNotice && (
                <div className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800">
                  ✓ {backupNotice}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {authModalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]">
          <div className="vn-card w-full max-w-sm p-5">
            <div className="flex items-center justify-between border-b border-[var(--gold-border)] pb-3">
              <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                {authMode === "login" ? "Đăng Nhập Tài Khoản" : "Tạo Tài Khoản Mới"}
              </h2>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="rounded-lg p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-card-warm)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3 text-xs">
              {authMode === "register" && (
                <div>
                  <label className="mb-1 block font-semibold">Họ và tên</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block font-semibold">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="giachu@example.com"
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Mật khẩu</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              {authError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700">{authError}</div>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="vn-btn-primary w-full py-2.5 text-sm disabled:opacity-60"
              >
                {authLoading ? "Đang xử lý..." : authMode === "login" ? "Đăng Nhập" : "Đăng Ký"}
              </button>
              <div className="text-center text-[var(--ink-muted)]">
                {authMode === "login" ? (
                  <>
                    Chưa có tài khoản?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("register")}
                      className="font-bold text-[var(--vermilion)] underline"
                    >
                      Đăng ký ngay
                    </button>
                  </>
                ) : (
                  <>
                    Đã có tài khoản?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("login")}
                      className="font-bold text-[var(--vermilion)] underline"
                    >
                      Đăng nhập
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
