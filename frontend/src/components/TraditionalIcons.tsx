"use client";

import React from "react";

/** Exact Đông Sơn Bronze Drum Header Logo (36x36, 10-point crimson sun star on gold radial gradient) */
export function DongSonDrumLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
      <defs>
        <radialGradient id="goldDrumGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#7F1D1D" stroke="url(#goldDrumGrad)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="25.5" stroke="#FDE68A" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="32" y1="4" x2="32" y2="9" stroke="#FDE68A" strokeWidth="1.5" />
      <line x1="32" y1="55" x2="32" y2="60" stroke="#FDE68A" strokeWidth="1.5" />
      <line x1="4" y1="32" x2="9" y2="32" stroke="#FDE68A" strokeWidth="1.5" />
      <line x1="55" y1="32" x2="60" y2="32" stroke="#FDE68A" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="19" fill="url(#goldDrumGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
      {/* 10-point Sun Star */}
      <polygon
        fill="#8B1E1E"
        points="32,15 34.8,24.2 42,18.2 38.2,26.8 48.2,26.7 39.8,32 48.2,37.3 38.2,37.2 42,45.8 34.8,39.8 32,49 29.2,39.8 22,45.8 25.8,37.2 15.8,37.3 24.2,32 15.8,26.7 25.8,26.8 22,18.2 29.2,24.2"
      />
      <circle cx="32" cy="32" r="5.5" fill="#FEF3C7" stroke="#7F1D1D" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="2" fill="#8B1E1E" />
    </svg>
  );
}

