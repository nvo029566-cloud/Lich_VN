"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Circle,
  FolderOpen,
  LayoutGrid,
  List,
  PlusCircle,
  RefreshCw,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { apiFetch, FullDayCalendarInfo } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import {
  GoogleCalendarIcon,
  GoogleCalendarSyncModal,
} from "@/components/GoogleCalendarSyncModal";
import { LunarDatePickerModal } from "@/components/LunarDatePickerModal";
import {
  TraditionalPickerModal,
  LUNAR_MONTH_NAMES,
  buildDayOptions,
  buildLunarMonthOptions,
} from "@/components/TraditionalPickerModal";

interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: string;
  dateType: "SOLAR" | "LUNAR";
  solarDate: string;
  lunarDay: number | null;
  lunarMonth: number | null;
  isRecurring: boolean;
  priority: "LOW" | "NORMAL" | "HIGH";
  completed: boolean;
}

type ViewMode = "upcoming" | "grid" | "calendar" | "grouped";

const QUICK_CHIPS = [
  {
    label: "+ Đóng tiền điện / nước",
    title: "Đóng tiền điện / nước",
    category: "Hóa đơn",
    priority: "HIGH" as const,
    icon: "🧾",
    tone: "amber",
    isRecurring: true,
    dateType: "SOLAR" as const,
  },
  {
    label: "+ Tiền thuê nhà / mặt bằng",
    title: "Tiền thuê nhà / mặt bằng",
    category: "Hóa đơn",
    priority: "HIGH" as const,
    icon: "🏠",
    tone: "amber",
    isRecurring: true,
    dateType: "SOLAR" as const,
  },
  {
    label: "+ Đóng lãi / Thẻ tín dụng",
    title: "Đóng lãi / Thẻ tín dụng",
    category: "Tài chính",
    priority: "HIGH" as const,
    icon: "💳",
    tone: "amber",
    isRecurring: true,
    dateType: "SOLAR" as const,
  },
  {
    label: "+ Sinh nhật người thân",
    title: "Sinh nhật người thân",
    category: "Sinh nhật",
    priority: "NORMAL" as const,
    icon: "🎂",
    tone: "pink",
    isRecurring: true,
    dateType: "SOLAR" as const,
  },
  {
    label: "+ Kỷ niệm ngày cưới",
    title: "Kỷ niệm ngày cưới",
    category: "Kỷ niệm",
    priority: "NORMAL" as const,
    icon: "💐",
    tone: "pink",
    isRecurring: true,
    dateType: "SOLAR" as const,
  },
  {
    label: "+ Cúng Rằm / Mùng 1 ÂL",
    title: "Cúng Rằm / Mùng 1 Âm lịch",
    category: "Gia lễ",
    priority: "HIGH" as const,
    icon: "🏮",
    tone: "crimson",
    isRecurring: true,
    dateType: "LUNAR" as const,
  },
];

const SMART_CATEGORIES = [
  { id: "Hóa đơn", label: "Hóa đơn", icon: "🧾", iconBg: "bg-[#FEF3C7] border-[#F59E0B]/50" },
  { id: "Kỷ niệm", label: "Kỷ niệm", icon: "🎂", iconBg: "bg-[#FCE7F3] border-[#F472B6]/50" },
  { id: "Công việc", label: "Công việc", icon: "📋", iconBg: "bg-[#CCFBF1] border-[#14B8A6]/50" },
  { id: "Gia đình", label: "Gia đình", icon: "💙", iconBg: "bg-[#DBEAFE] border-[#60A5FA]/50" },
  { id: "Tâm linh", label: "Tâm linh", icon: "🪷", iconBg: "bg-[#F3E8FF] border-[#A855F7]/50" },
  { id: "Cá nhân", label: "Cá nhân", icon: "📒", iconBg: "bg-[#FAF1DE] border-[#C28E3A]/60" },
];

const REPEAT_CYCLES = [
  { id: "once", label: "Một lần duy nhất", recurring: false },
  { id: "monthly", label: "Hàng tháng (lặp lại mỗi tháng)", recurring: true },
  { id: "yearly", label: "Hàng năm (Sinh nhật / Giỗ chạp / Kỷ niệm)", recurring: true },
  { id: "weekly", label: "Hàng tuần", recurring: true },
];

const REMINDER_LEADS = [
  { id: "same", label: "Đúng ngày" },
  { id: "1d", label: "Trước 1 ngày" },
  { id: "3d", label: "Trước 3 ngày" },
  { id: "7d", label: "Trước 7 ngày" },
];

interface CategoryFieldSpec {
  key: string;
  label: string;
  placeholder: string;
}

const CATEGORY_DETAIL_SPECS: Record<
  string,
  {
    titlePlaceholder: string;
    defaultCycle?: string;
    defaultDateType?: "SOLAR" | "LUNAR";
    fields: CategoryFieldSpec[];
  }
