"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  Printer,
  Play,
  Pause,
  Search,
  Share2,
  ChevronDown,
  Image as ImageIcon,
  CalendarDays,
  Check,
  Sparkles,
  Compass,
  Leaf,
  AlertTriangle,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import {
  TraditionalPickerModal,
  TraditionalPickerOption,
  TraditionalQuickFilter,
} from "@/components/TraditionalPickerModal";
import { LunarDatePickerModal } from "@/components/LunarDatePickerModal";
import {
  OrnateSoDocument,
  A4PrintPreviewModal,
  SO_PAPER_THEMES,
  type SoPaperTheme,
} from "@/components/OrnateSoDocument";
import { PhongTucSection } from "@/components/PhongTucSection";
import { apiFetch, FullDayCalendarInfo } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import {
  RegionKey,
  REGION_SO_STYLES,
  getQuanHanhKhienByYear,
  WORSHIP_GUIDES,
  CURATED_TIPS,
} from "@/lib/vankhanData";
import {
  ALL_SO_KHAN_CATALOG,
  SO_QUICK_GROUPS,
  type SoQuickGroup,
} from "@/lib/soKhanCatalog";
import { KHO_88_CATEGORIES, KHO_88_PRAYERS } from "@/lib/kho88Prayers";

interface PrayerItem {
  id: string;
  slug: string;
  title: string;
  meaning: string;
  offerings: string;
  content: string;
  couplets: string;
  regionNote: string;
  category: { id: string; name: string; slug?: string };
}

interface TipItem {
  id: string;
  category: string;
  title: string;
  content: string;
}

interface BatTrachData {
  birthYear: number;
  canChi: string;
  napAm: { name: string; element: string };
  cungPhi: string;
  group: string;
  goodDirs: Array<{ dir: string; name: string; meaning: string }>;
  badDirs: Array<{ dir: string; name: string; meaning: string }>;
}

interface FengShuiItemsData {
  plants: string[];
  items: string[];
  avoid: string[];
  placement: string;
}

interface ThoMaiResult {
  deathDate: string;
  deceasedAge: number;
  gender: string;
  lunarMonth: number;
  lunarDay: number;
  hourName: string;
  cungStatus: { level: "GOOD" | "NEUTRAL" | "WARN"; title: string; name: string; advice: string };
  breakdown: Array<{
    step: string;
    value: string;
    chi: string;
    type: "NHAP_MO" | "THIEN_DI" | "TRUNG_TANG";
    label: string;
  }>;
  milestones: Array<{ name: string; date: string; note?: string }>;
}

type MainTab = "so" | "kho88" | "phongtuc" | "cachtho" | "thomai" | "meovat";

const CAN_LIST = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
const CHI_LIST = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];
const HOUR_CHI_LIST = [
  { idx: 0, name: "Giờ Tý", range: "23:00 – 01:00" },
  { idx: 1, name: "Giờ Sửu", range: "01:00 – 03:00" },
  { idx: 2, name: "Giờ Dần", range: "03:00 – 05:00" },
  { idx: 3, name: "Giờ Mão", range: "05:00 – 07:00" },
  { idx: 4, name: "Giờ Thìn", range: "07:00 – 09:00" },
  { idx: 5, name: "Giờ Tỵ", range: "09:00 – 11:00" },
  { idx: 6, name: "Giờ Ngọ", range: "11:00 – 13:00" },
  { idx: 7, name: "Giờ Mùi", range: "13:00 – 15:00" },
  { idx: 8, name: "Giờ Thân", range: "15:00 – 17:00" },
  { idx: 9, name: "Giờ Dậu", range: "17:00 – 19:00" },
  { idx: 10, name: "Giờ Tuất", range: "19:00 – 21:00" },
  { idx: 11, name: "Giờ Hợi", range: "21:00 – 23:00" },
];

const SCROLL_SPEED_LABELS: Record<number, string> = {
  1: "Siêu chậm",
  2: "Rất chậm",
  3: "Chậm rãi",
  4: "Vừa chậm",
  5: "Trung bình",
  6: "Khá nhanh",
  7: "Nhanh",
  8: "Rất nhanh",
  9: "Cực nhanh",
  10: "Tối đa",
};

const ELEMENT_COLORS: Record<string, { good: string; avoid: string }> = {
  Kim: { good: "Trắng, Xám, Ánh Kim, Vàng đất, Nâu nhạt (Thổ sinh Kim)", avoid: "Đỏ, Hồng, Cam, Tím (Hỏa khắc Kim)" },
  Mộc: { good: "Xanh lá, Xanh ngọc, Xanh dương, Đen huyền (Thủy sinh Mộc)", avoid: "Trắng, Xám, Bạc ánh kim (Kim khắc Mộc)" },
  Thủy: { good: "Xanh nước biển, Đen huyền, Trắng / Vàng kim (Kim sinh Thủy)", avoid: "Vàng đất, Nâu sẫm (Thổ khắc Thủy)" },
  Hỏa: { good: "Đỏ, Hồng, Cam, Tím, Xanh lá cây (Mộc sinh Hỏa)", avoid: "Đen, Xanh nước biển (Thủy khắc Hỏa)" },
  Thổ: { good: "Vàng đất, Nâu trầm, Đỏ, Hồng, Tím (Hỏa sinh Thổ)", avoid: "Xanh lá cây đậm (Mộc khắc Thổ)" },
};

function getCanChiForYear(year: number): string {
  return `${CAN_LIST[year % 10]} ${CHI_LIST[year % 12]}`;
}

