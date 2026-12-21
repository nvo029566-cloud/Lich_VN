"use client";

import React, { useState } from "react";
import { Printer, Image as ImageIcon, ArrowLeft } from "lucide-react";
import type { RegionKey } from "@/lib/vankhanData";
import { REGION_SO_STYLES } from "@/lib/vankhanData";

export type SoPaperTheme = "son-son" | "cung-dinh" | "lien-hoa" | "tiet-kiem";

export const SO_PAPER_THEMES: Record<
  SoPaperTheme,
  {
    label: string;
    short: string;
    bg: string;
    outerBorder: string;
    innerBorder: string;
    accent: string;
    gold: string;
    text: string;
    muted: string;
    plaqueBg: string;
    boxBg: string;
    scrollWingBg: string;
    crownBg: string;
    sealColor: string;
    pillarEmblem: string;
    motif: "bac" | "trung" | "nam" | "mono";
  }
> = {
  "son-son": {
    label: "Sơn Son Thếp Vàng (Miền Bắc)",
    short: "Sơn Son",
    bg: "linear-gradient(180deg, #FFFDF5 0%, #FDF4DC 52%, #F9E8C2 100%)",
    outerBorder: "#8B1416",
    innerBorder: "#D49622",
    accent: "#8B1416",
    gold: "#D99B26",
    text: "#241108",
    muted: "#7A5024",
    plaqueBg: "linear-gradient(180deg, #9E181C 0%, #6A0B0D 100%)",
    boxBg: "#FFFBF0",
    scrollWingBg: "linear-gradient(180deg, #FCE39A 0%, #D99B2A 55%, #A16207 100%)",
    crownBg: "radial-gradient(circle, #FEF08A 0%, #D97706 70%, #7B1113 100%)",
    sealColor: "#B91C1C",
    pillarEmblem: "❖",
    motif: "bac",
  },
  "cung-dinh": {
    label: "Cung Đình Cố Đô Huế (Miền Trung)",
    short: "Cung Đình",
    bg: "linear-gradient(180deg, #FDF9FD 0%, #F5ECF7 52%, #EDE0F2 100%)",
    outerBorder: "#5B1848",
    innerBorder: "#C58F2B",
    accent: "#5B1848",
    gold: "#D4A037",
    text: "#231020",
    muted: "#6B3D5E",
    plaqueBg: "linear-gradient(180deg, #6E1D56 0%, #420D33 100%)",
    boxBg: "#FCF5FC",
    scrollWingBg: "linear-gradient(180deg, #F6DC93 0%, #C8932B 55%, #7C4F10 100%)",
    crownBg: "radial-gradient(circle, #99F6E4 0%, #0F766E 65%, #420D33 100%)",
    sealColor: "#7E1D5E",
    pillarEmblem: "❂",
    motif: "trung",
  },
  "lien-hoa": {
    label: "Liên Hoa Tịnh Thủy (Miền Nam)",
    short: "Liên Hoa",
    bg: "linear-gradient(180deg, #F9FEFB 0%, #ECF7F1 55%, #DFF0E7 100%)",
    outerBorder: "#0F5132",
    innerBorder: "#C8912E",
    accent: "#0F5132",
    gold: "#D49B35",
    text: "#10281B",
    muted: "#3B664F",
    plaqueBg: "linear-gradient(180deg, #16653E 0%, #0A3C24 100%)",
    boxBg: "#F3FBF6",
    scrollWingBg: "linear-gradient(180deg, #FCE7A2 0%, #C9922C 55%, #8A5D12 100%)",
    crownBg: "radial-gradient(circle, #FBCFE8 0%, #BE185D 65%, #0A3C24 100%)",
    sealColor: "#9D174D",
    pillarEmblem: "🪷",
    motif: "nam",
  },
  "tiet-kiem": {
    label: "In A4 Đen Trắng (Tiết Kiệm Mực)",
    short: "Đen Trắng",
    bg: "#FFFFFF",
    outerBorder: "#222222",
    innerBorder: "#666666",
    accent: "#111111",
    gold: "#555555",
    text: "#111111",
    muted: "#444444",
    plaqueBg: "#222222",
    boxBg: "#FAFAFA",
    scrollWingBg: "#E5E5E5",
    crownBg: "#222222",
    sealColor: "#333333",
    pillarEmblem: "❖",
    motif: "mono",
  },
};

export interface CoupletPair {
  id: string;
  leftHan: string[];
  rightHan: string[];
  leftVn: string;
  rightVn: string;
}