> = {
  "Hóa đơn": {
    titlePlaceholder: "VD: Đóng tiền điện tháng 12, Tiền thuê nhà, Đóng lãi NH...",
    defaultCycle: "monthly",
    defaultDateType: "SOLAR",
    fields: [
      { key: "amount", label: "Số tiền dự kiến", placeholder: "VD: 1.500.000 đ" },
      { key: "code", label: "Mã khách hàng / Hợp đồng", placeholder: "VD: PE0100123456" },
      { key: "provider", label: "Đơn vị / STK thanh toán", placeholder: "VD: EVN / Vietcombank..." },
    ],
  },
  "Kỷ niệm": {
    titlePlaceholder: "VD: Sinh nhật mẹ, Kỷ niệm 5 năm ngày cưới...",
    defaultCycle: "yearly",
    fields: [
      { key: "occasion", label: "Dịp kỷ niệm gì", placeholder: "VD: Sinh nhật lần thứ 60, Ngày cưới..." },
      { key: "person", label: "Người liên quan", placeholder: "VD: Vợ/Chồng, Mẹ, Con gái..." },
      { key: "gift", label: "Quà tặng / Địa điểm tổ chức", placeholder: "VD: Bó hoa tươi, đặt bàn nhà hàng..." },
    ],
  },
  "Công việc": {
    titlePlaceholder: "VD: Họp giao ban, Nộp báo cáo tháng, Ký hợp đồng...",
    fields: [
      { key: "project", label: "Dự án / Hạng mục", placeholder: "VD: Báo cáo doanh số quý 4..." },
      { key: "partner", label: "Đối tác / Người phụ trách", placeholder: "VD: Anh Minh, Phòng Kinh doanh..." },
      { key: "location", label: "Địa điểm / Link họp", placeholder: "VD: Phòng họp tầng 3 / Google Meet" },
    ],
  },
  "Gia đình": {
    titlePlaceholder: "VD: Đưa bố mẹ đi khám sức khỏe, Họp phụ huynh...",
    fields: [
      { key: "member", label: "Thành viên gia đình", placeholder: "VD: Bố mẹ, Bé Bi, Cả nhà..." },
      { key: "prepare", label: "Việc cần chuẩn bị", placeholder: "VD: Sổ khám bệnh, BHYT, đồ dùng..." },
      { key: "place", label: "Địa điểm", placeholder: "VD: Bệnh viện, Trường học, Nhà nội..." },
    ],
  },
  "Tâm linh": {
    titlePlaceholder: "VD: Cúng Rằm tháng Giêng, Giỗ ông nội, Lễ chùa đầu tháng...",
    defaultCycle: "monthly",
    defaultDateType: "LUNAR",
    fields: [
      { key: "ritual", label: "Nghi lễ / Dịp cúng", placeholder: "VD: Cúng Rằm, Mùng 1, Giỗ chạp..." },
      { key: "offerings", label: "Lễ vật cần sắm", placeholder: "VD: Hương hoa, trầu cau, mâm ngũ quả..." },
      { key: "temple", label: "Địa điểm hành lễ", placeholder: "VD: Ban thờ gia tiên / Chùa..." },
    ],
  },
  "Cá nhân": {
    titlePlaceholder: "VD: Khám răng định kỳ, Gia hạn bằng lái, Đọc sách...",
    fields: [
      { key: "goal", label: "Mục tiêu / Lĩnh vực", placeholder: "VD: Sức khỏe, Học tập, Tài chính..." },
      { key: "checklist", label: "Đồ cần mang / Lưu ý", placeholder: "VD: CCCD, giấy tờ, dụng cụ..." },
    ],
  },
  "Google Lịch": {
    titlePlaceholder: "VD: Sự kiện công ty, Ngày lễ quan trọng...",
    fields: [
      { key: "event", label: "Loại sự kiện / Ngày lễ", placeholder: "VD: Hội thảo, Ngày lễ cơ quan..." },
      { key: "location", label: "Địa điểm / Đường dẫn", placeholder: "VD: Hà Nội / Online" },
    ],
  },
};

const REMINDER_TIMES = [
  "07:30 sáng (Khuyên dùng)",
  "08:00 sáng",
  "09:00 sáng",
  "12:00 trưa",
  "18:00 chiều",
  "20:00 tối",
];