function formatSolarDdMmYyyy(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    if (!para.trim()) {
      lines.push("");
      continue;
    }
    const words = para.split(" ");
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

export default function VanKhanPage() {
  const { profile, selectedDate, setSelectedDate } = useApp();
  const [activeTab, setActiveTab] = useState<MainTab>("so");
  const [toast, setToast] = useState<string | null>(null);

  // Shared Sớ / Prayer context
  const [region, setRegion] = useState<RegionKey>("BAC");
  const [ownerName, setOwnerName] = useState(profile.ownerName || "Nguyễn Văn An");
  const [address, setAddress] = useState(profile.address || "Cầu Giấy, Hà Nội");
  const [dayInfo, setDayInfo] = useState<FullDayCalendarInfo | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Tab 1: Sớ Khấn & In A4
  const [soTemplateId, setSoTemplateId] = useState(ALL_SO_KHAN_CATALOG[0].id);
  const [showSoPicker, setShowSoPicker] = useState(false);
  const [soPickerSearch, setSoPickerSearch] = useState("");
  const [soPickerGroup, setSoPickerGroup] = useState<SoQuickGroup>("Tất cả");
  const [showEditOwner, setShowEditOwner] = useState(false);
  const [paperTheme, setPaperTheme] = useState<SoPaperTheme>("son-son");
  const [showA4Preview, setShowA4Preview] = useState(false);
  const [soScrolling, setSoScrolling] = useState(false);
  const [soSpeed, setSoSpeed] = useState(2);
  const [soFontSize, setSoFontSize] = useState(16);
  const soScrollRef = useRef<HTMLDivElement | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Stop Vietnamese Voice TTS cleanly
  const stopVoiceRead = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleVoiceRead = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      showToast("Trình duyệt hiện tại không hỗ trợ đọc giọng nói.");
      return;
    }
    if (isSpeaking) {
      stopVoiceRead();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "vi-VN";
    utter.rate = 0.92;
    utter.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith("vi"));
    if (viVoice) utter.voice = viVoice;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Tab 2: 88 Văn Khấn Cổ
  const [selectedCatSlug, setSelectedCatSlug] = useState("ALL");
  const [activePrayerId, setActivePrayerId] = useState("k88-46");
  const [showKhoA4Preview, setShowKhoA4Preview] = useState(false);
  const [khoScrolling, setKhoScrolling] = useState(false);
  const [khoSpeed, setKhoSpeed] = useState(2);
  const [khoFontSize, setKhoFontSize] = useState(15.5);
  const khoScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    stopVoiceRead();
  }, [activeTab, soTemplateId, activePrayerId]);

  // Tab 4: Cách Thờ
  const [ctBirthYear, setCtBirthYear] = useState(profile.birthYear || 2005);
  const [ctGender, setCtGender] = useState<"MALE" | "FEMALE">(
    profile.gender === "FEMALE" ? "FEMALE" : "MALE"
  );
  const [ctSubTab, setCtSubTab] = useState<"huong" | "cay" | "camnang">("camnang");
  const [batTrach, setBatTrach] = useState<BatTrachData | null>(null);
  const [fsItems, setFsItems] = useState<FengShuiItemsData | null>(null);
  const [activeGuideId, setActiveGuideId] = useState(WORSHIP_GUIDES[0].id);

  // Tab 5: Thọ Mai Lễ
  const [tmAge, setTmAge] = useState(79);
  const [tmGender, setTmGender] = useState<"MALE" | "FEMALE">("MALE");
  const [tmLunarMonth, setTmLunarMonth] = useState(8);
  const [tmLunarDay, setTmLunarDay] = useState(15);
  const [tmHourIdx, setTmHourIdx] = useState(4); // Giờ Thìn
  const [tmDeathDate, setTmDeathDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [tmResult, setTmResult] = useState<ThoMaiResult | null>(null);

  // Tab 6: 799 Mẹo Vặt
  const [dbTips, setDbTips] = useState<TipItem[]>([]);
  const [tipSearch, setTipSearch] = useState("");
  const [tipCategory, setTipCategory] = useState("ALL");
  const [activeTipId, setActiveTipId] = useState(CURATED_TIPS[0].id);

  // Unified TraditionalPickerModal state
  const [pickerState, setPickerState] = useState<{
    open: boolean;
    title: string;
    options: TraditionalPickerOption[];
    selectedKey: string;
    searchable?: boolean;
    searchPlaceholder?: string;
    quickFilters?: TraditionalQuickFilter[];
    onSelect: (val: string) => void;
  }>({
    open: false,
    title: "",
    options: [],
    selectedKey: "",
    onSelect: () => {},
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    if (profile.ownerName) setOwnerName(profile.ownerName);
    if (profile.address) setAddress(profile.address);
    if (profile.region === "BAC" || profile.region === "TRUNG" || profile.region === "NAM") {
      setRegion(profile.region);
    }
  }, [profile.ownerName, profile.address, profile.region]);

  useEffect(() => {
    apiFetch<FullDayCalendarInfo>(`/calendar/day?date=${selectedDate}`)
      .then(setDayInfo)
      .catch(() => {});
  }, [selectedDate]);

  useEffect(() => {
    apiFetch<{ tips: TipItem[] }>("/prayers/tips/list")
      .then((r) => setDbTips(r.tips))
      .catch(() => {});
  }, []);

  // Cách Thờ API fetch
  useEffect(() => {
    if (activeTab !== "cachtho") return;
    apiFetch<BatTrachData>(`/horoscope/fengshui?birthYear=${ctBirthYear}&gender=${ctGender}`)
      .then(setBatTrach)
      .catch(() => {});
    apiFetch<FengShuiItemsData>(`/utilities/fengshui-items?birthYear=${ctBirthYear}`)
      .then(setFsItems)
      .catch(() => {});
  }, [activeTab, ctBirthYear, ctGender]);

  // Thọ Mai API fetch
  useEffect(() => {
    if (activeTab !== "thomai") return;
    apiFetch<ThoMaiResult>(
      `/utilities/tho-mai?deathDate=${tmDeathDate}&age=${tmAge}&gender=${tmGender}&lunarMonth=${tmLunarMonth}&lunarDay=${tmLunarDay}&hourIndex=${tmHourIdx}`
    )
      .then(setTmResult)
      .catch(() => {});
  }, [activeTab, tmDeathDate, tmAge, tmGender, tmLunarMonth, tmLunarDay, tmHourIdx]);

  // Auto-scroll for Tab 1 (scrolls page smoothly since full Sớ displays without inner scrollbar)
  useEffect(() => {
    if (!soScrolling) return;
    const timer = setInterval(() => {
      window.scrollBy({ top: soSpeed * 0.55, behavior: "auto" });
    }, 35);
    return () => clearInterval(timer);
  }, [soScrolling, soSpeed]);

  // Auto-scroll for Tab 2 (scrolls page smoothly since full prayer is displayed without inner scrollbar)
  useEffect(() => {
    if (!khoScrolling) return;
    const timer = setInterval(() => {
      window.scrollBy({ top: khoSpeed * 0.55, behavior: "auto" });
    }, 35);
    return () => clearInterval(timer);
  }, [khoScrolling, khoSpeed]);

  const lunarYearNum = dayInfo?.lunar?.year || Number(selectedDate.slice(0, 4)) || 2026;
  const quanInfo = useMemo(() => getQuanHanhKhienByYear(lunarYearNum), [lunarYearNum]);

  const interpolateText = (raw: string) => {
    const lunarStr = dayInfo ? `${dayInfo.lunar.day} tháng ${dayInfo.lunar.month}` : "13 tháng 11";
    const yearStr = dayInfo ? dayInfo.lunar.yearName : getCanChiForYear(lunarYearNum);
    const prevYearStr = getCanChiForYear(lunarYearNum - 1);
    const solarStr = formatSolarDdMmYyyy(selectedDate);
    return raw
      .replaceAll("{{ownerName}}", ownerName || "Nguyễn Văn An")
      .replaceAll("{{address}}", address || "Việt Nam")
      .replaceAll("{{lunarDate}}", lunarStr)
      .replaceAll("{{yearCanChi}}", yearStr)
      .replaceAll("{{prevYearCanChi}}", prevYearStr)
      .replaceAll("{{solarDate}}", solarStr)
      .replaceAll("{{quanHanhKhien}}", quanInfo.current.hanhKhien)
      .replaceAll("{{hanhBinh}}", quanInfo.current.hanhBinh)
      .replaceAll("{{phanQuan}}", quanInfo.current.phanQuan)
      .replaceAll("{{cuuQuanHanhKhien}}", quanInfo.previous.hanhKhien)
      .replaceAll("{{cuuHanhBinh}}", quanInfo.previous.hanhBinh)
      .replaceAll("{{cuuPhanQuan}}", quanInfo.previous.phanQuan);
  };

  // Full authentic 88-prayer classical collection across 11 topics
  const allPrayers = useMemo<PrayerItem[]>(() => {
    return KHO_88_PRAYERS.map((s) => ({
      id: s.id,
      slug: s.slug,
      title: s.title,
      meaning: s.meaning,
      offerings: s.offerings,
      content: s.content,
      couplets: s.couplets,
      regionNote: s.regionNote,
      category: { id: s.categorySlug, name: s.categoryName, slug: s.categorySlug },
    }));
  }, []);

  const filteredPrayers = useMemo(() => {
    if (selectedCatSlug === "ALL") return allPrayers;
    return allPrayers.filter(
      (p) => p.category.slug === selectedCatSlug || p.category.id === selectedCatSlug
    );
  }, [allPrayers, selectedCatSlug]);

  const activePrayer = useMemo(() => {
    return (
      filteredPrayers.find((p) => p.id === activePrayerId) ||
      filteredPrayers[0] ||
      allPrayers[0]
    );
  }, [filteredPrayers, activePrayerId, allPrayers]);

  // Tips merging & filtering
  const allTips = useMemo<TipItem[]>(() => {
    const map = new Map<string, TipItem>();
    for (const t of CURATED_TIPS) map.set(t.title.toLowerCase(), t);
    for (const t of dbTips) {
      if (!map.has(t.title.toLowerCase())) map.set(t.title.toLowerCase(), t);
    }
    return Array.from(map.values());
  }, [dbTips]);

  const tipCategories = useMemo(() => {
    return Array.from(new Set(allTips.map((t) => t.category))).sort();
  }, [allTips]);

  const filteredTips = useMemo(() => {
    const q = tipSearch.trim().toLowerCase();
    return allTips.filter((t) => {
      if (tipCategory !== "ALL" && t.category !== tipCategory) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [allTips, tipCategory, tipSearch]);

  const activeTip = useMemo(() => {
    return filteredTips.find((t) => t.id === activeTipId) || filteredTips[0] || null;
  }, [filteredTips, activeTipId]);

  const activeSoTemplate = useMemo(() => {
    return ALL_SO_KHAN_CATALOG.find((s) => s.id === soTemplateId) || ALL_SO_KHAN_CATALOG[0];
  }, [soTemplateId]);

  const filteredSoCatalog = useMemo(() => {
    const q = soPickerSearch.trim().toLowerCase();
    return ALL_SO_KHAN_CATALOG.filter((item) => {
      if (soPickerGroup !== "Tất cả" && !item.groups.includes(soPickerGroup)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.groups.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [soPickerSearch, soPickerGroup]);

  const regionStyle = REGION_SO_STYLES[region];
  const activeGuide = useMemo(() => {
    return WORSHIP_GUIDES.find((g) => g.id === activeGuideId) || WORSHIP_GUIDES[0];
  }, [activeGuideId]);

  const lunarShort = dayInfo
    ? `${dayInfo.lunar.day}/${dayInfo.lunar.month} ÂL`
    : "13/11 ÂL";
  const lunarDateFull = dayInfo
    ? `${dayInfo.lunar.day} tháng ${dayInfo.lunar.month}`
    : "13 tháng 11";
  const ownerBirthLabel = profile.birthYear
    ? `${profile.birthYear} – ${getCanChiForYear(profile.birthYear)}`
    : "2005 – Ất Dậu";
  const solarFull = formatSolarDdMmYyyy(selectedDate);

  // Export High-Res Retina Sớ PNG card for Zalo
  const handleExportZaloCard = (title: string, bodyText: string) => {
    try {
      const canvas = document.createElement("canvas");
      const width = 1120;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const isMono = paperTheme === "tiet-kiem";
      const accent = isMono ? "#111111" : paperTheme === "cung-dinh" ? "#6B1222" : "#7B1113";
      const gold = isMono ? "#555555" : "#C8922E";

      ctx.font = "24px Georgia, serif";
      const lines = wrapCanvasText(ctx, bodyText, width - 190);
      const height = Math.max(1060, 410 + lines.length * 38 + 160);
      canvas.width = width;
      canvas.height = height;

      // Parchment gradient background
      if (isMono) {
        ctx.fillStyle = "#FFFFFF";
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, "#FFFDF5");
        bgGrad.addColorStop(0.5, "#FDF3DA");
        bgGrad.addColorStop(1, "#F8E8C2");
        ctx.fillStyle = bgGrad;
      }
      ctx.fillRect(0, 0, width, height);

      // Double ornate crimson & gold border
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(26, 26, width - 52, height - 52);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(40, 40, width - 80, height - 80);

      // 4 Corner Hồi Văn L-brackets
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      const cSize = 36;
      const corners = [
        [48, 48, 1, 1],
        [width - 48, 48, -1, 1],
        [48, height - 48, 1, -1],
        [width - 48, height - 48, -1, -1],
      ];
      for (const [cx, cy, sx, sy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sy * cSize);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + sx * cSize, cy);
        ctx.stroke();
      }

      // Subtle center circular watermark
      if (!isMono) {
        ctx.save();
        ctx.globalAlpha = 0.06;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 190, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 145, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Header crimson-gold Cuốn Thư plaque
      ctx.fillStyle = isMono ? "#E5E5E5" : "#D99B2A";
      ctx.fillRect(190, 76, width - 380, 72);
      ctx.fillStyle = accent;
      ctx.fillRect(220, 66, width - 440, 92);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3;
      ctx.strokeRect(220, 66, width - 440, 92);

      ctx.fillStyle = isMono ? "#FFFFFF" : "#FCE5A2";
      ctx.font = "bold 36px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(regionStyle.bannerHan, width / 2, 112);
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(regionStyle.bannerSub, width / 2, 142);

      // Couplet & Title
      ctx.fillStyle = accent;
      ctx.font = "bold 16px Georgia, serif";
      ctx.fillText(regionStyle.couplet, width / 2, 198);

      ctx.fillStyle = accent;
      ctx.font = "bold 28px Georgia, serif";
      ctx.fillText(title, width / 2, 246);

      ctx.fillStyle = isMono ? "#444444" : "#7A5226";
      ctx.font = "18px sans-serif";
      ctx.fillText(
        `Tín chủ: ${ownerName} • ${lunarShort} (${dayInfo?.lunar?.yearName || getCanChiForYear(lunarYearNum)}) • DL ${solarFull}`,
        width / 2,
        282
      );

      // Dashed divider
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(85, 308);
      ctx.lineTo(width - 85, 308);
      ctx.stroke();
      ctx.setLineDash([]);

      // Body text
      let y = 356;
      for (const line of lines) {
        const trimmed = line.trim();
        const isChant = trimmed.startsWith("Nam mô A Di Đà Phật") || trimmed.startsWith("Nam mô Đại Bi");
        if (isChant) {
          ctx.fillStyle = accent;
          ctx.font = "bold 24px Georgia, serif";
          ctx.textAlign = "center";
          ctx.fillText(trimmed, width / 2, y);
        } else {
          ctx.fillStyle = isMono ? "#111111" : "#241108";
          ctx.font = "24px Georgia, serif";
          ctx.textAlign = "left";
          ctx.fillText(line, 95, y);
        }
        y += 38;
      }

      // Vermilion Seal Stamp (Triện Đỏ) bottom-right
      const sealX = width - 175;
      const sealY = height - 148;
      ctx.save();
      ctx.translate(sealX + 42, sealY + 42);
      ctx.rotate(-0.07);
      ctx.strokeStyle = isMono ? "#333333" : "#B91C1C";
      ctx.lineWidth = 3.5;
      ctx.strokeRect(-42, -42, 84, 84);
      ctx.fillStyle = isMono ? "#333333" : "#B91C1C";
      ctx.font = "bold 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("誠 心", 0, -2);
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("CẨN CÁO", 0, 24);
      ctx.restore();

      // Footer
      ctx.fillStyle = isMono ? "#444444" : "#7A5226";
      ctx.font = "italic 16px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`Địa chỉ hành lễ: ${address}`, 95, height - 96);
      ctx.fillText("Lịch Việt & Gia Lễ — Sớ Văn Khấn Cổ Truyền", 95, height - 68);

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `so-van-khan-${selectedDate}.png`;
      a.click();
      showToast("Đã xuất ảnh Sớ Văn Khấn độ phân giải cao (PNG) để gửi Zalo!");
    } catch {
      showToast("Không thể xuất ảnh trên trình duyệt này.");
    }
  };

  // Birth year options for Cách Thờ
  const birthYearOptions = useMemo<TraditionalPickerOption[]>(() => {
    const opts: TraditionalPickerOption[] = [];
    for (let y = 2026; y >= 1940; y--) {
      opts.push({
        key: String(y),
        label: `${y} – ${getCanChiForYear(y)}`,
        subtitle: `${2026 - y + 1} tuổi mụ năm 2026`,
      });
    }
    return opts;
  }, []);

  const openSoTemplatePicker = () => {
    setSoPickerSearch("");
    setShowSoPicker(true);
  };

  const openSpeedPicker = (current: number, setter: (v: number) => void) => {
    setPickerState({
      open: true,
      title: "Chọn Tốc Độ Tự Cuộn Chữ",
      selectedKey: String(current),
      options: Array.from({ length: 10 }, (_, i) => {
        const lvl = i + 1;
        return {
          key: String(lvl),
          label: `Mức ${lvl}/10 (${SCROLL_SPEED_LABELS[lvl]})`,
          badge: lvl === 2 ? "Khuyên dùng" : undefined,
        };
      }),
      onSelect: (val) => setter(Number(val)),
    });
  };

  const openKhoCategoryPicker = () => {
    const opts: TraditionalPickerOption[] = [
      { key: "ALL", label: "• Tất cả", subtitle: `Toàn bộ ${allPrayers.length} bài văn khấn cổ truyền` },
      ...KHO_88_CATEGORIES.map((c, idx) => ({
        key: c.slug,
        label: `${idx + 1}. ${c.name}`,
        badge: `${allPrayers.filter((p) => p.category.slug === c.slug).length} bài`,
      })),
    ];
    setPickerState({
      open: true,
      title: "Chọn Chủ Đề Nghi Lễ",
      searchable: true,
      selectedKey: selectedCatSlug,
      options: opts,
      onSelect: (val) => setSelectedCatSlug(val),
    });
  };

  const openKhoPrayerPicker = () => {
    const qFilters: TraditionalQuickFilter[] =
      selectedCatSlug === "ALL"
        ? [
            { key: "ALL", label: "Tất cả" },
            { key: "tet-nguyen-dan", label: "Tết Nguyên Đán" },
            { key: "cac-tiet-trong-nam", label: "Tiết trong năm" },
            { key: "le-tuc-vong-doi", label: "Vòng đời / Nhà đất" },
            { key: "dang-sao-giai-han", label: "Dâng sao giải hạn" },
            { key: "khi-cung-gio", label: "Cúng giỗ" },
            { key: "trong-tang-le", label: "Tang lễ" },
            { key: "than-linh-tai-gia", label: "Thần Linh tại gia" },
            { key: "tai-chua", label: "Tại Chùa" },
            { key: "dinh-den-mieu-phu", label: "Đình Đền Phủ" },
          ]
        : [];
    setPickerState({
      open: true,
      title: `Chọn Bài Văn Khấn (${filteredPrayers.length} bài)`,
      searchable: true,
      searchPlaceholder: "Tìm bài khấn (VD: sao Thái Dương, động thổ, tất niên, chùa...)",
      quickFilters: qFilters,
      selectedKey: activePrayer?.id || "",
      options: filteredPrayers.map((p, idx) => ({
        key: p.id,
        label: `${idx + 1}. ${p.title}`,
        subtitle: p.category.name,
        group: p.category.slug || p.category.id,
      })),
      onSelect: (val) => setActivePrayerId(val),
    });
  };

  const activeCategoryLabel =
    selectedCatSlug === "ALL"
      ? "• Tất cả"
      : KHO_88_CATEGORIES.find((c) => c.slug === selectedCatSlug)?.name || "• Tất cả";

  const activePrayerIdx = Math.max(
    1,
    filteredPrayers.findIndex((p) => p.id === activePrayer?.id) + 1
  );

  return (
    <AppShell>
      <div className="space-y-3.5 pb-4">
        {/* Toast notification */}
        {toast && (
          <div className="fixed bottom-20 left-1/2 z-[95] -translate-x-1/2 rounded-full bg-[#2E1A11] px-4 py-2 text-xs font-semibold text-[#FBE4A4] shadow-lg">
            {toast}
          </div>
        )}

        {/* Top 3-Tab Navigation Bar */}
        <nav className="no-print rounded-2xl border border-[#E4D1AA] bg-[#F5EBDA] p-1.5 shadow-sm">
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: "so", label: "Sớ Khấn & In A4" },
                { id: "kho88", label: "88 Văn Khấn Cổ" },
                { id: "phongtuc", label: "Phong Tục" },
              ] as const
            ).map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`rounded-xl px-2 py-2.5 text-center text-[13px] font-bold transition-all ${
                    isActive
                      ? "bg-[#7B1113] text-white shadow-sm"
                      : "border border-[#E2CFA7] bg-[#FBF6EA] text-[#4A2511] hover:bg-[#F5EBD6]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* ==================== TAB 1: SỚ KHẤN & IN A4 ==================== */}
        {activeTab === "so" && (
          <div className="space-y-3.5">
            {/* Selector & Owner Info Card */}
            <section className="no-print rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-3.5 shadow-sm space-y-2.5">
              <button
                type="button"
                onClick={openSoTemplatePicker}
                className="flex w-full items-center justify-between rounded-xl border border-[#8B1A1C]/50 bg-white px-3.5 py-2.5 text-left text-[14.5px] font-bold text-[#3A190E] transition hover:bg-[#FFF9EC]"
              >
                <span className="truncate">{activeSoTemplate.title}</span>
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7D7B7] bg-[#FAF4E8] px-3 py-2 text-[13px]">
                <div className="text-[#4A2511]">
                  Tín chủ: <strong className="text-[#2C1208]">{ownerName}</strong> •{" "}
                  <span>
                    {lunarShort} (DL {solarFull})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEditOwner((v) => !v)}
                  className="inline-flex items-center gap-1 font-bold text-[#7B1113] hover:underline"
                >
                  Điền tên &amp; ngày
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showEditOwner ? "rotate-180" : ""}`}
                  />
                </button>
              </div>

              {showEditOwner && (
                <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#E5D3AF] bg-[#FFFBF2] p-3 text-[13px] sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-bold text-[#5C3317]">Tên Tín Chủ:</label>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="VD: Nguyễn Văn An"
                      className="w-full rounded-xl border border-[#DFC99B] bg-white px-3 py-2 text-[#2C1208]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#5C3317]">Địa Chỉ Hành Lễ:</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="VD: Cầu Giấy, Hà Nội"
                      className="w-full rounded-xl border border-[#DFC99B] bg-white px-3 py-2 text-[#2C1208]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#5C3317]">Vùng Miền / Mẫu Sớ:</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["BAC", "TRUNG", "NAM"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setRegion(r);
                            if (paperTheme !== "tiet-kiem") {
                              setPaperTheme(r === "BAC" ? "son-son" : r === "TRUNG" ? "cung-dinh" : "lien-hoa");
                            }
                          }}
                          className={`rounded-lg py-1.5 text-xs font-bold ${
                            region === r
                              ? "bg-[#7B1113] text-white"
                              : "border border-[#DFC99B] bg-white text-[#4A2511]"
                          }`}
                        >
                          {REGION_SO_STYLES[r].shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#5C3317]">Ngày Hành Lễ (Âm/Dương):</label>
                    <button
                      type="button"
                      onClick={() => setShowDatePicker(true)}
                      className="flex w-full items-center justify-between rounded-xl border border-[#DFC99B] bg-white px-3 py-2 font-bold text-[#7B1113]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" />
                        {solarFull} ({lunarShort})
                      </span>
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Action Buttons + Offerings + Scroll Controls + Ornate A4 Sớ */}
            <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-3.5 shadow-sm space-y-3.5">
              {/* 2 Action Buttons */}
              <div className="no-print grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setShowA4Preview(true)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#96191D] to-[#6B0E10] px-4 py-2.5 text-[14px] font-bold text-white shadow-md transition hover:brightness-105"
                >
                  <Printer className="h-4 w-4" />
                  Xem &amp; In Sớ A4 ({regionStyle.shortLabel})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleExportZaloCard(
                      activeSoTemplate.title,
                      interpolateText(activeSoTemplate.content)
                    )
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#B56500] bg-gradient-to-b from-[#F5AE18] to-[#D97706] px-4 py-2.5 text-[14px] font-bold text-[#2C1208] shadow-md transition hover:brightness-105"
                >
                  <ImageIcon className="h-4 w-4" />
                  Xuất Ảnh Gửi Zalo
                </button>
              </div>

              {/* Paper Theme Quick Switcher */}
              <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5D2AA] bg-[#FAF4E8] px-3 py-2">
                <span className="text-[12.5px] font-bold text-[#6B3B12]">✦ Mẫu Giấy Sớ A4:</span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(SO_PAPER_THEMES) as SoPaperTheme[]).map((k) => {
                    const active = paperTheme === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          setPaperTheme(k);
                          if (k === "son-son") setRegion("BAC");
                          else if (k === "cung-dinh") setRegion("TRUNG");
                          else if (k === "lien-hoa") setRegion("NAM");
                        }}
                        className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold transition ${
                          active
                            ? "bg-[#7B1113] text-[#FEF08A] shadow-sm"
                            : "border border-[#DEC48C] bg-white text-[#4A2511] hover:bg-[#FDF5E2]"
                        }`}
                      >
                        {SO_PAPER_THEMES[k].short}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Regional Offerings & Bowing Rule Box */}
              <div className="no-print rounded-xl border border-[#E5D2AA] bg-[#FDF8EC] p-3.5 text-[13.5px] leading-relaxed">
                <div className="font-bold text-[#7B1113]">
                  📜 Mẫu giấy in A4 đang áp dụng:{" "}
                  <span className="text-[#8B1A1C]">{regionStyle.templateName}</span>
                </div>
                <div className="mt-1 text-[12.5px] font-semibold text-[#6B3B12]">
                  ⚖️ Quan Đương Niên năm {dayInfo?.lunar?.yearName || getCanChiForYear(lunarYearNum)} ({lunarYearNum}):{" "}
                  <strong>{quanInfo.current.hanhKhien}</strong> • {quanInfo.current.hanhBinh} • {quanInfo.current.phanQuan}
                </div>
                <div className="mt-1.5 font-bold text-[#7B1113]">
                  ✦ Sắm lễ chuẩn {regionStyle.shortLabel} &amp; Phép hành lễ:
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[#3B2314]">
                  {activeSoTemplate.offerings[region].map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className="mt-2 font-semibold text-[#166534]">
                  • {activeSoTemplate.bowingRule}
                </div>
              </div>

              {/* Teleprompter & Voice TTS Bar */}
              <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5D2AA] bg-[#FAF4E8] p-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSoScrolling((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#7B1113] px-3.5 py-2 text-[13px] font-bold text-white shadow-sm hover:bg-[#5E0C0E]"
                  >
                    {soScrolling ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {soScrolling ? "Dừng Cuộn" : "Tự Cuộn Chữ"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVoiceRead(interpolateText(activeSoTemplate.content))}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[13px] font-bold shadow-sm transition ${
                      isSpeaking
                        ? "border-[#15803D] bg-[#15803D] text-white"
                        : "border-[#D97706] bg-[#FEF3C7] text-[#7B1113] hover:bg-[#FDE68A]"
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    {isSpeaking ? "Dừng Đọc" : "Đọc Giọng Nói"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openSpeedPicker(soSpeed, setSoSpeed)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DEC48C] bg-[#FDF6E4] px-3 py-2 text-[13px] font-bold text-[#4A2511]"
                  >
                    <span>
                      Tốc độ: Mức {soSpeed}/10 ({SCROLL_SPEED_LABELS[soSpeed]})
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-[#7B1113]" />
                  </button>
                </div>
                <div className="inline-flex overflow-hidden rounded-lg border border-[#DEC48C] bg-white">
                  <button
                    type="button"
                    onClick={() => setSoFontSize((s) => Math.max(13, s - 1))}
                    className="border-r border-[#DEC48C] px-3 py-1.5 text-[13px] font-bold text-[#4A2511] hover:bg-[#FAF4E8]"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setSoFontSize((s) => Math.min(24, s + 1))}
                    className="px-3 py-1.5 text-[13px] font-bold text-[#4A2511] hover:bg-[#FAF4E8]"
                  >
                    A+
                  </button>
                </div>
              </div>

              {/* Ornate Luxury A4 Sớ Document */}
              <OrnateSoDocument
                title={activeSoTemplate.title}
                region={region}
                bannerHan={regionStyle.bannerHan}
                bannerSub={regionStyle.bannerSub}
                couplet={regionStyle.couplet}
                ownerName={ownerName}
                ownerBirthLabel={ownerBirthLabel}
                address={address}
                lunarDateFull={lunarDateFull}
                solarFull={solarFull}
                yearCanChi={dayInfo?.lunar?.yearName || getCanChiForYear(lunarYearNum)}
                offerings={activeSoTemplate.offerings[region]}
                bowingRule={activeSoTemplate.bowingRule}
                content={interpolateText(activeSoTemplate.content)}
                fontSize={soFontSize}
                paperTheme={paperTheme}
                scrollRef={soScrollRef}
              />
            </section>

            {/* Full-Screen A4 Print Preview Studio Modal (matching reference screenshots) */}
            <A4PrintPreviewModal
              open={showA4Preview}
              onClose={() => setShowA4Preview(false)}
              region={region}
              onChangeRegion={setRegion}
              paperTheme={paperTheme}
              onChangePaperTheme={setPaperTheme}
              onPrint={() => window.print()}
              onExportZalo={() =>
                handleExportZaloCard(
                  activeSoTemplate.title,
                  interpolateText(activeSoTemplate.content)
                )
              }
              docProps={{
                title: activeSoTemplate.title,
                bannerHan: regionStyle.bannerHan,
                bannerSub: regionStyle.bannerSub,
                couplet: regionStyle.couplet,
                ownerName,
                ownerBirthLabel,
                address,
                lunarDateFull,
                solarFull,
                yearCanChi: dayInfo?.lunar?.yearName || getCanChiForYear(lunarYearNum),
                offerings: activeSoTemplate.offerings[region],
                bowingRule: activeSoTemplate.bowingRule,
                content: interpolateText(activeSoTemplate.content),
                fontSize: soFontSize,
              }}
            />
          </div>
        )}

        {/* ==================== TAB 2: 88 VĂN KHẤN CỔ ==================== */}
        {activeTab === "kho88" && (
          <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif-vn text-[18px] font-bold text-[#7B1113]">
                Kho 88 Bài Văn Khấn Cổ Truyền Toàn Tập
              </h2>
              <span className="shrink-0 rounded-lg border border-[#7B1113] bg-[#FFF5F5] px-2.5 py-1 text-[11px] font-extrabold text-[#7B1113]">
                11 CHỦ ĐỀ
              </span>
            </div>

            {/* 1. Chọn Chủ Đề */}
            <div className="no-print space-y-1.5">
              <label className="block text-[13px] font-bold text-[#7B1113]">
                1. Chọn Chủ Đề Nghi Lễ:
              </label>
              <button
                type="button"
                onClick={openKhoCategoryPicker}
                className="flex w-full items-center justify-between rounded-xl border border-[#DEC79C] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11] hover:bg-[#FFF9EC]"
              >
                <span className="truncate">{activeCategoryLabel}</span>
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
              </button>
            </div>

            {/* 2. Chọn Bài Văn Khấn */}
            <div className="no-print space-y-1.5">
              <label className="block text-[13px] font-bold text-[#7B1113]">
                2. Chọn Bài Văn Khấn ({filteredPrayers.length} bài):
              </label>
              <button
                type="button"
                onClick={openKhoPrayerPicker}
                className="flex w-full items-center justify-between rounded-xl border-2 border-[#7B1113] bg-white px-3.5 py-2.5 text-left text-[14.5px] font-bold text-[#2E1A11] hover:bg-[#FFF9EC]"
              >
                <span className="truncate">
                  {activePrayerIdx}. {activePrayer?.title}
                </span>
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
              </button>
            </div>

            {/* 2 Action Buttons */}
            <div className="no-print grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setShowKhoA4Preview(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#8F191C] to-[#6B0E10] px-4 py-2.5 text-[14px] font-bold text-white shadow-sm hover:brightness-105"
              >
                <Printer className="h-4 w-4" />
                Xem Sớ &amp; PDF A4
              </button>
              <button
                type="button"
                onClick={() =>
                  activePrayer &&
                  handleExportZaloCard(
                    activePrayer.title,
                    interpolateText(activePrayer.content)
                  )
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-[#B56500] bg-gradient-to-b from-[#F5AE18] to-[#D97706] px-4 py-2.5 text-[14px] font-bold text-[#2C1208] shadow-sm hover:brightness-105"
              >
                <Share2 className="h-4 w-4" />
                Xuất Thiệp Zalo
              </button>
            </div>

            {/* Tín chủ + Đổi ngày strip */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7D7B7] bg-[#FAF4E8] px-3.5 py-2 text-[13px]">
              <div className="text-[#4A2511]">
                Tín chủ <strong>{ownerName}</strong> • Ngày <strong>{lunarShort}</strong> ({solarFull.slice(0, 5)})
              </div>
              <button
                type="button"
                onClick={() => setShowDatePicker(true)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#7B1113] px-3 py-1 text-xs font-bold text-white hover:bg-[#5E0C0E]"
              >
                Đổi ngày <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Teleprompter & Voice TTS Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setKhoScrolling((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#7B1113] px-3.5 py-1.5 text-[13px] font-bold text-white"
                >
                  {khoScrolling ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {khoScrolling ? "Dừng Cuộn" : "Tự Cuộn"}
                </button>
                <button
                  type="button"
                  onClick={() => activePrayer && toggleVoiceRead(interpolateText(activePrayer.content))}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-bold transition ${
                    isSpeaking
                      ? "border-[#15803D] bg-[#15803D] text-white"
                      : "border-[#D97706] bg-[#FEF3C7] text-[#7B1113] hover:bg-[#FDE68A]"
                  }`}
                >
                  {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  {isSpeaking ? "Dừng Đọc" : "Đọc Giọng Nói"}
                </button>
                <button
                  type="button"
                  onClick={() => openSpeedPicker(khoSpeed, setKhoSpeed)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DEC48C] bg-[#FDF6E4] px-3 py-1.5 text-[13px] font-bold text-[#4A2511]"
                >
                  Tốc độ {khoSpeed}/10 <ChevronDown className="h-3.5 w-3.5 text-[#7B1113]" />
                </button>
              </div>
              <div className="inline-flex overflow-hidden rounded-lg border border-[#DEC48C] bg-white">
                <button
                  type="button"
                  onClick={() => setKhoFontSize((s) => Math.max(13, s - 1))}
                  className="border-r border-[#DEC48C] px-3 py-1.5 text-[13px] font-bold text-[#4A2511]"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setKhoFontSize((s) => Math.min(24, s + 1))}
                  className="px-3 py-1.5 text-[13px] font-bold text-[#4A2511]"
                >
                  A+
                </button>
              </div>
            </div>

            {/* Prayer Meaning + Full-Height Content Reader (no inner scroll required) */}
            {activePrayer && (
              <article
                ref={khoScrollRef}
                style={{ fontSize: `${khoFontSize}px` }}
                className="print-so-a4 space-y-4 rounded-xl border border-[#E0CAA0] bg-[#FFFDF9] p-4 leading-[1.85] text-[#28150C]"
              >
                <div>
                  <div className="font-bold text-[#7B1113]">Ý nghĩa:</div>
                  <p className="mt-1 whitespace-pre-line text-[#3A2216]">{activePrayer.meaning}</p>
                </div>

                {activePrayer.offerings && (
                  <div className="rounded-xl border border-[#EAD9B7] bg-[#FDF8EC] p-3 text-[0.92em]">
                    <div className="font-bold text-[#7B1113]">✦ Sắm lễ &amp; Chuẩn bị:</div>
                    <p className="mt-1 text-[#3A2216]">{activePrayer.offerings}</p>
                    {activePrayer.regionNote && (
                      <p className="mt-1.5 text-[0.92em] italic text-[#166534]">
                        • Lưu ý: {activePrayer.regionNote}
                      </p>
                    )}
                  </div>
                )}

                <div className="border-t border-dashed border-[#D6B982] pt-3">
                  <div className="mb-2 text-center font-serif-vn text-[1.08em] font-bold text-[#7B1113]">
                    {activePrayer.title}
                  </div>
                  <div className="whitespace-pre-line font-serif-vn">
                    {interpolateText(activePrayer.content)}
                  </div>
                </div>
              </article>
            )}

            {/* A4 Print Preview Studio for Tab 2 (88 Văn Khấn Cổ) */}
            {activePrayer && (
              <A4PrintPreviewModal
                open={showKhoA4Preview}
                onClose={() => setShowKhoA4Preview(false)}
                region={region}
                onChangeRegion={setRegion}
                paperTheme={paperTheme}
                onChangePaperTheme={setPaperTheme}
                onPrint={() => window.print()}
                onExportZalo={() =>
                  handleExportZaloCard(
                    activePrayer.title,
                    interpolateText(activePrayer.content)
                  )
                }
                docProps={{
                  title: activePrayer.title,
                  bannerHan: regionStyle.bannerHan,
                  bannerSub: regionStyle.bannerSub,
                  couplet: activePrayer.couplets || regionStyle.couplet,
                  ownerName,
                  ownerBirthLabel,
                  address,
                  lunarDateFull,
                  solarFull,
                  yearCanChi: dayInfo?.lunar?.yearName || getCanChiForYear(lunarYearNum),
                  offerings: activePrayer.offerings ? [activePrayer.offerings] : undefined,
                  bowingRule: activePrayer.regionNote || undefined,
                  content: interpolateText(activePrayer.content),
                  fontSize: khoFontSize,
                }}
              />
            )}
          </section>
        )}

        {/* ==================== TAB 3: PHONG TỤC ==================== */}
        {activeTab === "phongtuc" && (
          <PhongTucSection
            profileRegion={region}
            onOpenSoTemplate={(tplId) => {
              if (tplId) setSoTemplateId(tplId);
              setActiveTab("so");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {/* ==================== TAB 4: CÁCH THỜ ==================== */}
        {activeTab === "cachtho" && (
          <div className="space-y-3.5">
            {/* Hồ Sơ Phong Thủy Gia Chủ Card (matching Screenshot 4) */}
            <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3">
              <h2 className="font-serif-vn text-[16px] font-bold text-[#7B1113]">
                Hồ Sơ Phong Thủy Gia Chủ Theo Tuổi &amp; Giới Tính
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Năm sinh Âm lịch Gia chủ:
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerState({
                        open: true,
                        title: "Chọn Năm Sinh Âm Lịch Gia Chủ",
                        searchable: true,
                        selectedKey: String(ctBirthYear),
                        options: birthYearOptions,
                        onSelect: (v) => setCtBirthYear(Number(v)),
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11]"
                  >
                    <span className="truncate">
                      {ctBirthYear} – {getCanChiForYear(ctBirthYear)}
                      {batTrach?.napAm?.name ? ` (${batTrach.napAm.name})` : ""}
                    </span>
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Giới tính (Cung Phi):
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCtGender("MALE")}
                      className={`rounded-xl py-2.5 text-[14px] font-bold transition ${
                        ctGender === "MALE"
                          ? "bg-[#7B1113] text-white shadow-sm"
                          : "border border-[#DFC79A] bg-white text-[#4A2511]"
                      }`}
                    >
                      Nam Mạng
                    </button>
                    <button
                      type="button"
                      onClick={() => setCtGender("FEMALE")}
                      className={`rounded-xl py-2.5 text-[14px] font-bold transition ${
                        ctGender === "FEMALE"
                          ? "bg-[#7B1113] text-white shadow-sm"
                          : "border border-[#DFC79A] bg-white text-[#4A2511]"
                      }`}
                    >
                      Nữ Mạng
                    </button>
                  </div>
                </div>
              </div>

              {batTrach && (
                <div className="rounded-xl border border-[#E5D2AA] bg-[#FDF8EC] p-3.5 text-[13.5px] leading-relaxed space-y-1">
                  <div>
                    • <strong>Tuổi:</strong> {batTrach.canChi} ({batTrach.birthYear} –{" "}
                    {ctGender === "MALE" ? "Nam mạng" : "Nữ mạng"}) — <strong>Mệnh Nạp Âm:</strong>{" "}
                    <span className="font-bold text-[#7B1113]">
                      {batTrach.napAm.name} (Hành {batTrach.napAm.element})
                    </span>
                  </div>
                  <div>
                    • <strong>Quái Mệnh (Cung Phi Bát Trạch):</strong>{" "}
                    <span className="font-bold text-[#166534]">
                      Cung {batTrach.cungPhi} — Thuộc {batTrach.group}
                    </span>
                  </div>
                  <div>
                    • <strong>Màu hợp tuổi:</strong>{" "}
                    {ELEMENT_COLORS[batTrach.napAm.element]?.good || "Hài hòa Ngũ Hành"} •{" "}
                    <strong>Màu kỵ:</strong>{" "}
                    {ELEMENT_COLORS[batTrach.napAm.element]?.avoid || "Hành tương khắc"}
                  </div>
                </div>
              )}
            </section>

            {/* 3 Sub-tabs Bar */}
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#E4D1AA] bg-[#EEDFC2] p-1.5">
              {(
                [
                  { id: "huong", label: "Hướng Nhà & Bếp" },
                  { id: "cay", label: "Cây & Vật Phẩm" },
                  { id: "camnang", label: "Cẩm Nang Thờ" },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setCtSubTab(st.id)}
                  className={`rounded-xl py-2 text-[13px] font-bold transition ${
                    ctSubTab === st.id
                      ? "bg-[#7B1113] text-white shadow-sm"
                      : "text-[#4A2511] hover:bg-[#F7EFE0]"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* Sub-tab: Cẩm Nang Thờ (matching Screenshot 4) */}
            {ctSubTab === "camnang" && (
              <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3.5">
                <div>
                  <h3 className="font-serif-vn text-[18px] font-bold text-[#7B1113]">
                    Cẩm Nang Thực Hành Thờ Cúng Chuẩn Cổ Truyền
                  </h3>
                  <p className="mt-1 text-[13.5px] italic text-[#5C3A21]">
                    Chọn nghi thức bạn muốn thực hiện (ví dụ: Cách thay cát vàng bát nhang, Cách tỉa chân nhang, Bài trí bàn thờ Thần Tài...).
                  </p>
                </div>

                {/* 4 Guide Selector Pills */}
                <div className="space-y-2">
                  {WORSHIP_GUIDES.map((g) => {
                    const isSelected = activeGuide.id === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setActiveGuideId(g.id)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] font-bold transition ${
                          isSelected
                            ? "border-[#7B1113] bg-[#7B1113] text-white shadow-sm"
                            : "border-[#DFC79A] bg-white text-[#3B2112] hover:bg-[#FAF4E8]"
                        }`}
                      >
                        {g.num}. {g.title}
                      </button>
                    );
                  })}
                </div>

                {/* Active Guide Hero Banner + Detailed Steps */}
                <div className="overflow-hidden rounded-2xl border border-[#DFC79A] bg-[#FFFDF9]">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={activeGuide.bannerImage}
                      alt={activeGuide.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F0B08]/95 via-[#1F0B08]/45 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#F7CA63]">
                        ✦ {activeGuide.badge}
                      </div>
                      <h4 className="mt-1 font-serif-vn text-[17px] font-bold leading-snug text-white">
                        {activeGuide.title}
                      </h4>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 text-[13.5px] leading-relaxed">
                    <p className="text-[#3A2216]">{activeGuide.intro}</p>

                    <div className="space-y-2.5">
                      {activeGuide.steps.map((st, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#EAD9B7] bg-[#FDF9F0] p-3"
                        >
                          <div className="font-bold text-[#7B1113]">{st.heading}</div>
                          <p className="mt-1 text-[#2E1A11]">{st.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-[#F0C6C6] bg-[#FFF5F5] p-3.5">
                      <div className="flex items-center gap-1.5 font-bold text-[#991B1B]">
                        <AlertTriangle className="h-4 w-4" />
                        Những Điều Đại Kỵ Cần Tránh:
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#5C1A1B]">
                        {activeGuide.taboos.map((tb, idx) => (
                          <li key={idx}>{tb}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Sub-tab: Hướng Nhà & Bếp */}
            {ctSubTab === "huong" && batTrach && (
              <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3.5 text-[13.5px]">
                <div className="flex items-center gap-2 font-serif-vn text-[17px] font-bold text-[#7B1113]">
                  <Compass className="h-5 w-5" />
                  Bát Trạch Hướng Bàn Thờ, Hướng Nhà &amp; Hướng Bếp ({batTrach.group})
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#BCE0C9] bg-[#F2FBF5] p-3.5 space-y-2">
                    <div className="font-bold text-[#166534]">✦ 4 Hướng Đại Cát (Nên đặt cửa chính &amp; bàn thờ)</div>
                    {batTrach.goodDirs.map((d) => (
                      <div key={d.dir} className="rounded-lg bg-white/80 p-2 border border-[#D4EBD9]">
                        <div className="font-bold text-[#14532D]">
                          {d.dir} — {d.name}
                        </div>
                        <div className="text-[12.5px] text-[#2F4F3B]">{d.meaning}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#F0C6C6] bg-[#FFF5F5] p-3.5 space-y-2">
                    <div className="font-bold text-[#991B1B]">• 4 Hướng Hung (Tránh cửa chính; dùng tọa bếp trấn hung)</div>
                    {batTrach.badDirs.map((d) => (
                      <div key={d.dir} className="rounded-lg bg-white/80 p-2 border border-[#F5D6D6]">
                        <div className="font-bold text-[#7F1D1D]">
                          {d.dir} — {d.name}
                        </div>
                        <div className="text-[12.5px] text-[#5C2B2B]">{d.meaning}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5D2AA] bg-[#FDF8EC] p-3.5 text-[#3A2216]">
                  <strong className="text-[#7B1113]">Nguyên tắc «Tọa Cát Hướng Cát» cho Bàn Thờ &amp; «Tọa Hung Hướng Cát» cho Bếp:</strong>{" "}
                  Bàn thờ Gia Tiên nên đặt tại cung tốt và quay mặt về một trong 4 hướng tốt ({batTrach.goodDirs.map((d) => d.dir).join(", ")}). Bếp nấu nên đặt tại cung xấu nhưng miệng bếp quay về hướng tốt để thiêu đốt khí xấu, đón vượng khí.
                </div>
              </section>
            )}

            {/* Sub-tab: Cây & Vật Phẩm */}
            {ctSubTab === "cay" && fsItems && batTrach && (
              <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3 text-[13.5px]">
                <div className="flex items-center gap-2 font-serif-vn text-[17px] font-bold text-[#7B1113]">
                  <Leaf className="h-5 w-5" />
                  Cây Cảnh &amp; Vật Phẩm Hợp Mệnh {batTrach.napAm.name} ({batTrach.napAm.element})
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#BCE0C9] bg-[#F2FBF5] p-3.5">
                    <div className="font-bold text-[#166534]">✦ Cây Phong Thủy Chiêu Tài</div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#1E3A2A]">
                      {fsItems.plants.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#E5D2AA] bg-[#FDF8EC] p-3.5">
                    <div className="font-bold text-[#7B1113]">✦ Vật Phẩm Trấn Trạch &amp; Vượng Khí</div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#3A2216]">
                      {fsItems.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DFC79A] bg-white p-3.5">
                  <div className="font-bold text-[#7B1113]">Vị trí bài trí đắc địa:</div>
                  <p className="mt-1 text-[#2E1A11]">{fsItems.placement}</p>
                  <div className="mt-2 font-bold text-[#991B1B]">Điều nên tránh:</div>
                  <ul className="mt-1 list-disc pl-5 text-[#5C1A1B]">
                    {fsItems.avoid.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== TAB 5: THỌ MAI LỄ ==================== */}
        {activeTab === "thomai" && (
          <div className="space-y-3.5">
            {/* Card 1: Phép Tắc Lạy & Vái Chuẩn Thọ Mai Gia Lễ (matching Screenshot 5) */}
            <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3">
              <div>
                <h2 className="font-serif-vn text-[18px] font-bold text-[#7B1113]">
                  1. Phép Tắc Lạy &amp; Vái Chuẩn «Thọ Mai Gia Lễ»
                </h2>
                <p className="mt-1 text-[13.5px] text-[#5C3A21]">
                  Nhiều người trẻ lúng túng không biết khi nào lạy 2 lạy, 3 lạy hay 4 lạy. Dưới đây là quy tắc chuẩn mực nhất của người Việt:
                </p>
              </div>

              <div className="space-y-2.5 text-[13.5px] leading-relaxed">
                <div className="rounded-xl border-l-4 border-l-[#D97706] bg-[#FDF8EC] p-3.5">
                  <div className="font-bold text-[#8A4A05]">• Lễ Phật (Tam Bảo): 3 Lạy</div>
                  <p className="mt-0.5 text-[#3A2216]">
                    Tượng trưng cho Phật – Pháp – Tăng, chắp tay hình búp sen trước ngực.
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-l-[#8B1A1C] bg-[#FDF5F5] p-3.5">
                  <div className="font-bold text-[#7B1113]">
                    • Cúng Thần Linh, Thổ Công &amp; Gia Tiên Đã Khuất: 4 Lạy – 3 Vái
                  </div>
                  <p className="mt-0.5 text-[#3A2216]">
                    Bốn phương trời đất âm dương giao hòa: Trước khi khấn vái 3 vái, đọc xong văn khấn lễ 4 lạy rồi vái 3 vái.
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-l-[#15803D] bg-[#F2FBF5] p-3.5">
                  <div className="font-bold text-[#166534]">
                    • Mừng Thọ Ông Bà Cha Mẹ / Cưới Hỏi Lễ Người Sống / Người Mới Mất Chưa Hạ Huyệt: 2 Lạy
                  </div>
                  <p className="mt-0.5 text-[#1E3A2A]">
                    Người còn tại thế (hoặc linh cữu còn tại nhà coi như người sống) chỉ lạy 2 lạy (Lưỡng nghi Âm Dương).
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5C98B] bg-[#FFFBEB] p-3.5">
                  <div className="font-bold text-[#8A4A05]">
                    • Quy tắc Bày Bàn Thờ «Đông Bình – Tây Quả» &amp; «Nam Tả – Nữ Hữu»:
                  </div>
                  <p className="mt-0.5 text-[#3A2216]">
                    Nhìn từ bàn thờ ra ngoài cửa: Bên trái (hướng Đông) đặt bình hoa tươi; bên phải (hướng Tây) đặt mâm ngũ quả. Khi chắp tay hành lễ: Nam tay trái đặt ngoài tay phải; Nữ tay phải đặt ngoài tay trái.
                  </p>
                </div>
              </div>
            </section>

            {/* Card 2: Tra Cứu Cung Hiếu Sự & Các Mốc Giỗ Chạp (matching Screenshot 5) */}
            <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3.5">
              <div>
                <h2 className="font-serif-vn text-[18px] font-bold text-[#7B1113]">
                  2. Tra Cứu Cung Hiếu Sự &amp; Các Mốc Giỗ Chạp («Thọ Mai Gia Lễ»)
                </h2>
                <p className="mt-1 text-[13.5px] text-[#5C3A21]">
                  Tính cung Nhập Mộ – Thiên Di – Trùng Tang (Nam khởi cung Dần thuận hành, Nữ khởi cung Thân nghịch hành) và các mốc Tuần Thất / Giỗ Tiểu Tường / Đại Tường:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#EAD9B7] bg-[#FAF4E8] p-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Tuổi âm lịch (Tuổi thọ):
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={125}
                    value={tmAge}
                    onChange={(e) => setTmAge(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-[#DFC79A] bg-white px-3.5 py-2.5 text-[14px] font-bold text-[#2E1A11]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Giới tính:
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerState({
                        open: true,
                        title: "Chọn Giới Tính (Phép Khởi Cung)",
                        selectedKey: tmGender,
                        options: [
                          {
                            key: "MALE",
                            label: "Ông / Cụ Ông (Khởi Dần thuận)",
                            subtitle: "Nam khởi tại cung Dần, đếm thuận chiều kim đồng hồ",
                          },
                          {
                            key: "FEMALE",
                            label: "Bà / Cụ Bà (Khởi Thân nghịch)",
                            subtitle: "Nữ khởi tại cung Thân, đếm ngược chiều kim đồng hồ",
                          },
                        ],
                        onSelect: (v) => setTmGender(v as "MALE" | "FEMALE"),
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11]"
                  >
                    <span className="truncate">
                      {tmGender === "MALE"
                        ? "Ông / Cụ Ông (Khởi Dần thuận)"
                        : "Bà / Cụ Bà (Khởi Thân nghịch)"}
                    </span>
                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Tháng mất (Âm lịch):
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerState({
                        open: true,
                        title: "Chọn Tháng Mất (Âm Lịch)",
                        selectedKey: String(tmLunarMonth),
                        options: Array.from({ length: 12 }, (_, i) => ({
                          key: String(i + 1),
                          label: `Tháng ${i + 1} Âm lịch`,
                        })),
                        onSelect: (v) => setTmLunarMonth(Number(v)),
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11]"
                  >
                    <span>Tháng {tmLunarMonth} Âm lịch</span>
                    <ChevronDown className="h-4 w-4 text-[#7B1113]" />
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-[12.5px] font-bold text-[#5C3317]">
                    Ngày mất (Âm lịch) &amp; Giờ:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPickerState({
                          open: true,
                          title: "Chọn Ngày Mất (Âm Lịch)",
                          selectedKey: String(tmLunarDay),
                          options: Array.from({ length: 30 }, (_, i) => ({
                            key: String(i + 1),
                            label: `Ngày ${i + 1}`,
                            badge: i + 1 === 1 ? "Mùng 1" : i + 1 === 15 ? "Rằm" : undefined,
                          })),
                          onSelect: (v) => setTmLunarDay(Number(v)),
                        })
                      }
                      className="flex items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3 py-2.5 text-[13.5px] font-bold text-[#2E1A11]"
                    >
                      <span>Ngày {tmLunarDay}</span>
                      <ChevronDown className="h-4 w-4 text-[#7B1113]" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setPickerState({
                          open: true,
                          title: "Chọn Giờ Mất (12 Canh Giờ)",
                          selectedKey: String(tmHourIdx),
                          options: HOUR_CHI_LIST.map((h) => ({
                            key: String(h.idx),
                            label: h.name,
                            subtitle: h.range,
                          })),
                          onSelect: (v) => setTmHourIdx(Number(v)),
                        })
                      }
                      className="flex items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3 py-2.5 text-[13.5px] font-bold text-[#2E1A11]"
                    >
                      <span>{HOUR_CHI_LIST[tmHourIdx].name}</span>
                      <ChevronDown className="h-4 w-4 text-[#7B1113]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Result Box */}
              {tmResult && (
                <div className="space-y-3">
                  <div
                    className={`rounded-2xl border-2 p-4 text-[13.5px] leading-relaxed ${
                      tmResult.cungStatus.level === "GOOD"
                        ? "border-[#2E7D32] bg-[#F1FBF3] text-[#14532D]"
                        : tmResult.cungStatus.level === "NEUTRAL"
                        ? "border-[#D97706] bg-[#FFFBEB] text-[#78350F]"
                        : "border-[#B91C1C] bg-[#FFF5F5] text-[#7F1D1D]"
                    }`}
                  >
                    <div className="text-[15px] font-extrabold">
                      ✦ {tmResult.cungStatus.title}
                    </div>
                    <p className="mt-1.5">{tmResult.cungStatus.advice}</p>
                  </div>

                  {/* 4-Step Cung Breakdown */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {tmResult.breakdown.map((b) => (
                      <div
                        key={b.step}
                        className="rounded-xl border border-[#E5D2AA] bg-[#FFFDF9] p-2.5 text-center"
                      >
                        <div className="text-[11px] font-bold text-[#6B4E35]">{b.step}</div>
                        <div className="mt-0.5 text-[13px] font-extrabold text-[#2E1A11]">
                          {b.value} → Cung {b.chi}
                        </div>
                        <div
                          className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                            b.type === "NHAP_MO"
                              ? "bg-[#DCFCE7] text-[#166534]"
                              : b.type === "THIEN_DI"
                              ? "bg-[#FEF3C7] text-[#92400E]"
                              : "bg-[#FEE2E2] text-[#991B1B]"
                          }`}
                        >
                          {b.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Lịch Tuần Thất & Mốc Giỗ Chạp */}
                  <div className="rounded-xl border border-[#E4D1AA] bg-[#FAF4E8] p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-[#7B1113]">
                        ✦ Lịch Tuần Thất (49 Ngày), 100 Ngày &amp; Giỗ Chạp
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="font-semibold text-[#5C3317]">Ngày mất DL:</span>
                        <input
                          type="date"
                          value={tmDeathDate}
                          onChange={(e) => setTmDeathDate(e.target.value)}
                          className="rounded-lg border border-[#DFC79A] bg-white px-2 py-1 font-bold text-[#2E1A11]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {tmResult.milestones.map((m) => (
                        <div
                          key={m.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#E6D5B4] bg-white px-3 py-2 text-[13px]"
                        >
                          <div>
                            <div className="font-bold text-[#2E1A11]">{m.name}</div>
                            {m.note && <div className="text-[11.5px] text-[#6B4E35]">{m.note}</div>}
                          </div>
                          <span className="shrink-0 font-extrabold text-[#7B1113]">{m.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================== TAB 6: 799 MẸO VẶT ==================== */}
        {activeTab === "meovat" && (
          <div className="space-y-3.5">
            <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-vn text-[18px] font-bold text-[#7B1113]">
                  Cẩm Nang Mẹo Vặt Gia Đình &amp; Dân Gian
                </h2>
                <span className="shrink-0 rounded-lg border border-[#7B1113] bg-[#FFF5F5] px-2.5 py-1 text-[11px] font-extrabold text-[#7B1113]">
                  {allTips.length} MỤC
                </span>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#8C6D46]" />
                <input
                  type="text"
                  value={tipSearch}
                  onChange={(e) => setTipSearch(e.target.value)}
                  placeholder="Tìm kiếm mẹo vặt (VD: cháo, tẩy vết bẩn, gừng, hoa...)"
                  className="w-full rounded-xl border border-[#DFC79A] bg-white py-2.5 pl-10 pr-3.5 text-[13.5px] text-[#2E1A11] focus:border-[#7B1113] focus:outline-none"
                />
              </div>

              {/* Chuyên mục selector */}
              <button
                type="button"
                onClick={() =>
                  setPickerState({
                    open: true,
                    title: "Chọn Chuyên Mục Mẹo Vặt",
                    selectedKey: tipCategory,
                    options: [
                      { key: "ALL", label: "Chuyên mục: Tất cả", badge: `${allTips.length}` },
                      ...tipCategories.map((cat) => ({
                        key: cat,
                        label: cat,
                        badge: `${allTips.filter((t) => t.category === cat).length}`,
                      })),
                    ],
                    onSelect: (v) => setTipCategory(v),
                  })
                }
                className="flex w-full items-center justify-between rounded-xl border border-[#DFC79A] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11]"
              >
                <span>Chuyên mục: {tipCategory === "ALL" ? "Tất cả" : tipCategory}</span>
                <ChevronDown className="h-4 w-4 text-[#7B1113]" />
              </button>

              {/* Tip selector */}
              {filteredTips.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setPickerState({
                      open: true,
                      title: `Chọn Mẹo Vặt (${filteredTips.length} mục)`,
                      searchable: true,
                      searchPlaceholder: "Tìm mẹo vặt (VD: thịt xào, luộc gà, cắm hoa, tẩy vết bẩn...)",
                      quickFilters: [
                        { key: "ALL", label: "Tất cả" },
                        ...tipCategories.map((cat) => ({ key: cat, label: cat })),
                      ],
                      selectedKey: activeTip?.id || "",
                      options: filteredTips.map((t) => ({
                        key: t.id,
                        label: `• ${t.title}`,
                        subtitle: t.category,
                        group: t.category,
                      })),
                      onSelect: (v) => setActiveTipId(v),
                    })
                  }
                  className="flex w-full items-center justify-between rounded-xl border-2 border-[#7B1113] bg-white px-3.5 py-2.5 text-left text-[14px] font-bold text-[#2E1A11]"
                >
                  <span className="truncate">• {activeTip?.title}</span>
                  <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-[#7B1113]" />
                </button>
              )}

              {/* Active Tip Card (matching Screenshot 6) */}
              {activeTip ? (
                <article className="rounded-xl border border-[#C99B63] bg-[#FFFDF9] p-4 space-y-1.5">
                  <div className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#8C4A0B]">
                    [{activeTip.category.toUpperCase()}]
                  </div>
                  <h3 className="font-serif-vn text-[16px] font-bold text-[#7B1113]">
                    ✦ {activeTip.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#2E1A11]">{activeTip.content}</p>
                </article>
              ) : (
                <div className="rounded-xl border border-[#EAD9B7] bg-[#FAF4E8] p-5 text-center text-sm text-[#6B4E35]">
                  Không tìm thấy mẹo vặt khớp từ khóa.
                </div>
              )}
            </section>

            {/* Quick Browse List of Matching Tips (Clean, NO Shopee ads) */}
            {filteredTips.length > 1 && (
              <section className="rounded-2xl border border-[#E4D1AA] bg-[#FFFDF8] p-4 shadow-sm space-y-2.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#7B1113]">
                  <Sparkles className="h-4 w-4" />
                  Khám phá nhanh các mẹo vặt hữu ích khác ({filteredTips.length} mục)
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {filteredTips.map((t) => {
                    const isActive = activeTip?.id === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTipId(t.id)}
                        className={`flex flex-col rounded-xl border p-3 text-left transition ${
                          isActive
                            ? "border-[#7B1113] bg-[#FDF5E4]"
                            : "border-[#EAD9B7] bg-white hover:bg-[#FAF4E8]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase text-[#9A5B13]">
                            {t.category}
                          </span>
                          {isActive && <Check className="h-3.5 w-3.5 text-[#7B1113]" />}
                        </div>
                        <div className="mt-1 text-[13.5px] font-bold text-[#2E1A11] line-clamp-2">
                          {t.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Dedicated Sớ Khấn Picker Modal with Quick-Filter Chips (matching reference screenshot) */}
      {showSoPicker && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]"
          onClick={() => setShowSoPicker(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[86vh] w-full max-w-[460px] flex-col overflow-hidden rounded-[18px] border-2 border-[#8B1E1E] bg-[#FFFDF7] shadow-2xl"
            style={{
              outline: "1.5px solid rgba(217, 119, 6, 0.78)",
              outlineOffset: "-4px",
            }}
          >
            {/* Top Crimson Header */}
            <div
              className="flex shrink-0 items-center justify-between gap-2 px-3.5 py-2.5 text-[#FEF08A]"
              style={{
                background: "linear-gradient(90deg, #6D1212 0%, #8B1E1E 50%, #6D1212 100%)",
                borderBottom: "2px solid #D97706",
              }}
            >
              <div className="flex items-center gap-2 font-serif-vn text-[15px] font-bold leading-snug">
                <span className="text-[#FACC15]">❖</span>
                <span>Chọn Bài Văn Khấn Cổ Truyền (Tự Điền Tên &amp; Ngày)</span>
              </div>
              <button
                type="button"
                onClick={() => setShowSoPicker(false)}
                className="shrink-0 rounded-xl border border-[#D97706]/80 bg-[#5C0E0F]/80 px-3 py-1.5 text-[12.5px] font-bold text-[#FEF08A] hover:bg-[#4A0B0C]"
              >
                ← Đóng
              </button>
            </div>

            {/* Search + Quick-Filter Chips */}
            <div className="shrink-0 space-y-2.5 border-b border-[#EAD9B7] bg-[#FDF7E8] p-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8C6D46]" />
                <input
                  type="text"
                  value={soPickerSearch}
                  onChange={(e) => setSoPickerSearch(e.target.value)}
                  placeholder="Tìm bài khấn (VD: cúng xe, mua đất, xuất hành, nhậm chức...)"
                  className="w-full rounded-xl border border-[#DFC79A] bg-white py-2 pl-9 pr-3 text-[13px] text-[#2E1A11] focus:border-[#7B1113] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[12px] font-bold text-[#6B4E35]">Chọn nhanh:</span>
                {SO_QUICK_GROUPS.map((grp) => {
                  const active = soPickerGroup === grp;
                  return (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setSoPickerGroup(grp)}
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold transition ${
                        active
                          ? "bg-[#7B1113] text-white shadow-sm"
                          : "border border-[#DFC79A] bg-white text-[#4A2511] hover:bg-[#FAF0D8]"
                      }`}
                    >
                      {grp}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Options List */}
            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              <div className="px-1 text-[11.5px] font-semibold text-[#7A5B3A]">
                Hiển thị {filteredSoCatalog.length} / {ALL_SO_KHAN_CATALOG.length} bài văn khấn chuẩn cổ truyền
              </div>
              {filteredSoCatalog.map((item) => {
                const isSelected = item.id === soTemplateId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSoTemplateId(item.id);
                      setShowSoPicker(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition ${
                      isSelected
                        ? "border-[#D97706] bg-gradient-to-r from-[#8E1619] to-[#730F12] text-white shadow-md"
                        : "border-[#E3D1AE] bg-white text-[#2E1A11] hover:border-[#C79A52] hover:bg-[#FFFBF2]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                          isSelected
                            ? "border-[#FDE047] bg-[#FACC15] text-[#7B1113]"
                            : "border-[#B47D3B] bg-white text-transparent"
                        }`}
                      >
                        ✦
                      </span>
                      <div>
                        <div className="text-[13.5px] font-bold leading-snug">{item.title}</div>
                        <div
                          className={`mt-0.5 text-[11.5px] ${
                            isSelected ? "text-[#FDE68A]" : "text-[#7A5B3A]"
                          }`}
                        >
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="shrink-0 rounded-full border border-[#FACC15]/70 bg-[#5E0B0D]/70 px-2.5 py-0.5 text-[11px] font-bold text-[#FEF08A]">
                        Đang chọn
                      </span>
                    )}
                  </button>
                );
              })}

              {filteredSoCatalog.length === 0 && (
                <div className="rounded-xl border border-[#EAD9B7] bg-[#FAF4E8] p-5 text-center text-xs text-[#6B4E35]">
                  Không tìm thấy bài văn khấn phù hợp. Hãy thử từ khóa khác hoặc chọn «Tất cả».
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Unified Traditional Picker Modal */}
      <TraditionalPickerModal
        open={pickerState.open}
        title={pickerState.title}
        options={pickerState.options}
        selectedKey={pickerState.selectedKey}
        searchable={pickerState.searchable}
        searchPlaceholder={pickerState.searchPlaceholder}
        quickFilters={pickerState.quickFilters}
        onClose={() => setPickerState((s) => ({ ...s, open: false }))}
        onSelect={(val) => {
          pickerState.onSelect(val);
          setPickerState((s) => ({ ...s, open: false }));
        }}
      />

      {/* Unified Lunar Date Picker Modal */}
      <LunarDatePickerModal
        open={showDatePicker}
        initialDate={selectedDate}
        title="CHỌN NGÀY HÀNH LỄ (ÂM / DƯƠNG)"
        onClose={() => setShowDatePicker(false)}
        onConfirm={(iso) => {
          setSelectedDate(iso);
          setShowDatePicker(false);
        }}
      />
    </AppShell>
  );
}