/** 5 Bottom Navigation Traditional SVG Icons (26x26, viewBox="0 0 32 32") */
export function BottomNavIcon({
  id,
  active,
}: {
  id: "to-lich" | "xem-ngay" | "tu-vi" | "van-khan" | "gia-tien";
  active: boolean;
}) {
  const strokeMain = active ? "#FEF3C7" : "#7F1D1D";
  const fillBg = active ? "#7F1D1D" : "#FFFBEB";

  if (id === "to-lich") {
    return (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="5" width="24" height="22" rx="4" fill={fillBg} stroke={strokeMain} strokeWidth="2" />
        <line x1="4" y1="11.5" x2="28" y2="11.5" stroke={strokeMain} strokeWidth="1.6" />
        <circle cx="11" cy="8.2" r="1.5" fill="#F59E0B" />
        <circle cx="21" cy="8.2" r="1.5" fill="#F59E0B" />
        <text
          x="16"
          y="22.5"
          textAnchor="middle"
          fill={strokeMain}
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          吉
        </text>
      </svg>
    );
  }
  if (id === "xem-ngay") {
    return (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <rect x="5" y="5" width="22" height="22" rx="4" fill={fillBg} stroke={strokeMain} strokeWidth="2" />
        <line x1="10" y1="5" x2="10" y2="27" stroke={strokeMain} strokeWidth="1.8" />
        <polygon
          points="19,10.5 20.7,14.2 24.8,14.6 21.7,17.3 22.6,21.3 19,19.2 15.4,21.3 16.3,17.3 13.2,14.6 17.3,14.2"
          fill="#D97706"
          stroke={active ? "#FEF3C7" : "#7F1D1D"}
          strokeWidth="0.9"
        />
      </svg>
    );
  }
  if (id === "tu-vi") {
    return (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <polygon
          points="16,3 25,7 29,16 25,25 16,29 7,25 3,16 7,7"
          fill={fillBg}
          stroke={strokeMain}
          strokeWidth="1.9"
        />
        <circle cx="16" cy="16" r="7.5" stroke="#F59E0B" strokeWidth="1.5" fill="#FFFBEB" />
        <path d="M16 8.5 A7.5 7.5 0 0 1 16 23.5 A3.75 3.75 0 0 1 16 16 A3.75 3.75 0 0 0 16 8.5 Z" fill="#B91C1C" />
        <circle cx="16" cy="12.2" r="1.4" fill="#FEF3C7" />
        <circle cx="16" cy="19.8" r="1.4" fill="#7F1D1D" />
      </svg>
    );
  }
  if (id === "van-khan") {
    return (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="5" width="20" height="22" rx="2.5" fill={fillBg} stroke={strokeMain} strokeWidth="2" />
        <line x1="10" y1="11" x2="22" y2="11" stroke={strokeMain} strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="16" x2="22" y2="16" stroke={strokeMain} strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="21" x2="18" y2="21" stroke={active ? "#FDE68A" : "#B91C1C"} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  // gia-tien (Incense Censer with 3 burning sticks)
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
      <line x1="12" y1="5" x2="13.5" y2="14" stroke={active ? "#FDE68A" : "#B91C1C"} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="4" x2="16" y2="14" stroke="#EF4444" strokeWidth="1.9" strokeLinecap="round" />
      <line x1="20" y1="5" x2="18.5" y2="14" stroke={active ? "#FDE68A" : "#B91C1C"} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8" y="14" width="16" height="3.2" rx="1.5" fill="#F59E0B" stroke={strokeMain} strokeWidth="1.3" />
      <path d="M9.5 17.2 L22.5 17.2 L20.5 24.5 L11.5 24.5 Z" fill={fillBg} stroke={strokeMain} strokeWidth="1.7" />
      <line x1="12" y1="24.5" x2="10.5" y2="28" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="24.5" x2="16" y2="28" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="24.5" x2="21.5" y2="28" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export type DrawerIconKey =
  | "xong-dat"
  | "xin-xam"
  | "dem-nguoc"
  | "gia-pha"
  | "hieu-hy"
  | "hop-tuoi"
  | "sam-le"
  | "dat-ten"
  | "xung-ho"
  | "thuoc-thuy"
  | "lo-ban"
  | "mo-tinh-tam"
  | "thoi-tiet";

/** Exact 64x64 Traditional Lacquer Frame + Corner L-Brackets + Colorful Folk Illustration */
export function DrawerFolkIcon({ kind, size = 32 }: { kind: DrawerIconKey; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="shrink-0">
      {/* Shared Ornate Outer & Inner Frame */}
      <rect x="2.5" y="2.5" width="59" height="59" rx="14" fill="#8B1E1E" stroke="#D97706" strokeWidth="2.4" />
      <rect x="6" y="6" width="52" height="52" rx="10.5" fill="#FAF3E3" stroke="#C28E3A" strokeWidth="1.2" />
      {/* 4 Corner Traditional L-Brackets */}
      <path d="M9.5 14 V9.5 H14" stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M50 9.5 H54.5 V14" stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M9.5 50 V54.5 H14" stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M50 54.5 H54.5 V50" stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round" />

      {kind === "xong-dat" && (
        <g>
          <path d="M14 29 L32 16 L50 29 Z" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="32" cy="23.5" r="2.6" fill="#FEF08A" />
          <rect x="19" y="29" width="26" height="20" rx="2" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.4" />
          <line x1="32" y1="29" x2="32" y2="49" stroke="#FEF08A" strokeWidth="1.4" />
          <circle cx="28.5" cy="39" r="1.6" fill="#FDE047" />
          <circle cx="35.5" cy="39" r="1.6" fill="#FDE047" />
          <circle cx="48" cy="18" r="4.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.2" />
        </g>
      )}

      {kind === "xin-xam" && (
        <g>
          <line x1="25" y1="26" x2="21" y2="14" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="32" y1="25" x2="32" y2="12" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="39" y1="26" x2="43" y2="14" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M21 25 H43 L40 50 H24 Z" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.5" />
          <rect x="20" y="23.5" width="24" height="4" rx="2" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.2" />
          <polygon points="32,31 38,37.5 32,44 26,37.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        </g>
      )}

      {kind === "dem-nguoc" && (
        <g>
          <path d="M22 16 Q32 10 42 16" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32" cy="34" r="15" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="32" cy="34" r="11.5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.4" />
          <line x1="32" y1="34" x2="32" y2="26" stroke="#8B1E1E" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="34" x2="39" y2="37" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="2" fill="#7F1D1D" />
        </g>
      )}

      {kind === "gia-pha" && (
        <g>
          <rect x="16" y="15" width="32" height="34" rx="2" fill="#FFFBEB" stroke="#8B1E1E" strokeWidth="1.5" />
          <rect x="13" y="13" width="38" height="3.5" rx="1.7" fill="#D97706" />
          <rect x="13" y="47.5" width="38" height="3.5" rx="1.7" fill="#D97706" />
          <circle cx="32" cy="23" r="4" fill="#991B1B" />
          <line x1="32" y1="27" x2="32" y2="33" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="22" y1="33" x2="42" y2="33" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="22" y1="33" x2="22" y2="38" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="32" y1="33" x2="32" y2="38" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="42" y1="33" x2="42" y2="38" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="22" cy="41" r="3.2" fill="#F59E0B" />
          <circle cx="32" cy="41" r="3.2" fill="#10B981" />
          <circle cx="42" cy="41" r="3.2" fill="#F59E0B" />
        </g>
      )}

      {kind === "hieu-hy" && (
        <g>
          <rect x="15" y="17" width="16" height="30" rx="2.5" fill="#FEF3C7" stroke="#8B1E1E" strokeWidth="1.5" />
          <rect x="24" y="15" width="24" height="34" rx="3.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
          <path d="M24 23 Q36 30 48 23" stroke="#FDE047" strokeWidth="1.8" />
          <circle cx="36" cy="34" r="5.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.2" />
          <rect x="34" y="32" width="4" height="4" fill="#991B1B" />
        </g>
      )}

      {kind === "hop-tuoi" && (
        <g>
          <circle cx="25" cy="34" r="10.5" stroke="#B91C1C" strokeWidth="3.5" fill="none" />
          <circle cx="39" cy="34" r="10.5" stroke="#15803D" strokeWidth="3.5" fill="none" />
          <circle cx="32" cy="34" r="3.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.2" />
          <path d="M27 19 L32 14 L37 19 L32 22 Z" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.2" />
        </g>
      )}

      {kind === "sam-le" && (
        <g>
          <circle cx="26" cy="29" r="5.5" fill="#15803D" />
          <circle cx="38" cy="29" r="5.5" fill="#DC2626" />
          <circle cx="32" cy="24" r="6" fill="#F59E0B" />
          <rect x="15" y="34" width="34" height="4.5" rx="2.2" fill="#991B1B" />
          <path d="M25 38.5 H39 L42 47 H22 Z" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.3" />
        </g>
      )}

      {kind === "dat-ten" && (
        <g>
          <path d="M22 24 C22 16 42 16 42 24 Z" fill="#15803D" stroke="#0F5132" strokeWidth="1.4" />
          <circle cx="32" cy="16" r="2.6" fill="#FDE047" />
          <rect x="18" y="25" width="28" height="19" rx="3.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.4" />
          <rect x="23" y="29" width="18" height="11" rx="2" fill="#FEF08A" />
          <rect x="16" y="45" width="32" height="4" rx="2" fill="#F59E0B" />
        </g>
      )}

      {kind === "xung-ho" && (
        <g>
          <circle cx="32" cy="20" r="5" fill="#B91C1C" />
          <circle cx="20" cy="34" r="4.2" fill="#F59E0B" />
          <circle cx="44" cy="34" r="4.2" fill="#D97706" />
          <circle cx="26" cy="44" r="3.6" fill="#15803D" />
          <circle cx="38" cy="44" r="3.6" fill="#B91C1C" />
          <path d="M32 25 L20 30 M32 25 L44 30 M20 38 L26 41 M44 38 L38 41" stroke="#7F1D1D" strokeWidth="1.6" />
          <rect x="15" y="48.5" width="34" height="3" rx="1.5" fill="#991B1B" />
        </g>
      )}

      {kind === "thuoc-thuy" && (
        <g>
          <rect x="12" y="24" width="40" height="16" rx="5" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.5" />
          <rect x="19" y="27.5" width="26" height="9" rx="4" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="3.6" fill="#F59E0B" stroke="#14532D" strokeWidth="1" />
          <line x1="26" y1="27.5" x2="26" y2="36.5" stroke="#14532D" strokeWidth="1.2" />
          <line x1="38" y1="27.5" x2="38" y2="36.5" stroke="#14532D" strokeWidth="1.2" />
        </g>
      )}

      {kind === "lo-ban" && (
        <g transform="rotate(-32 32 32)">
          <rect x="11" y="25" width="42" height="14" rx="2.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.5" />
          <rect x="18" y="25.5" width="10" height="13" fill="#B91C1C" />
          <rect x="36" y="25.5" width="10" height="13" fill="#B91C1C" />
          <line x1="15" y1="25" x2="15" y2="30" stroke="#FEF3C7" strokeWidth="1.3" />
          <line x1="23" y1="25" x2="23" y2="30" stroke="#FEF3C7" strokeWidth="1.3" />
          <line x1="32" y1="25" x2="32" y2="31" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="41" y1="25" x2="41" y2="30" stroke="#FEF3C7" strokeWidth="1.3" />
          <line x1="48" y1="25" x2="48" y2="30" stroke="#FEF3C7" strokeWidth="1.3" />
        </g>
      )}

      {kind === "mo-tinh-tam" && (
        <g>
          <circle cx="32" cy="32" r="20" stroke="#B45309" strokeWidth="2.8" strokeDasharray="1.8 4.8" strokeLinecap="round" />
          <ellipse cx="32" cy="33" rx="12" ry="9.5" fill="#B45309" stroke="#451A03" strokeWidth="1.5" />
          <path d="M23 34 Q32 38 41 34" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="27" cy="30" r="2" fill="#FEF3C7" />
        </g>
      )}

      {kind === "thoi-tiet" && (
        <g>
          <circle cx="38" cy="24" r="7.5" fill="#F59E0B" />
          <path d="M18 37 A7 7 0 0 1 25 27 A8 8 0 0 1 40 29 A6 6 0 0 1 43 40 H19 A5 5 0 0 1 18 37 Z" fill="#FFFBEB" stroke="#991B1B" strokeWidth="1.6" />
          <line x1="24" y1="43" x2="22" y2="48" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="31" y1="43" x2="29" y2="48" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="38" y1="43" x2="36" y2="48" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/**
 * 16 Traditional Crimson-Gold Folk SVG Badges for "Chọn Việc Đại Sự Cần Xem Ngày"
 * Styled to match the ornate double-bordered crimson-gold parchment medallions.
 */
export function EventFolkIcon({ id, size = 42 }: { id: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="shrink-0">
      {/* Ornate Antique Gold-Crimson Double Frame (Exact Match to Reference) */}
      <rect x="3" y="3" width="58" height="58" rx="13" fill="#FFF8E7" stroke="#9A3412" strokeWidth="2.4" />
      <rect x="6.5" y="6.5" width="51" height="51" rx="9.5" fill="#FFFDF6" stroke="#D97706" strokeWidth="1.3" />
      {/* 4 Subtle Corner Traditional Notches */}
      <path d="M10 14 V10 H14" stroke="#8B1E1E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M50 10 H54 V14" stroke="#8B1E1E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 50 V54 H14" stroke="#8B1E1E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M50 54 H54 V50" stroke="#8B1E1E" strokeWidth="1.4" strokeLinecap="round" />

      {/* 1. Làm Nhà & Động Thổ — Đình/Nhà cổ mái cong trên nền móng */}
      {id === "dong-tho" && (
        <g>
          <path d="M16 30 Q32 14 48 30 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13 30 Q32 23 51 30" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="18" r="2.6" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.1" />
          <rect x="20" y="30" width="24" height="16" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.4" />
          <rect x="27.5" y="35" width="9" height="11" rx="1" fill="#FDE68A" stroke="#7F1D1D" strokeWidth="1.2" />
          <rect x="15" y="46" width="34" height="4.5" rx="1.5" fill="#D97706" stroke="#7F1D1D" strokeWidth="1.3" />
        </g>
      )}

      {/* 2. Cất Nóc & Đổ Mái — Mái Thượng Lương & dải lụa đỏ */}
      {id === "cat-noc" && (
        <g>
          <path d="M12 34 L32 18 L52 34 L46 37 L32 26 L18 37 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="32" cy="27" r="4" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M27 36 H37 L35.5 47 L32 43.5 L28.5 47 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="22" y1="35" x2="42" y2="35" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* 3. Nhập Trạch (Về Nhà Mới) — Mái nhà ấm áp & đèn lồng khai bếp */}
      {id === "nhap-trach" && (
        <g>
          <path d="M14 31 L32 17 L50 31" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="19" y="30" width="26" height="18" rx="1.5" fill="#FFFBEB" stroke="#8B1E1E" strokeWidth="1.8" />
          <rect x="27" y="37" width="10" height="11" rx="1" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.3" />
          <circle cx="32" cy="31" r="2.8" fill="#EF4444" stroke="#FDE047" strokeWidth="1.1" />
          <line x1="15" y1="48" x2="49" y2="48" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {/* 4. Sửa Nhà & Cải Tạo — Thước thợ vàng & Búa gỗ son */}
      {id === "sua-nha" && (
        <g>
          <path d="M18 46 V20 H44 V26 H24 V46 Z" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="28" y1="20" x2="28" y2="23.5" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="35" y1="20" x2="35" y2="23.5" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="18" y1="32" x2="21.5" y2="32" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="18" y1="39" x2="21.5" y2="39" stroke="#7F1D1D" strokeWidth="1.2" />
          <g transform="rotate(-35 37 37)">
            <rect x="34.5" y="29" width="5" height="20" rx="2" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.2" />
            <rect x="29" y="25" width="16" height="7" rx="2" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.4" />
          </g>
        </g>
      )}

      {/* 5. Lập & Chuyển Bàn Thờ — Bàn thờ gỗ son & 3 nén nhang vàng */}
      {id === "an-ban-tho" && (
        <g>
          <line x1="27" y1="15" x2="29" y2="24" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="13" x2="32" y2="24" stroke="#DC2626" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="37" y1="15" x2="35" y2="24" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M23 24 H41 L38.5 34 H25.5 Z" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.5" />
          <rect x="14" y="34" width="36" height="5.5" rx="1.5" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.4" />
          <line x1="19" y1="39.5" x2="19" y2="49" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="45" y1="39.5" x2="45" y2="49" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="19" y1="44" x2="45" y2="44" stroke="#D97706" strokeWidth="1.6" />
        </g>
      )}

      {/* 6. Dựng Vợ Gả Chồng — Ấn tròn Song Hỷ (囍) đỏ son viền vàng */}
      {id === "cuoi-hoi" && (
        <g>
          <circle cx="32" cy="32" r="17.5" fill="#B91C1C" stroke="#D97706" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="14.2" fill="none" stroke="#FDE68A" strokeWidth="1" strokeDasharray="2.5 2" />
          <text
            x="32"
            y="39.5"
            textAnchor="middle"
            fill="#FEF08A"
            fontSize="21"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            囍
          </text>
        </g>
      )}

      {/* 7. Dạm Ngõ & Ăn Hỏi — Tráp Ăn Hỏi sơn son thắt nơ vàng */}
      {id === "dam-ngo" && (
        <g>
          <circle cx="32" cy="18.5" r="3" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M16 28 Q32 18 48 28 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
          <rect x="15" y="28" width="34" height="4.5" rx="2" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M18 32.5 H46 L43 46.5 H21 Z" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="32" cy="39.5" r="4" fill="#FDE047" stroke="#7F1D1D" strokeWidth="1.1" />
        </g>
      )}

      {/* 8. Đầy Tháng & Thôi Nôi Bé — Đài Sen & Đào Tiên Trường Thọ */}
      {id === "sinh-con" && (
        <g>
          <path d="M32 15 C41 18 45 27 40 35 C37 40 32 42 32 42 C32 42 27 40 24 35 C19 27 23 18 32 15 Z" fill="#F59E0B" stroke="#8B1E1E" strokeWidth="1.6" />
          <path d="M32 15 C36 22 36 33 32 42" stroke="#DC2626" strokeWidth="1.3" fill="none" />
          <path d="M15 41 Q23 36 32 43 Q41 36 49 41 Q41 49 32 48 Q23 49 15 41 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.3" />
          <circle cx="32" cy="45" r="2.2" fill="#FDE047" />
        </g>
      )}

      {/* 9. Mua Xe, Mua Đất & Tài Sản — Ấn Ngọc / Hộp Ấn Vàng Son */}
      {id === "mua-xe" && (
        <g>
          <rect x="16" y="34" width="32" height="12" rx="3" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.6" />
          <rect x="20" y="38" width="24" height="4.5" rx="1.5" fill="#FEF3C7" />
          <path d="M25 34 V26 C25 22.5 28 20 32 20 C36 20 39 22.5 39 26 V34 Z" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="32" cy="26" r="2.5" fill="#FEF08A" />
          <line x1="14" y1="48" x2="50" y2="48" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {/* 10. Khai Trương & Mở Hàng — Đồng Tiền Cổ Vàng & Dải Lụa Đỏ */}
      {id === "khai-truong" && (
        <g>
          <path d="M23 40 L16 50 L23 48 L27 42 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
          <path d="M41 40 L48 50 L41 48 L37 42 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
          <circle cx="32" cy="30" r="14.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.8" />
          <circle cx="32" cy="30" r="10.8" fill="none" stroke="#FEF3C7" strokeWidth="1.2" />
          <rect x="27" y="25" width="10" height="10" rx="1" fill="#8B1E1E" stroke="#7F1D1D" strokeWidth="1.2" />
        </g>
      )}

      {/* 11. Ký Kết & Giao Dịch Lớn — Cuộn Khế Ước Vàng & Triện Đỏ */}
      {id === "ky-hop-dong" && (
        <g>
          <rect x="17" y="16" width="30" height="32" rx="3" fill="#FEF3C7" stroke="#8B1E1E" strokeWidth="1.6" />
          <rect x="14" y="14" width="36" height="4.5" rx="2" fill="#D97706" stroke="#7F1D1D" strokeWidth="1.2" />
          <rect x="14" y="45.5" width="36" height="4.5" rx="2" fill="#D97706" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="23" y1="25" x2="41" y2="25" stroke="#8B1E1E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="23" y1="31" x2="36" y2="31" stroke="#8B1E1E" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="33" y="34" width="9" height="9" rx="1.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.1" />
        </g>
      )}

      {/* 12. Xuất Hành & Nhậm Chức — La Bàn Bát Quái Vàng Son */}
      {id === "xuat-hanh" && (
        <g>
          <polygon
            points="32,14 45,19 50,32 45,45 32,50 19,45 14,32 19,19"
            fill="#F59E0B"
            stroke="#7F1D1D"
            strokeWidth="1.8"
          />
          <circle cx="32" cy="32" r="10.5" fill="#FFFBEB" stroke="#8B1E1E" strokeWidth="1.4" />
          <polygon points="32,22 35.5,32 32,34.5 28.5,32" fill="#B91C1C" />
          <polygon points="32,42 35.5,32 32,29.5 28.5,32" fill="#78350F" />
          <circle cx="32" cy="32" r="2.2" fill="#FDE047" stroke="#7F1D1D" strokeWidth="1" />
        </g>
      )}

      {/* 13. Nhập Học, Thi Cử & Khai Bút — Bút Lông & Bảng Vàng */}
      {id === "thi-cu" && (
        <g>
          <rect x="16" y="18" width="24" height="30" rx="2.5" fill="#FDE68A" stroke="#8B1E1E" strokeWidth="1.6" />
          <line x1="21" y1="26" x2="35" y2="26" stroke="#991B1B" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="21" y1="32" x2="32" y2="32" stroke="#991B1B" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="21" y1="38" x2="29" y2="38" stroke="#991B1B" strokeWidth="1.7" strokeLinecap="round" />
          <g transform="rotate(30 43 32)">
            <rect x="41" y="15" width="4.5" height="24" rx="2" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
            <path d="M41 39 L45.5 39 L43.25 47 Z" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.1" />
          </g>
        </g>
      )}

      {/* 14. Cúng Tế, Giỗ Chạp & Tạ Đất — Đỉnh Đồng / Lư Hương 3 Chân */}
      {id === "cung-te" && (
        <g>
          <line x1="27" y1="16" x2="28.5" y2="26" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="14" x2="32" y2="26" stroke="#DC2626" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="37" y1="16" x2="35.5" y2="26" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="18" y="26" width="28" height="4.5" rx="2" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.4" />
          <path d="M20 30.5 H44 L41 42 H23 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="24" y1="42" x2="21.5" y2="49" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="32" y1="42" x2="32" y2="49" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="40" y1="42" x2="42.5" y2="49" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* 15. Khám Chữa Bệnh & Dưỡng Sinh — Hồ Lô Trường Thọ Vàng Son */}
      {id === "chua-benh" && (
        <g>
          <rect x="29.5" y="13.5" width="5" height="4" rx="1.5" fill="#8B1E1E" />
          <circle cx="32" cy="23.5" r="6.8" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="32" cy="39" r="10.5" fill="#F59E0B" stroke="#7F1D1D" strokeWidth="1.6" />
          <rect x="25.5" y="28.5" width="13" height="3.5" rx="1.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.1" />
          <path d="M32 34.5 V43.5 M27.5 39 H36.5" stroke="#991B1B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* 16. An Táng & Sang Cát / Bốc Mộ — Bia Cổ & Đài Sen Tĩnh Lặng */}
      {id === "tang-le" && (
        <g>
          <path d="M22 44 V24 A10 10 0 0 1 42 24 V44 Z" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.6" />
          <path d="M25.5 41 V25.5 A6.5 6.5 0 0 1 38.5 25.5 V41 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.1" />
          <line x1="32" y1="24" x2="32" y2="37" stroke="#8B1E1E" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="16" y="44" width="32" height="5" rx="2" fill="#D97706" stroke="#7F1D1D" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}