export const CLASSICAL_COUPLETS: CoupletPair[] = [
  {
    id: "phuc-am-duc-thua",
    leftHan: ["福", "蔭", "兒", "孫", "百", "世", "榮"],
    rightHan: ["德", "承", "先", "祖", "千", "年", "盛"],
    leftVn: "PHÚC ẤM NHI TÔN BÁCH THẾ VINH",
    rightVn: "ĐỨC THỪA TIÊN TỔ THIÊN NIÊN THỊNH",
  },
  {
    id: "to-cong-tu-hieu",
    leftHan: ["祖", "功", "宗", "德", "千", "年", "盛"],
    rightHan: ["子", "孝", "孫", "賢", "萬", "代", "榮"],
    leftVn: "TỔ CÔNG TÔNG ĐỨC THIÊN NIÊN THỊNH",
    rightVn: "TỬ HIẾU TÔN HIỀN VẠN ĐẠI VINH",
  },
  {
    id: "ban-can-chi-diep",
    leftHan: ["本", "固", "枝", "榮", "綿", "世", "澤"],
    rightHan: ["源", "深", "流", "遠", "振", "家", "聲"],
    leftVn: "BẢN CỐ CHI VINH MIÊN THẾ TRẠCH",
    rightVn: "NGUYÊN THÂM LƯU VIỄN CHẤN GIA THANH",
  },
  {
    id: "phuc-man-duc-hinh",
    leftHan: ["福", "滿", "堂", "前", "春", "意", "暖"],
    rightHan: ["德", "馨", "門", "內", "瑞", "光", "盈"],
    leftVn: "PHÚC MÃN ĐƯỜNG TIỀN XUÂN Ý NOÃN",
    rightVn: "ĐỨC HINH MÔN NỘI THỤY QUANG DOANH",
  },
  {
    id: "thien-tang-tue-nguyet",
    leftHan: ["天", "增", "歲", "月", "人", "增", "壽"],
    rightHan: ["春", "滿", "乾", "坤", "福", "滿", "堂"],
    leftVn: "THIÊN TĂNG TUẾ NGUYỆT NHÂN TĂNG THỌ",
    rightVn: "XUÂN MÃN CÀN KHÔN PHÚC MÃN ĐƯỜNG",
  },
];

const REGION_HEADER_SUBS: Record<RegionKey, { topSub: string; sealTop: string }> = {
  BAC: {
    topSub: "HOÀNH PHI CUỐN THƯ SƠN SON THẾP VÀNG • TRỐNG ĐỒNG ĐÔNG SƠN BẮC BỘ",
    sealTop: "THỌ MAI GIA LỄ • BẮC BỘ",
  },
  TRUNG: {
    topSub: "HOÀNH PHI CUNG ĐÌNH CỐ ĐÔ HUẾ • PHÁP LAM TÍM HOÀNG KIM TRUNG BỘ",
    sealTop: "THỌ MAI GIA LỄ • TRUNG BỘ",
  },
  NAM: {
    topSub: "HOÀNH PHI GIA ĐỊNH CỔ LỄ • LIÊN HOA NGỌC BÍCH TỊNH THỦY NAM BỘ",
    sealTop: "THỌ MAI GIA LỄ • NAM BỘ",
  },
};