function fmtDmy(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function NotesView() {
  const { selectedDate } = useApp();
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [stats, setStats] = useState({ total: 0, urgentCount: 0, upcoming7Count: 0 });
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("upcoming");

  // Modals
  const [showForm, setShowForm] = useState(false);
  const [gcalOpen, setGcalOpen] = useState(false);

  // Create Note form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Cá nhân");
  const [dateType, setDateType] = useState<"SOLAR" | "LUNAR">("SOLAR");
  const [solarDate, setSolarDate] = useState(() => selectedDate || new Date().toISOString().slice(0, 10));
  const [lunarDay, setLunarDay] = useState(7);
  const [lunarMonth, setLunarMonth] = useState(11);
  const [repeatCycle, setRepeatCycle] = useState("once");
  const [pinned, setPinned] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [notifyLeads, setNotifyLeads] = useState<string[]>(["same", "1d"]);
  const [notifyTime, setNotifyTime] = useState(REMINDER_TIMES[0]);
  const [syncToGcalAfterSave, setSyncToGcalAfterSave] = useState(false);
  const [selectedDayLunarLabel, setSelectedDayLunarLabel] = useState("");
  const [catDetails, setCatDetails] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  // Rich Traditional Pickers inside Add Note Modal
  const [solarModalOpen, setSolarModalOpen] = useState(false);
  const [subPicker, setSubPicker] = useState<"lunar-day" | "lunar-month" | "cycle" | "time" | null>(
    null
  );

  const lunarDayOptions = useMemo(() => buildDayOptions("lunar"), []);
  const currentYearForPicker = Number(solarDate?.split("-")[0]) || new Date().getFullYear();
  const lunarMonthOptions = useMemo(
    () => buildLunarMonthOptions(currentYearForPicker, false),
    [currentYearForPicker]
  );
  const cycleOptions = useMemo(
    () =>
      REPEAT_CYCLES.map((c) => ({
        key: c.id,
        label: c.label,
        subtitle: c.recurring ? "Tự động nhắc định kỳ theo lịch đã chọn" : "Nhắc một lần vào đúng ngày",
      })),
    []
  );
  const timeOptions = useMemo(
    () =>
      REMINDER_TIMES.map((t) => ({
        key: t,
        label: t,
        subtitle: "Giờ gửi nhắc lịch trong ngày",
      })),
    []
  );

  // Keep live Lunar subtitle in sync when modal is open or solarDate changes
  useEffect(() => {
    if (!showForm) return;
    let active = true;
    apiFetch<FullDayCalendarInfo>(`/calendar/day?date=${solarDate}`)
      .then((res) => {
        if (!active) return;
        const pad = (n: number) => String(n).padStart(2, "0");
        setSelectedDayLunarLabel(`${pad(res.lunar.day)}/${pad(res.lunar.month)}`);
        setLunarDay(res.lunar.day);
        setLunarMonth(res.lunar.month);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [showForm, solarDate]);

  const toggleLead = (id: string) => {
    setNotifyLeads((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ notes: NoteItem[]; stats: typeof stats }>("/notes");
      setNotes(res.notes);
      setStats(res.stats);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const handleSelectSmartCategory = (catId: string) => {
    setCategory(catId);
    setCatDetails({});
    const spec = CATEGORY_DETAIL_SPECS[catId];
    if (spec?.defaultCycle && repeatCycle === "once") {
      setRepeatCycle(spec.defaultCycle);
    }
    if (spec?.defaultDateType) {
      setDateType(spec.defaultDateType);
    }
  };

  const openNewNoteModal = (prefill?: Partial<(typeof QUICK_CHIPS)[number]>) => {
    setTitle(prefill?.title || "");
    setContent("");
    setCatDetails({});
    setCategory(prefill?.category || "Cá nhân");
    setPinned(prefill?.priority === "HIGH");
    setDateType(prefill?.dateType || "SOLAR");
    setRepeatCycle(prefill?.isRecurring ? "monthly" : "once");
    setNotifyEnabled(true);
    setNotifyLeads(["same", "1d"]);
    setNotifyTime(REMINDER_TIMES[0]);
    setSyncToGcalAfterSave(false);
    setSolarDate(selectedDate || new Date().toISOString().slice(0, 10));
    setShowForm(true);
  };

  const applyQuickFillInsideModal = (chip: (typeof QUICK_CHIPS)[number]) => {
    setTitle(chip.title);
    const mappedCat =
      chip.category === "Tài chính"
        ? "Hóa đơn"
        : chip.category === "Sinh nhật"
        ? "Kỷ niệm"
        : chip.category === "Gia lễ"
        ? "Tâm linh"
        : chip.category;
    setCategory(mappedCat);
    setCatDetails({});
    setDateType(chip.dateType);
    setRepeatCycle(chip.isRecurring ? "monthly" : "once");
    if (chip.priority === "HIGH") setPinned(true);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const cycleObj = REPEAT_CYCLES.find((c) => c.id === repeatCycle);
      const isRecurring = Boolean(cycleObj?.recurring);
      const spec = CATEGORY_DETAIL_SPECS[category];
      const detailParts = (spec?.fields || [])
        .map((f) => {
          const val = (catDetails[f.key] || "").trim();
          return val ? `${f.label}: ${val}` : "";
        })
        .filter(Boolean);
      const notifyNote = notifyEnabled
        ? `Nhắc lúc ${notifyTime} (${notifyLeads
            .map((id) => REMINDER_LEADS.find((l) => l.id === id)?.label)
            .filter(Boolean)
            .join(", ")})`
        : "";
      const finalContent = [...detailParts, content.trim(), notifyNote].filter(Boolean).join(" • ");

      const created = await apiFetch<{ note: NoteItem }>("/notes", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          content: finalContent,
          category,
          dateType,
          solarDate,
          lunarDay: dateType === "LUNAR" ? lunarDay : null,
          lunarMonth: dateType === "LUNAR" ? lunarMonth : null,
          isRecurring,
          priority: pinned ? "HIGH" : "NORMAL",
        }),
      });

      if (syncToGcalAfterSave) {
        const dt = (created.note?.solarDate || solarDate).replace(/-/g, "");
        const gcalLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          title.trim()
        )}&dates=${dt}/${dt}&details=${encodeURIComponent(finalContent || "Lịch Việt & Gia Lễ")}`;
        window.open(gcalLink, "_blank", "noopener,noreferrer");
      }

      setTitle("");
      setContent("");
      setShowForm(false);
      await loadNotes();
    } finally {
      setSaving(false);
    }
  };

  const toggleDone = async (n: NoteItem) => {
    await apiFetch(`/notes/${n.id}`, {
      method: "PUT",
      body: JSON.stringify({ completed: !n.completed }),
    });
    await loadNotes();
  };

  const removeNote = async (id: string) => {
    await apiFetch(`/notes/${id}`, { method: "DELETE" });
    await loadNotes();
  };

  const groupedByDate = useMemo(() => {
    const map = new Map<string, NoteItem[]>();
    for (const n of notes) {
      const list = map.get(n.solarDate) || [];
      list.push(n);
      map.set(n.solarDate, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [notes]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, NoteItem[]>();
    for (const n of notes) {
      const key = n.category || "Khác";
      const list = map.get(key) || [];
      list.push(n);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [notes]);

  const currentYear = Number(selectedDate?.split("-")[0]) || new Date().getFullYear();

  const renderNoteCard = (n: NoteItem, compact = false) => (
    <div
      key={n.id}
      className={`flex items-start justify-between gap-2.5 rounded-[12px] border p-3 transition ${
        n.completed
          ? "border-[#E5D3B3]/70 bg-[#FAF6EC]/70 opacity-70"
          : "border-[#DFC9A3] bg-[#FFFDF7] hover:border-[#C28E3A]"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <button
          type="button"
          onClick={() => toggleDone(n)}
          aria-label="Đánh dấu hoàn thành"
          className="mt-0.5 shrink-0 cursor-pointer text-[#8B1E1E]"
        >
          {n.completed ? (
            <CheckCircle2 className="h-4.5 w-4.5 text-[#15803D]" />
          ) : (
            <Circle className="h-4.5 w-4.5 text-[#C28E3A]" />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div
            className={`text-[13.5px] font-bold leading-snug ${
              n.completed ? "text-[#6E533E] line-through" : "text-[#1C130B]"
            }`}
          >
            {n.title}
          </div>
          {!compact && n.content && (
            <p className="mt-0.5 line-clamp-2 text-[12px] text-[#5C4028]">{n.content}</p>
          )}
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
            <span className="rounded-full border border-[#DFC9A3] bg-[#FAF3E3] px-2 py-0.5 text-[#7F1D1D]">
              📅 {fmtDmy(n.solarDate)}
              {n.dateType === "LUNAR" && n.lunarDay && n.lunarMonth
                ? ` (${n.lunarDay}/${n.lunarMonth} ÂL)`
                : ""}
            </span>
            <span className="rounded-full bg-[#F3E3C3] px-2 py-0.5 text-[#4A3525]">
              {n.category}
            </span>
            {n.priority === "HIGH" && (
              <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[#B91C1C]">Gấp</span>
            )}
            {n.isRecurring && (
              <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[#1D4ED8]">Định kỳ</span>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeNote(n.id)}
        aria-label="Xóa ghi chú"
        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#8B5E34] transition hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* 1. TOP SUMMARY & QUICK-CREATE CARD (Exact match to screenshot) */}
      <section
        className="rounded-[18px] p-4 shadow-[0_4px_16px_rgba(92,64,40,0.08)]"
        style={{
          background: "#FFFDF7",
          border: "1.5px solid rgba(194, 142, 58, 0.55)",
        }}
      >
        <h2 className="font-serif-vn text-[18px] font-bold leading-snug text-[#7F1D1D]">
          Sổ Ghi Chú &amp; Nhắc Lịch Âm Dương
        </h2>
        <p className="mt-0.5 text-[12px] font-medium text-[#6E533E]">
          Sinh nhật • Kỷ niệm • Đóng lãi &amp; Hóa đơn hàng tháng • Đồng bộ Google Lịch
        </p>

        {/* 3 KPI Boxes */}
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-[12px] border border-[#DFC9A3] bg-white px-2 py-2.5">
            <div className="font-serif-vn text-[20px] font-extrabold leading-none text-[#8B1E1E]">
              {stats.urgentCount}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#6E533E]">Hôm nay • Gấp</div>
          </div>

          <div className="rounded-[12px] border border-[#DFC9A3] bg-white px-2 py-2.5">
            <div className="font-serif-vn text-[20px] font-extrabold leading-none text-[#D97706]">
              {stats.upcoming7Count}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#6E533E]">7 ngày tới</div>
          </div>

          <div className="rounded-[12px] border border-[#D97706]/70 bg-[#FEF9E7] px-2 py-2.5">
            <div className="font-serif-vn text-[20px] font-extrabold leading-none text-[#4A1912]">
              {stats.total}
            </div>
            <div className="mt-1 text-[11px] font-bold text-[#4A1912]">Tổng ghi chú</div>
          </div>
        </div>

        {/* 2 Main Action Buttons */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openNewNoteModal()}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-gradient-to-b from-[#991B1B] to-[#7F1D1D] px-3 py-2.5 text-[13px] font-extrabold text-[#FEF3C7] shadow-sm transition hover:brightness-105"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Thêm Ghi Chú</span>
          </button>

          <button
            type="button"
            onClick={() => setGcalOpen(true)}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border-[1.5px] border-[#C28E3A] bg-[#FAF6EC] px-3 py-2.5 text-[13px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
          >
            <GoogleCalendarIcon className="h-4 w-4" />
            <span>Đồng bộ Google Lịch</span>
          </button>
        </div>

        {/* 1-Tap Horizontal Quick-Create Strip */}
        <div className="mt-3.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6E533E]">
            TẠO NHANH 1 CHẠM (VUỐT NGANG):
          </div>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {QUICK_CHIPS.map((chip) => {
              const toneClass =
                chip.tone === "pink"
                  ? "border-[#F9A8D4] bg-[#FDF2F8] text-[#9D174D] hover:bg-[#FCE7F3]"
                  : chip.tone === "crimson"
                  ? "border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]"
                  : "border-[#DFC9A3] bg-[#FFFBEB] text-[#78350F] hover:bg-[#FEF3C7]";
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => openNewNoteModal(chip)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-bold transition ${toneClass}`}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/85 text-[12px] shadow-2xs">
                    {chip.icon}
                  </span>
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 4-TAB VIEW SWITCHER CARD (Sắp Tới • Lưới Thẻ • Theo Lịch • Phân Nhóm) */}
      <section
        className="rounded-[16px] p-2 shadow-[0_3px_12px_rgba(92,64,40,0.06)]"
        style={{
          background: "#FFFDF7",
          border: "1.5px solid rgba(194, 142, 58, 0.48)",
        }}
      >
        <div className="grid grid-cols-4 gap-1 rounded-[12px] bg-[#EFE3CC] p-1">
          {[
            { id: "upcoming" as const, label: "Sắp Tới", Icon: List },
            { id: "grid" as const, label: "Lưới Thẻ", Icon: LayoutGrid },
            { id: "calendar" as const, label: "Theo Lịch", Icon: CalendarDays },
            { id: "grouped" as const, label: "Phân Nhóm", Icon: FolderOpen },
          ].map(({ id, label, Icon }) => {
            const active = viewMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setViewMode(id)}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] px-1 py-2 text-[11.5px] font-extrabold transition ${
                  active
                    ? "bg-[#8B1E1E] text-[#FEF3C7] shadow-sm"
                    : "text-[#4A3525] hover:bg-white/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. MAIN NOTES CONTENT / EMPTY STATE CARD */}
      <section
        className="rounded-[18px] p-4 shadow-[0_4px_16px_rgba(92,64,40,0.08)]"
        style={{
          background: "#FFFDF7",
          border: "1.5px solid rgba(194, 142, 58, 0.55)",
        }}
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-xs text-[#6E533E]">
            <RefreshCw className="mb-2 h-5 w-5 animate-spin text-[#8B1E1E]" />
            Đang tải sổ ghi chú...
          </div>
        ) : notes.length === 0 ? (
          /* Exact Empty State matching screenshot */
          <div className="flex flex-col items-center justify-center px-2 py-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#D97706]/80 bg-[#FEF9EC]">
              <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <rect
                  x="10"
                  y="9"
                  width="24"
                  height="29"
                  rx="4"
                  fill="#FFFDF7"
                  stroke="#8B1E1E"
                  strokeWidth="2.2"
                />
                <path
                  d="M16 6V12M22 6V12M28 6V12"
                  stroke="#8B1E1E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M15 19H27M15 24H25M15 29H21"
                  stroke="#C28E3A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="33" cy="34" r="8" fill="#8B1E1E" stroke="#FFFDF7" strokeWidth="2" />
                <path d="M33 30.5V37.5M29.5 34H36.5" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>

            <h3 className="mt-4 font-serif-vn text-[17px] font-bold text-[#7F1D1D]">
              Sổ Ghi Chú &amp; Nhắc Định Kỳ Đang Trống
            </h3>
            <p className="mt-1.5 max-w-md text-[12.5px] leading-relaxed text-[#6E533E]">
              Ghi lại ngày sinh nhật, kỷ niệm ngày cưới, lịch đóng tiền điện, thuê nhà, đóng lãi
              hàng tháng theo cả Dương lịch hoặc Âm lịch và đồng bộ 1 chạm sang Google Lịch.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => openNewNoteModal()}
                className="flex cursor-pointer items-center gap-1.5 rounded-[11px] bg-gradient-to-b from-[#991B1B] to-[#7F1D1D] px-4 py-2.5 text-[12.5px] font-extrabold text-[#FEF3C7] shadow-sm transition hover:brightness-105"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Tạo Ghi Chú Đầu Tiên</span>
              </button>
              <button
                type="button"
                onClick={() => setGcalOpen(true)}
                className="flex cursor-pointer items-center gap-1.5 rounded-[11px] border-[1.5px] border-[#C28E3A] bg-[#FAF6EC] px-4 py-2.5 text-[12.5px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
              >
                <GoogleCalendarIcon className="h-4 w-4" />
                <span>Đồng Bộ Ngày Lễ Từ Google Lịch</span>
              </button>
            </div>
          </div>
        ) : viewMode === "upcoming" ? (
          <div className="space-y-2">{notes.map((n) => renderNoteCard(n))}</div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {notes.map((n) => renderNoteCard(n, true))}
          </div>
        ) : viewMode === "calendar" ? (
          <div className="space-y-3.5">
            {groupedByDate.map(([dateKey, items]) => (
              <div key={dateKey}>
                <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#FAF1DE] px-3 py-1 text-[12px] font-extrabold text-[#7F1D1D]">
                  <span>📅 {fmtDmy(dateKey)}</span>
                  <span className="text-[#6E533E]">({items.length})</span>
                </div>
                <div className="space-y-2">{items.map((n) => renderNoteCard(n))}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3.5">
            {groupedByCategory.map(([cat, items]) => (
              <div key={cat}>
                <div className="mb-1.5 flex items-center justify-between border-b border-[#E5D3B3] pb-1">
                  <span className="font-serif-vn text-[14px] font-bold text-[#7F1D1D]">
                    📂 {cat}
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#8B1E1E]">
                    {items.length} mục
                  </span>
                </div>
                <div className="space-y-2">{items.map((n) => renderNoteCard(n))}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ADD NOTE & RECURRING REMINDER MODAL (Exact match to screenshot) */}
      {showForm && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[2px]"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={handleAdd}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-[20px] border-2 border-[#C28E3A] bg-[#FFFDF7] shadow-2xl"
          >
            {/* Header with dashed gold divider */}
            <div className="flex shrink-0 items-start justify-between gap-2.5 border-b border-dashed border-[#C28E3A]/85 bg-[#FFFBF2] px-4 py-3">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#C28E3A] bg-[#FAF1DE]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="3" width="16" height="18" rx="2.5" stroke="#8B1E1E" strokeWidth="1.8" fill="#FFFDF7" />
                    <path d="M8 8H16M8 12H16M8 16H13" stroke="#8B1E1E" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M13.5 3V8L15.5 6.8L17.5 8V3" fill="#B91C1C" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif-vn text-[16.5px] font-extrabold leading-tight text-[#7F1D1D]">
                    Thêm Ghi Chú &amp; Nhắc Định Kỳ
                  </h3>
                  <p className="mt-0.5 text-[12px] font-medium text-[#6E533E]">
                    Ngày chọn: {fmtDmy(solarDate)}
                    {selectedDayLunarLabel ? ` (ÂL: ${selectedDayLunarLabel})` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Đóng"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C28E3A]/80 bg-white text-[#6E533E] transition hover:bg-[#FAF3E3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-3 text-xs">
              {/* 1-Tap Quick-Fill Strip inside Modal */}
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6E533E]">
                  MẪU ĐIỀN NHANH 1 CHẠM:
                </div>
                <div className="mt-1.5 flex gap-2 overflow-x-auto pb-1.5">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip.title}
                      type="button"
                      onClick={() => applyQuickFillInsideModal(chip)}
                      className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#D97706]/80 bg-[#FFFBEB] px-3 py-1.5 text-[12px] font-bold text-[#78350F] transition hover:bg-[#FEF3C7]"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[12px] shadow-2xs">
                        {chip.icon}
                      </span>
                      <span>{chip.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 1. Smart Categories */}
              <div>
                <label className="mb-1.5 block text-[12.5px] font-extrabold text-[#4A1912]">
                  1. Phân nhóm thông minh:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {SMART_CATEGORIES.map((cat) => {
                    const active = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectSmartCategory(cat.id)}
                        className={`flex cursor-pointer items-center gap-2 rounded-[11px] border px-2.5 py-2 text-left text-[12px] font-bold transition ${
                          active
                            ? "border-[1.6px] border-[#5C3A21] bg-[#FAF1DE] text-[#1C130B] shadow-2xs"
                            : "border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF6EC]"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border text-[13px] ${cat.iconBg}`}
                        >
                          {cat.icon}
                        </span>
                        <span className="truncate">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectSmartCategory("Google Lịch")}
                  className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] border px-3 py-2 text-[12px] font-bold transition ${
                    category === "Google Lịch"
                      ? "border-[1.6px] border-[#8B1E1E] bg-[#FEF2F2] text-[#7F1D1D]"
                      : "border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF6EC]"
                  }`}
                >
                  <span>🗓️</span>
                  <span>Ngày Lễ &amp; Sự Kiện (Google Lịch)</span>
                </button>

                {/* Auto-generated Smart Detail Fields for the chosen Category */}
                {CATEGORY_DETAIL_SPECS[category] && (
                  <div className="mt-2.5 space-y-2 rounded-[12px] border border-[#DFC9A3] bg-[#FAF3E3]/70 p-2.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#8B1E1E]">
                      ✦ Thông tin chi tiết mẫu ({category}):
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {CATEGORY_DETAIL_SPECS[category].fields.map((field) => (
                        <div
                          key={field.key}
                          className={
                            CATEGORY_DETAIL_SPECS[category].fields.length === 3 &&
                            field.key === CATEGORY_DETAIL_SPECS[category].fields[2].key
                              ? "sm:col-span-2"
                              : ""
                          }
                        >
                          <label className="mb-0.5 block text-[11px] font-bold text-[#4A3525]">
                            {field.label}
                          </label>
                          <input
                            type="text"
                            value={catDetails[field.key] || ""}
                            onChange={(e) =>
                              setCatDetails((prev) => ({ ...prev, [field.key]: e.target.value }))
                            }
                            placeholder={field.placeholder}
                            className="w-full rounded-[9px] border border-[#C28E3A]/80 bg-white px-2.5 py-1.5 text-[12px] text-[#1C130B] outline-none focus:border-[#8B1E1E]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Title & Extra Notes */}
              <div className="space-y-2">
                <label className="block text-[12.5px] font-extrabold text-[#4A1912]">
                  2. Tên việc cần ghi nhớ / nhắc hẹn:
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    CATEGORY_DETAIL_SPECS[category]?.titlePlaceholder ||
                    "VD: Đóng tiền điện, Thuê nhà, Đóng lãi NH, Sinh nhật vợ..."
                  }
                  className="w-full rounded-[11px] border-[1.5px] border-[#C28E3A] bg-white px-3 py-2.5 text-[13px] font-medium text-[#1C130B] outline-none focus:border-[#8B1E1E]"
                />
                <textarea
                  rows={2}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Ghi chú thêm (mã khách hàng điện/nước, STK chuyển khoản, địa điểm...)"
                  className="w-full rounded-[11px] border border-[#DFC9A3] bg-white px-3 py-2 text-[12.5px] text-[#1C130B] outline-none focus:border-[#8B1E1E]"
                />
              </div>

              {/* 3. Repeat Cycle & Solar/Lunar Date Box (Uses Traditional Picker Modals) */}
              <div className="space-y-2.5 rounded-[14px] border border-[#C28E3A]/80 bg-white p-3">
                <label className="block text-[12.5px] font-extrabold text-[#4A1912]">
                  3. Chu kỳ nhắc lặp lại (Dương lịch hoặc Âm lịch):
                </label>
                <button
                  type="button"
                  onClick={() => setSubPicker("cycle")}
                  className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-[#FAF6EC] px-3 py-2 text-left text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]"
                >
                  <span className="truncate">
                    {REPEAT_CYCLES.find((c) => c.id === repeatCycle)?.label || "Một lần duy nhất"}
                  </span>
                  <span className="shrink-0 text-xs opacity-75">▾</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDateType("SOLAR")}
                    className={`cursor-pointer rounded-[10px] py-2 text-[12.5px] font-extrabold transition ${
                      dateType === "SOLAR"
                        ? "border-[1.6px] border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D]"
                        : "border border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF6EC]"
                    }`}
                  >
                    ☀️ Theo Dương Lịch
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateType("LUNAR")}
                    className={`cursor-pointer rounded-[10px] py-2 text-[12.5px] font-extrabold transition ${
                      dateType === "LUNAR"
                        ? "border-[1.6px] border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D]"
                        : "border border-[#DFC9A3] bg-white text-[#4A3525] hover:bg-[#FAF6EC]"
                    }`}
                  >
                    ☾ Theo Âm Lịch
                  </button>
                </div>

                {dateType === "SOLAR" ? (
                  <div className="flex items-center justify-between gap-2.5 pt-0.5">
                    <span className="shrink-0 text-[12.5px] font-bold text-[#4A3525]">
                      Chọn ngày Dương lịch:
                    </span>
                    <button
                      type="button"
                      onClick={() => setSolarModalOpen(true)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-3 py-2 text-[13px] font-extrabold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                    >
                      <span className="flex items-center gap-1.5">
                        <span>📅</span>
                        <span>{fmtDmy(solarDate)}</span>
                      </span>
                      <span className="text-xs opacity-75">▾</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <div>
                      <label className="mb-1 block text-[11.5px] font-bold text-[#4A3525]">
                        Ngày Âm lịch:
                      </label>
                      <button
                        type="button"
                        onClick={() => setSubPicker("lunar-day")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-3 py-2 text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                      >
                        <span>{lunarDay <= 10 ? `Mùng ${lunarDay}` : `Ngày ${lunarDay}`}</span>
                        <span className="text-xs opacity-75">▾</span>
                      </button>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11.5px] font-bold text-[#4A3525]">
                        Tháng Âm lịch:
                      </label>
                      <button
                        type="button"
                        onClick={() => setSubPicker("lunar-month")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#C28E3A] bg-white px-3 py-2 text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                      >
                        <span className="truncate">
                          {LUNAR_MONTH_NAMES[lunarMonth - 1] || `Tháng ${lunarMonth} ÂL`}
                        </span>
                        <span className="shrink-0 text-xs opacity-75">▾</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Notification & Pin & Instant Google Calendar Sync Box */}
              <div className="space-y-2.5 rounded-[14px] border border-[#E5D3B3] bg-[#FFFBF2] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#4A1912]">
                    <Bell className="h-4 w-4 text-[#B91C1C]" />
                    <span>Bật thông báo nhắc lịch</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPinned((v) => !v)}
                      className={`flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                        pinned
                          ? "border-[#D97706] bg-[#FEF3C7] text-[#92400E]"
                          : "border-[#CBD5E1] bg-white text-[#64748B]"
                      }`}
                    >
                      <Star className={`h-3 w-3 ${pinned ? "fill-[#D97706] text-[#D97706]" : ""}`} />
                      <span>Ghim</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotifyEnabled((v) => !v)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-extrabold text-white transition ${
                        notifyEnabled ? "bg-[#15803D]" : "bg-[#94A3B8]"
                      }`}
                    >
                      {notifyEnabled ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>

                {notifyEnabled && (
                  <>
                    <div className="flex flex-wrap gap-1.5">
                      {REMINDER_LEADS.map((lead) => {
                        const active = notifyLeads.includes(lead.id);
                        return (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => toggleLead(lead.id)}
                            className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11.5px] font-bold transition ${
                              active
                                ? "border-[#8B1E1E] bg-[#FEF3C7] text-[#7F1D1D]"
                                : "border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                            }`}
                          >
                            {active ? `✓ ${lead.label}` : lead.label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubPicker("time")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#DFC9A3] bg-white px-3 py-2 text-left text-[12.5px] font-bold text-[#1C130B] transition hover:bg-[#FEF3C7]/60"
                    >
                      <span>{notifyTime}</span>
                      <span className="text-xs opacity-75">▾</span>
                    </button>
                  </>
                )}

                <label className="flex cursor-pointer items-center gap-2 rounded-[10px] border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-[12px] font-bold text-[#1E3A8A]">
                  <input
                    type="checkbox"
                    checked={syncToGcalAfterSave}
                    onChange={(e) => setSyncToGcalAfterSave(e.target.checked)}
                    className="h-4 w-4 accent-[#1D4ED8]"
                  />
                  <GoogleCalendarIcon className="h-4 w-4 shrink-0" />
                  <span>Đồng bộ sang Google Lịch ngay sau khi lưu</span>
                </label>
              </div>
            </div>

            {/* Sticky Footer Buttons */}
            <div className="flex shrink-0 items-center gap-2.5 border-t border-[#E5D3B3] bg-[#FFFBF2] px-4 py-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 cursor-pointer rounded-[11px] border-[1.5px] border-[#C28E3A] bg-[#FAF3E3] py-2.5 text-[13px] font-extrabold text-[#7F1D1D] transition hover:bg-[#F3E3C3]"
              >
                Đóng
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex flex-[1.5] cursor-pointer items-center justify-center gap-1.5 rounded-[11px] bg-gradient-to-b from-[#991B1B] to-[#7F1D1D] py-2.5 text-[13px] font-extrabold text-[#FEF3C7] shadow-sm transition hover:brightness-105 disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{saving ? "Đang lưu..." : "Lưu Ghi Chú"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2-Way Google Calendar Sync Modal */}
      <GoogleCalendarSyncModal
        open={gcalOpen}
        year={currentYear}
        onClose={() => setGcalOpen(false)}
        onSynced={() => void loadNotes()}
      />

      {/* Rich Lunar/Solar Calendar Picker for Note Solar Date */}
      <LunarDatePickerModal
        open={solarModalOpen}
        initialDate={solarDate}
        title="CHỌN NGÀY GHI CHÚ (ÂM LỊCH / DƯƠNG LỊCH)"
        onClose={() => setSolarModalOpen(false)}
        onConfirm={(iso) => setSolarDate(iso)}
      />

      {/* Unified Traditional Radio-Card Pickers for Lunar Day, Lunar Month, Repeat Cycle & Time */}
      <TraditionalPickerModal
        open={subPicker === "lunar-day"}
        title="Chọn Ngày Âm Lịch"
        options={lunarDayOptions}
        selectedKey={String(lunarDay)}
        onSelect={(k) => setLunarDay(Number(k))}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "lunar-month"}
        title={`Chọn Tháng Âm Lịch (Năm ${currentYearForPicker})`}
        options={lunarMonthOptions}
        selectedKey={String(lunarMonth)}
        onSelect={(k) => setLunarMonth(Number(k))}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "cycle"}
        title="Chọn Chu Kỳ Nhắc Lặp Lại"
        options={cycleOptions}
        selectedKey={repeatCycle}
        onSelect={(k) => setRepeatCycle(k)}
        onClose={() => setSubPicker(null)}
      />
      <TraditionalPickerModal
        open={subPicker === "time"}
        title="Chọn Khung Giờ Nhắc Lịch"
        options={timeOptions}
        selectedKey={notifyTime}
        onSelect={(k) => setNotifyTime(k)}
        onClose={() => setSubPicker(null)}
      />
    </div>
  );
}