function RegionalCornerOrnament({
  position,
  color,
  gold,
  motif,
}: {
  position: "tl" | "tr" | "bl" | "br";
  color: string;
  gold: string;
  motif: "bac" | "trung" | "nam" | "mono";
}) {
  const rot =
    position === "tl"
      ? "rotate(0)"
      : position === "tr"
      ? "scale(-1, 1)"
      : position === "bl"
      ? "scale(1, -1)"
      : "scale(-1, -1)";

  const posClass =
    position === "tl"
      ? "top-1.5 left-1.5"
      : position === "tr"
      ? "top-1.5 right-1.5"
      : position === "bl"
      ? "bottom-1.5 left-1.5"
      : "bottom-1.5 right-1.5";

  if (motif === "trung") {
    // Imperial Hue Flowing Cloud Filigree
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute ${posClass}`}
        style={{ transform: rot }}
      >
        <path d="M2 42 V6 C2 3.8 3.8 2 6 2 H42" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M7 32 C7 22 12 18 17 18 C14 18 12 15 14 12 C16 9 20 10 21 13 C22 8 28 7 34 7"
          stroke={gold}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="11" cy="11" r="2.2" fill={color} />
        <circle cx="17" cy="17" r="1.4" fill={gold} />
      </svg>
    );
  }

  if (motif === "nam") {
    // Southern Lotus Petal & River Wave Corner
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute ${posClass}`}
        style={{ transform: rot }}
      >
        <path d="M2 42 V8 C2 4.7 4.7 2 8 2 H42" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
        <path
          d="M8 8 C15 8 21 11 24 16 C18 17 12 14 8 8 Z"
          fill={gold}
          fillOpacity="0.28"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M8 8 C8 15 11 21 16 24 C17 18 14 12 8 8 Z"
          fill={gold}
          fillOpacity="0.28"
          stroke={color}
          strokeWidth="1.2"
        />
        <circle cx="8" cy="8" r="2.4" fill={color} />
      </svg>
    );
  }

  // Bắc Bộ / Mono: Classic Temple Hồi Văn Meander
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass}`}
      style={{ transform: rot }}
    >
      <path d="M2 38 V2 H38" stroke={color} strokeWidth="2.4" />
      <path d="M7 31 V7 H31" stroke={gold} strokeWidth="1.4" />
      <path d="M12 24 V12 H24 V18 H16 V15" stroke={color} strokeWidth="1.4" strokeOpacity="0.85" />
    </svg>
  );
}

function RegionalCenterWatermark({
  motif,
  outerBorder,
  gold,
}: {
  motif: "bac" | "trung" | "nam" | "mono";
  outerBorder: string;
  gold: string;
}) {
  if (motif === "mono") return null;

  if (motif === "trung") {
    // Imperial Hue 8-Petal Royal Sun & Cloud Ring
    return (
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="144" stroke={outerBorder} strokeWidth="2.5" strokeDasharray="8 4" fill="none" />
        <circle cx="160" cy="160" r="116" stroke={gold} strokeWidth="2" fill="none" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d="M160 44 C180 78 180 112 160 132 C140 112 140 78 160 44 Z"
            fill={outerBorder}
            fillOpacity="0.45"
            stroke={gold}
            strokeWidth="1.5"
            transform={`rotate(${i * 45} 160 160)`}
          />
        ))}
        <circle cx="160" cy="160" r="32" fill={gold} fillOpacity="0.55" stroke={outerBorder} strokeWidth="2" />
      </svg>
    );
  }

  if (motif === "nam") {
    // Southern Layered 12-Petal Blooming Lotus Watermark
    return (
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 opacity-[0.075]"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="142" stroke={outerBorder} strokeWidth="2" fill="none" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={`outer-${i}`}
            d="M160 32 C178 72 176 112 160 136 C144 112 142 72 160 32 Z"
            fill={outerBorder}
            fillOpacity="0.32"
            stroke={outerBorder}
            strokeWidth="1.3"
            transform={`rotate(${i * 30} 160 160)`}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={`inner-${i}`}
            d="M160 66 C172 92 170 118 160 138 C150 118 148 92 160 66 Z"
            fill={gold}
            fillOpacity="0.45"
            transform={`rotate(${i * 30 + 15} 160 160)`}
          />
        ))}
        <circle cx="160" cy="160" r="24" fill={gold} stroke={outerBorder} strokeWidth="2" />
      </svg>
    );
  }

  // Bắc Bộ: Đông Sơn 14-Ray Bronze Drum Watermark
  return (
    <svg
      viewBox="0 0 320 320"
      className="pointer-events-none absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      aria-hidden="true"
    >
      <circle cx="160" cy="160" r="146" stroke={outerBorder} strokeWidth="3" fill="none" />
      <circle cx="160" cy="160" r="124" stroke={gold} strokeWidth="2" strokeDasharray="5 5" fill="none" />
      <circle cx="160" cy="160" r="94" stroke={outerBorder} strokeWidth="1.5" fill="none" />
      <circle cx="160" cy="160" r="54" stroke={gold} strokeWidth="1.5" fill="none" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d="M160 28 L169 78 L160 68 L151 78 Z"
          fill={gold}
          transform={`rotate(${(i * 360) / 14} 160 160)`}
        />
      ))}
      <circle cx="160" cy="160" r="26" fill={outerBorder} />
    </svg>
  );
}

function VerticalCoupletPillar({
  hanChars,
  vnText,
  isMono,
  bg,
  gold,
  emblem,
}: {
  hanChars: string[];
  vnText: string;
  isMono: boolean;
  bg: string;
  gold: string;
  emblem: string;
}) {
  return (
    <div
      className="flex w-[44px] shrink-0 flex-col items-center justify-between rounded-full py-4 shadow-md sm:w-[56px] sm:py-5"
      style={{
        background: bg,
        border: `2px solid ${gold}`,
        boxShadow: isMono
          ? "none"
          : "0 4px 14px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(254, 240, 138, 0.25)",
      }}
    >
      {/* Top Han characters — LARGE, crisp & stately */}
      <div className="flex flex-col items-center gap-2 sm:gap-2.5">
        {hanChars.map((ch, idx) => (
          <span
            key={idx}
            className="font-serif-vn text-[18px] font-extrabold leading-none sm:text-[22px]"
            style={{
              color: isMono ? "#FFFFFF" : "#FDE68A",
              textShadow: isMono ? "none" : "0 1px 2px rgba(0,0,0,0.45)",
            }}
          >
            {ch}
          </span>
        ))}
      </div>

      {/* Gold divider dot */}
      <span
        className="my-2 text-[11px] font-bold"
        style={{ color: isMono ? "#CCCCCC" : "#FACC15" }}
        aria-hidden="true"
      >
        ✦
      </span>

      {/* Middle vertical Vietnamese text — MUCH LARGER & easier to read */}
      <div
        className="my-2 font-serif-vn text-[11.5px] font-extrabold tracking-[0.14em] sm:text-[13.5px]"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          color: isMono ? "#F3F3F3" : "#FEF08A",
          textShadow: isMono ? "none" : "0 1px 2px rgba(0,0,0,0.4)",
        }}
      >
        {vnText}
      </div>

      {/* Bottom regional emblem */}
      <span
        className="mt-1 text-[14px] sm:text-[16px]"
        style={{ color: isMono ? "#FFFFFF" : "#FDE047" }}
        aria-hidden="true"
      >
        {emblem}
      </span>
    </div>
  );
}

export interface OrnateSoDocumentProps {
  title: string;
  region: RegionKey;
  bannerHan: string;
  bannerSub: string;
  couplet: string;
  ownerName: string;
  ownerBirthLabel?: string;
  address: string;
  lunarDateFull: string;
  solarFull: string;
  yearCanChi: string;
  offerings?: string[];
  bowingRule?: string;
  content: string;
  fontSize: number;
  paperTheme: SoPaperTheme;
  coupletIndex?: number;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
  isPrintPreview?: boolean;
}

export function OrnateSoDocument({
  title,
  region,
  bannerHan,
  bannerSub,
  couplet,
  ownerName,
  ownerBirthLabel,
  address,
  lunarDateFull,
  solarFull,
  yearCanChi,
  offerings,
  bowingRule,
  content,
  fontSize,
  paperTheme,
  coupletIndex = 0,
  scrollRef,
  isPrintPreview = false,
}: OrnateSoDocumentProps) {
  const theme = SO_PAPER_THEMES[paperTheme];
  const isMono = paperTheme === "tiet-kiem";
  const regionMeta = REGION_HEADER_SUBS[region];
  const regionStyle = REGION_SO_STYLES[region];
  const activeCouplet = CLASSICAL_COUPLETS[coupletIndex % CLASSICAL_COUPLETS.length];
  const paragraphs = content.split("\n");

  return (
    <article
      className={`print-so-a4 relative overflow-hidden rounded-xl p-2 shadow-xl transition-all ${
        isPrintPreview ? "mx-auto w-full max-w-[840px]" : ""
      }`}
      style={{
        background: theme.bg,
        border: `2.5px solid ${theme.outerBorder}`,
        boxShadow: isMono
          ? "0 4px 16px rgba(0,0,0,0.08)"
          : "0 14px 36px rgba(40, 20, 14, 0.22), inset 0 0 40px rgba(212, 155, 42, 0.12)",
      }}
    >
      {/* Inner Gold Double Frame */}
      <div
        className="relative rounded-lg px-2.5 py-4 sm:px-5 sm:py-5"
        style={{
          border: `1.5px solid ${theme.innerBorder}`,
        }}
      >
        {/* 4 Regional Corner Ornaments */}
        <RegionalCornerOrnament position="tl" color={theme.outerBorder} gold={theme.gold} motif={theme.motif} />
        <RegionalCornerOrnament position="tr" color={theme.outerBorder} gold={theme.gold} motif={theme.motif} />
        <RegionalCornerOrnament position="bl" color={theme.outerBorder} gold={theme.gold} motif={theme.motif} />
        <RegionalCornerOrnament position="br" color={theme.outerBorder} gold={theme.gold} motif={theme.motif} />

        {/* Regional Center Watermark */}
        <RegionalCenterWatermark motif={theme.motif} outerBorder={theme.outerBorder} gold={theme.gold} />

        {/* Top Imperial Cuốn Thư Scroll Banner */}
        <div className="relative z-10 mx-auto flex max-w-[600px] flex-col items-center">
          {/* Glowing Pearl Crown */}
          <div className="mb-1 flex items-center gap-2">
            <span className="h-[1px] w-10" style={{ background: theme.gold }} />
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold shadow-sm"
              style={{
                background: theme.crownBg,
                color: "#FFFFFF",
                border: `1.5px solid ${theme.outerBorder}`,
              }}
            >
              ✦
            </span>
            <span className="h-[1px] w-10" style={{ background: theme.gold }} />
          </div>

          <div className="flex w-full items-center justify-center gap-2.5 sm:gap-4">
            {/* Left Brush Emblem */}
            <div className="hidden flex-col items-center sm:flex" aria-hidden="true">
              <svg width="26" height="58" viewBox="0 0 26 58" fill="none">
                <path d="M13 2 L19 14 L7 14 Z" fill={theme.gold} stroke={theme.outerBorder} strokeWidth="1.3" />
                <line x1="13" y1="14" x2="13" y2="56" stroke={theme.outerBorder} strokeWidth="2.2" />
                <circle cx="13" cy="34" r="9.5" fill={isMono ? "#FFF" : theme.boxBg} stroke={theme.outerBorder} strokeWidth="1.4" />
                <text x="13" y="38" textAnchor="middle" fontSize="10" fill={theme.outerBorder} fontWeight="bold">
                  筆
                </text>
              </svg>
            </div>

            {/* Center Sculpted Scroll Plaque */}
            <div className="relative flex flex-1 items-center justify-center">
              <div
                className="-mr-2.5 h-11 w-10 rounded-l-full shadow-inner"
                style={{
                  border: `2px solid ${theme.outerBorder}`,
                  background: theme.scrollWingBg,
                }}
              />
              <div
                className="z-10 flex-1 rounded-xl px-4 py-2 text-center shadow-md"
                style={{
                  background: theme.plaqueBg,
                  border: `2px solid ${theme.gold}`,
                }}
              >
                <div
                  className="font-serif-vn text-[20px] font-bold tracking-[0.34em] sm:text-[23px]"
                  style={{ color: isMono ? "#FFFFFF" : "#FCE5A2" }}
                >
                  {bannerHan}
                </div>
                <div
                  className="mt-0.5 text-[10.5px] font-bold tracking-[0.16em]"
                  style={{ color: isMono ? "#E5E5E5" : "#F8E5BC" }}
                >
                  {bannerSub}
                </div>
              </div>
              <div
                className="-ml-2.5 h-11 w-10 rounded-r-full shadow-inner"
                style={{
                  border: `2px solid ${theme.outerBorder}`,
                  background: theme.scrollWingBg,
                }}
              />
            </div>

            {/* Right Sword Emblem */}
            <div className="hidden flex-col items-center sm:flex" aria-hidden="true">
              <svg width="26" height="58" viewBox="0 0 26 58" fill="none">
                <path d="M13 2 L19 14 L7 14 Z" fill={theme.gold} stroke={theme.outerBorder} strokeWidth="1.3" />
                <line x1="13" y1="14" x2="13" y2="56" stroke={theme.outerBorder} strokeWidth="2.2" />
                <circle cx="13" cy="34" r="9.5" fill={isMono ? "#FFF" : theme.boxBg} stroke={theme.outerBorder} strokeWidth="1.4" />
                <text x="13" y="38" textAnchor="middle" fontSize="10" fill={theme.outerBorder} fontWeight="bold">
                  劍
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Title Header Band */}
        <div
          className="relative z-10 mt-3 border-y py-3 text-center"
          style={{ borderColor: `${theme.innerBorder}99` }}
        >
          <div
            className="text-[10.5px] font-extrabold uppercase tracking-[0.12em]"
            style={{ color: theme.muted }}
          >
            {isPrintPreview ? regionMeta.topSub : couplet}
          </div>
          <h2
            className="mt-1 font-serif-vn text-[17px] font-extrabold uppercase leading-snug sm:text-[20px]"
            style={{ color: theme.accent }}
          >
            {title}
          </h2>
          <div className="mt-1 text-[12px] font-semibold" style={{ color: theme.muted }}>
            Ngày {lunarDateFull} {yearCanChi} (Dương lịch: {solarFull}) • Giờ hành lễ: Giờ Hoàng Đạo
          </div>
        </div>

        {/* 3-Column Traditional Sớ Body (Left Enlarged Câu Đối Pillar + Center Content + Right Enlarged Câu Đối Pillar) */}
        <div className="relative z-10 mt-3.5 flex items-stretch gap-2.5 sm:gap-4">
          {/* Left Vertical Couplet Pillar */}
          <VerticalCoupletPillar
            hanChars={activeCouplet.leftHan}
            vnText={activeCouplet.leftVn}
            isMono={isMono}
            bg={theme.plaqueBg}
            gold={theme.gold}
            emblem={theme.pillarEmblem}
          />

          {/* Center Offerings + Prayer Body (full height, no inner scroll) */}
          <div
            ref={scrollRef}
            className="min-w-0 flex-1"
          >
            {/* Box 1: Chuẩn bị Mâm Lễ & Phép Tắc Hành Lễ */}
            {isPrintPreview && offerings && offerings.length > 0 && (
              <div
                className="mb-4 rounded-xl border p-3.5 text-[13px] leading-relaxed"
                style={{
                  background: theme.boxBg,
                  borderColor: theme.innerBorder,
                  color: theme.text,
                }}
              >
                <div className="font-bold" style={{ color: theme.accent }}>
                  1. Chuẩn bị Mâm Lễ ({regionStyle.shortLabel}) &amp; Phép Tắc Hành Lễ:
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {offerings.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                  {bowingRule && (
                    <li>
                      <strong>Phép hành lễ:</strong> {bowingRule}
                    </li>
                  )}
                </ul>
              </div>
            )}

            {/* Prayer Body Lines */}
            <div
              style={{ fontSize: `${fontSize}px`, color: theme.text }}
              className="font-serif-vn leading-[1.88]"
            >
              {paragraphs.map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) return <div key={i} className="h-2.5" />;

                const isChant =
                  trimmed.startsWith("Nam mô A Di Đà Phật") || trimmed.startsWith("Nam mô Đại Bi");
                const isSectionHeader = trimmed.startsWith("【") && trimmed.endsWith("】");

                if (isSectionHeader) {
                  return (
                    <div
                      key={i}
                      className="my-3 rounded-lg py-1.5 text-center font-bold tracking-wide"
                      style={{
                        color: theme.accent,
                        background: isMono ? "#F3F3F3" : `${theme.outerBorder}12`,
                      }}
                    >
                      {trimmed}
                    </div>
                  );
                }

                if (isChant) {
                  return (
                    <p
                      key={i}
                      className="my-1.5 font-bold"
                      style={{ color: isPrintPreview ? theme.accent : theme.accent }}
                    >
                      {trimmed}
                    </p>
                  );
                }

                return (
                  <p key={i} className="my-1.5">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Right Vertical Couplet Pillar */}
          <VerticalCoupletPillar
            hanChars={activeCouplet.rightHan}
            vnText={activeCouplet.rightVn}
            isMono={isMono}
            bg={theme.plaqueBg}
            gold={theme.gold}
            emblem={theme.pillarEmblem}
          />
        </div>

        {/* Bottom Incense Burner (Lư Hương) Decorative Divider */}
        <div className="relative z-10 mt-5 flex items-center justify-center gap-3">
          <span
            className="h-[1px] flex-1 border-t border-dashed"
            style={{ borderColor: theme.innerBorder }}
          />
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold"
            style={{ borderColor: theme.outerBorder, color: theme.outerBorder }}
          >
            福
          </span>
          <svg width="42" height="32" viewBox="0 0 42 32" fill="none" aria-hidden="true">
            <path d="M17 9 Q17 4 19 2" stroke={theme.gold} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M21 8 Q21 3 21 1" stroke={theme.outerBorder} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M25 9 Q25 4 23 2" stroke={theme.gold} strokeWidth="1.2" strokeLinecap="round" />
            <path
              d="M9 12 H33 L30 24 C29.5 26 27 27 21 27 C15 27 12.5 26 12 24 Z"
              fill={isMono ? "#E5E5E5" : theme.gold}
              stroke={theme.outerBorder}
              strokeWidth="1.5"
            />
            <path d="M7 13 C5 13 5 18 9 18" stroke={theme.outerBorder} strokeWidth="1.5" fill="none" />
            <path d="M35 13 C37 13 37 18 33 18" stroke={theme.outerBorder} strokeWidth="1.5" fill="none" />
            <line x1="14" y1="27" x2="12" y2="31" stroke={theme.outerBorder} strokeWidth="1.8" strokeLinecap="round" />
            <line x1="28" y1="27" x2="30" y2="31" stroke={theme.outerBorder} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold"
            style={{ borderColor: theme.outerBorder, color: theme.outerBorder }}
          >
            祿
          </span>
          <span
            className="h-[1px] flex-1 border-t border-dashed"
            style={{ borderColor: theme.innerBorder }}
          />
        </div>

        {/* Footer Signature + Tilted Regional Red Stamp */}
        <div
          className="relative z-10 mt-3 border-t border-dashed pt-3 text-[12px] leading-relaxed"
          style={{ borderColor: `${theme.innerBorder}88`, color: theme.muted }}
        >
          <div>
            Tín chủ hành lễ:{" "}
            <strong style={{ color: theme.text }}>
              {ownerName}
              {ownerBirthLabel ? ` (${ownerBirthLabel})` : ""}
            </strong>
          </div>
          <div>Địa chỉ: {address}</div>
          <div className="mt-0.5 italic">
            Sau khi khấn và hết 2/3 tuần hương, gia chủ lễ tạ 4 lạy rồi đem tờ sớ văn khấn này hóa vàng cùng tiền mã.
          </div>

          <div className="mt-3 inline-block">
            <div
              className="rounded border-2 px-3.5 py-1.5 text-center font-serif-vn select-none"
              style={{
                borderColor: theme.sealColor,
                color: theme.sealColor,
                background: isMono ? "transparent" : `${theme.sealColor}0B`,
                transform: "rotate(-1.5deg)",
              }}
            >
              <div className="text-[9.5px] font-bold uppercase tracking-[0.14em]">
                {regionMeta.sealTop}
              </div>
              <div className="mt-0.5 text-[13px] font-black uppercase tracking-[0.16em]">
                TÂM THÀNH ĐẠI CÁT
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

interface A4PrintPreviewModalProps {
  open: boolean;
  onClose: () => void;
  region: RegionKey;
  onChangeRegion: (r: RegionKey) => void;
  paperTheme: SoPaperTheme;
  onChangePaperTheme: (theme: SoPaperTheme) => void;
  onPrint: () => void;
  onExportZalo: () => void;
  docProps: Omit<
    OrnateSoDocumentProps,
    "region" | "paperTheme" | "coupletIndex" | "scrollRef" | "isPrintPreview"
  >;
}

const REGION_CONTROL_THEMES: Record<
  RegionKey,
  {
    studioBg: string;
    topBarBg: string;
    panelBg: string;
  }
> = {
  BAC: {
    studioBg: "#EDE3D0",
    topBarBg: "linear-gradient(90deg, #5A0C0E 0%, #831417 50%, #5A0C0E 100%)",
    panelBg: "linear-gradient(180deg, #8F1619 0%, #680D10 100%)",
  },
  TRUNG: {
    studioBg: "#EBE4EE",
    topBarBg: "linear-gradient(90deg, #3D0D30 0%, #63194E 50%, #3D0D30 100%)",
    panelBg: "linear-gradient(180deg, #6B1B53 0%, #450E35 100%)",
  },
  NAM: {
    studioBg: "#E2EFE7",
    topBarBg: "linear-gradient(90deg, #093520 0%, #135A38 50%, #093520 100%)",
    panelBg: "linear-gradient(180deg, #14633E 0%, #0A3C24 100%)",
  },
};

export function A4PrintPreviewModal({
  open,
  onClose,
  region,
  onChangeRegion,
  paperTheme,
  onChangePaperTheme,
  onPrint,
  onExportZalo,
  docProps,
}: A4PrintPreviewModalProps) {
  const [coupletIndex, setCoupletIndex] = useState(0);

  if (!open) return null;

  const isMono = paperTheme === "tiet-kiem";
  const regionStyle = REGION_SO_STYLES[region];
  const ctrlTheme = REGION_CONTROL_THEMES[region];

  const handleSelectRegion = (r: RegionKey) => {
    onChangeRegion(r);
    if (!isMono) {
      onChangePaperTheme(r === "BAC" ? "son-son" : r === "TRUNG" ? "cung-dinh" : "lien-hoa");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[92] flex flex-col transition-colors duration-300"
      style={{ background: isMono ? "#E5E7EB" : ctrlTheme.studioBg }}
    >
      {/* Top Full-Width Fixed Regional Header */}
      <div
        className="no-print flex shrink-0 items-center justify-between gap-2 px-3 py-2.5 shadow-md sm:px-5"
        style={{
          background: isMono ? "#1F2937" : ctrlTheme.topBarBg,
          borderBottom: "2px solid #D49B35",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#F9CA5A] to-[#D98A16] px-3.5 py-2 text-[12.5px] font-extrabold text-[#3B100A] shadow-sm transition hover:brightness-105"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          QUAY LẠI VĂN KHẤN
        </button>

        <button
          type="button"
          onClick={onExportZalo}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B2A] bg-black/25 px-3.5 py-2 text-[12.5px] font-bold text-[#FEF08A] shadow-sm transition hover:bg-black/40"
        >
          <ImageIcon className="h-3.5 w-3.5 text-[#FACC15]" />
          Chia Sẻ Ảnh Zalo
        </button>
      </div>

      {/* Main Scrollable Studio Body */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        <div className="mx-auto max-w-[840px] space-y-4">
          {/* Regional Control Panel Card */}
          <div
            className="no-print rounded-2xl border-2 border-[#D49B35] p-3.5 text-white shadow-lg transition-all sm:p-4"
            style={{
              background: isMono ? "#1F2937" : ctrlTheme.panelBg,
            }}
          >
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
              📜 SỚ VĂN KHẤN KHỔ A4 • HOA VĂN THỜ CÚNG BA MIỀN
            </div>
            <div className="mt-1 text-[12px] text-[#F9E8C8]">
              ✦ Đang áp dụng: {regionStyle.templateName}
            </div>

            {/* Row 1: 3 Primary Action Buttons */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B2A]/80 bg-black/25 px-3.5 py-2 text-[12.5px] font-extrabold text-[#FEF08A] hover:bg-black/40"
              >
                ← QUAY LẠI / THOÁT
              </button>
              <button
                type="button"
                onClick={onExportZalo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#F5C04B] to-[#D98816] px-4 py-2 text-[12.5px] font-extrabold text-[#3B100A] shadow-sm hover:brightness-105"
              >
                🖼️ GỬI THIỆP ZALO
              </button>
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] px-4 py-2 text-[12.5px] font-extrabold text-[#3B100A] shadow-sm hover:brightness-105"
              >
                <Printer className="h-3.5 w-3.5" />
                IN / LƯU PDF A4
              </button>
            </div>

            {/* Row 2: Chọn Hoa Văn 3 Miền + Bản Màu / Đen Trắng / Đổi Câu Đối */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/15 pt-3 text-[12px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[#FDE68A]">Chọn Hoa Văn:</span>
                {(
                  [
                    { id: "BAC" as RegionKey, label: "☀️ Miền Bắc (Son Vàng)" },
                    { id: "TRUNG" as RegionKey, label: "🏛️ Miền Trung (Tím Huế)" },
                    { id: "NAM" as RegionKey, label: "🪷 Miền Nam (Ngọc Sen)" },
                  ] as const
                ).map((item) => {
                  const active = region === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectRegion(item.id)}
                      className={`rounded-lg px-2.5 py-1.5 font-bold transition ${
                        active
                          ? "bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-[#3B100A] shadow-sm"
                          : "border border-white/25 bg-black/20 text-[#FCECC8] hover:bg-black/35"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onChangePaperTheme(
                      region === "BAC" ? "son-son" : region === "TRUNG" ? "cung-dinh" : "lien-hoa"
                    )
                  }
                  className={`rounded-lg px-2.5 py-1.5 font-bold transition ${
                    !isMono
                      ? "bg-gradient-to-b from-[#F5C04B] to-[#D98816] text-[#3B100A] shadow-sm"
                      : "border border-white/25 bg-black/20 text-[#FCECC8] hover:bg-black/35"
                  }`}
                >
                  🎨 Bản Màu
                </button>
                <button
                  type="button"
                  onClick={() => onChangePaperTheme("tiet-kiem")}
                  className={`rounded-lg px-2.5 py-1.5 font-bold transition ${
                    isMono
                      ? "bg-white text-[#111111] shadow-sm"
                      : "border border-white/25 bg-black/20 text-[#FCECC8] hover:bg-black/35"
                  }`}
                >
                  🖨️ Đen Trắng
                </button>
                <button
                  type="button"
                  onClick={() => setCoupletIndex((i) => (i + 1) % CLASSICAL_COUPLETS.length)}
                  className="rounded-lg bg-gradient-to-b from-[#FDE047] to-[#D98816] px-2.5 py-1.5 font-extrabold text-[#3B100A] shadow-sm transition hover:brightness-105"
                >
                  🎋 Đổi Câu Đối ({(coupletIndex % CLASSICAL_COUPLETS.length) + 1}/{CLASSICAL_COUPLETS.length})
                </button>
              </div>
            </div>
          </div>

          {/* Full A4 Sớ Paper Document */}
          <OrnateSoDocument
            {...docProps}
            region={region}
            bannerHan={regionStyle.bannerHan}
            bannerSub={regionStyle.bannerSub}
            couplet={regionStyle.couplet}
            paperTheme={paperTheme}
            coupletIndex={coupletIndex}
            isPrintPreview
          />
        </div>
      </div>
    </div>
  );
}
