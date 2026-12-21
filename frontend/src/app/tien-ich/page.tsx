"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  Flame,
  Gift,
  HeartHandshake,
  Baby,
  Users,
  CloudSun,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  RefreshCw,
  ChevronDown,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TraditionalPickerModal, type TraditionalPickerOption } from "@/components/TraditionalPickerModal";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";

type ToolTab = "xong-dat" | "xin-xam" | "so-hieu-hy" | "hop-tuoi" | "dat-ten" | "xung-ho" | "thoi-tiet";

interface XongDatRes {
  host: { birthYear: number; canChi: string; napAm: { name: string; element: string } };
  targetYear: number;
  yearCanChi: string;
  topCandidates: Array<{
    birthYear: number;
    canChi: string;
    age: number;
    napAm: string;
    score: number;
    rating: string;
    reasons: string[];
  }>;
}

interface FortuneStick {
  num: number;
  grade: string;
  title: string;
  poem: string;
  meaning: string;
  career: string;
  finance: string;
  love: string;
}

interface LedgerEntry {
  id: string;
  eventType: "CUOI_HOI" | "TANG_LE" | "LI_XI" | "TAN_GIA";
  direction: "GIVEN" | "RECEIVED";
  personName: string;
  relation: string;
  amount: number;
  eventDate: string;
  eventTitle: string;
  returned: boolean;
  notes: string;
}

interface CoupleRes {
  husband: { year: number; canChi: string; napAm: { name: string; element: string }; cungPhi: string };
  wife: { year: number; canChi: string; napAm: { name: string; element: string }; cungPhi: string };
  totalScore: number;
  verdict: string;
  criteria: Array<{ name: string; result: string; score: string }>;
  babyYears: Array<{ year: number; canChi: string; napAm: string; score: number; verdict: string; detail: string }>;
}

interface BabyNameRes {
  birthYear: number;
  canChi: string;
  napAm: { name: string; element: string };
  recommendedElements: string[];
  suggestions: Array<{
    fullName: string;
    element: string;
    meaning: string;
    category: string;
    matchLevel: string;
    matchScore: number;
  }>;
}

interface KinshipRow {
  relation: string;
  side: string;
  bac: string;
  trung: string;
  nam: string;
}

interface WeatherRes {
  city: string;
  temp: number;
  humidity: number;
  wind: number;
  desc: string;
  healthTip: string;
  live: boolean;
}

const TABS: Array<{ id: ToolTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "xong-dat", label: "Xông Đất", icon: Sparkles },
  { id: "xin-xam", label: "Xin Xăm", icon: Flame },
  { id: "so-hieu-hy", label: "Sổ Hiếu Hỷ", icon: Gift },
  { id: "hop-tuoi", label: "Hợp Tuổi", icon: HeartHandshake },
  { id: "dat-ten", label: "Đặt Tên Bé", icon: Baby },
  { id: "xung-ho", label: "Xưng Hô", icon: Users },
  { id: "thoi-tiet", label: "Thời Tiết", icon: CloudSun },
];

function formatVnd(n: number) {
  return n.toLocaleString("vi-VN") + " đ";
}

function TienIchContent() {
  const params = useSearchParams();
  const { profile } = useApp();
  const initialTab = (params.get("tab") as ToolTab) || "xong-dat";
  const [tab, setTab] = useState<ToolTab>(TABS.some((t) => t.id === initialTab) ? initialTab : "xong-dat");

  useEffect(() => {
    const q = params.get("tab") as ToolTab | null;
    if (q && TABS.some((t) => t.id === q)) setTab(q);
  }, [params]);

  // Xong Dat
  const [xdBirthYear, setXdBirthYear] = useState(profile.birthYear);
  const [xdTargetYear, setXdTargetYear] = useState(2027);
  const [xdData, setXdData] = useState<XongDatRes | null>(null);

  // Xin Xam
  const [stick, setStick] = useState<FortuneStick | null>(null);
  const [shaking, setShaking] = useState(false);

  // Ledger (So Hieu Hy)
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [ledgerStats, setLedgerStats] = useState({ totalGiven: 0, totalReceived: 0, balance: 0, unreturnedCount: 0 });
  const [showLedgerForm, setShowLedgerForm] = useState(false);
  const [lName, setLName] = useState("");
  const [lType, setLType] = useState<LedgerEntry["eventType"]>("CUOI_HOI");
  const [lDir, setLDir] = useState<LedgerEntry["direction"]>("GIVEN");
  const [lAmount, setLAmount] = useState(500000);
  const [lDate, setLDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lTitle, setLTitle] = useState("");

  // Hop Tuoi
  const [husbandYear, setHusbandYear] = useState(profile.birthYear);
  const [wifeYear, setWifeYear] = useState(profile.birthYear + 2);
  const [coupleData, setCoupleData] = useState<CoupleRes | null>(null);

  // Dat Ten Be
  const [babyYear, setBabyYear] = useState(2026);
  const [babyGender, setBabyGender] = useState<"MALE" | "FEMALE">("MALE");
  const [babyLastName, setBabyLastName] = useState("Nguyễn");
  const [babyData, setBabyData] = useState<BabyNameRes | null>(null);

  // Xung Ho
  const [kinship, setKinship] = useState<KinshipRow[]>([]);

  // Weather
  const [wRegion, setWRegion] = useState<"BAC" | "TRUNG" | "NAM">(profile.region);
  const [weather, setWeather] = useState<WeatherRes | null>(null);

  // Unified TraditionalPickerModal state
  const [picker, setPicker] = useState<{
    open: boolean;
    title: string;
    options: TraditionalPickerOption[];
    selectedKey: string;
    onSelect: (key: string) => void;
  }>({
    open: false,
    title: "",
    options: [],
    selectedKey: "",
    onSelect: () => {},
  });

  const openPicker = (
    title: string,
    options: TraditionalPickerOption[],
    selectedKey: string,
    onSelect: (key: string) => void
  ) => {
    setPicker({ open: true, title, options, selectedKey, onSelect });
  };

  const loadLedger = useCallback(async () => {
    const res = await apiFetch<{ entries: LedgerEntry[]; stats: typeof ledgerStats }>("/ledger");
    setEntries(res.entries);
    setLedgerStats(res.stats);
  }, []);

  useEffect(() => {
    if (tab === "xong-dat") {
      apiFetch<XongDatRes>(`/utilities/xong-dat?birthYear=${xdBirthYear}&targetYear=${xdTargetYear}`).then(setXdData);
    } else if (tab === "so-hieu-hy") {
      loadLedger();
    } else if (tab === "hop-tuoi") {
      apiFetch<CoupleRes>(`/utilities/hop-tuoi?husbandYear=${husbandYear}&wifeYear=${wifeYear}`).then(setCoupleData);
    } else if (tab === "dat-ten") {
      apiFetch<BabyNameRes>(
        `/utilities/dat-ten?birthYear=${babyYear}&gender=${babyGender}&lastName=${encodeURIComponent(babyLastName)}`
      ).then(setBabyData);
    } else if (tab === "xung-ho") {
      apiFetch<{ items: KinshipRow[] }>("/utilities/xung-ho").then((r) => setKinship(r.items));
    } else if (tab === "thoi-tiet") {
      apiFetch<WeatherRes>(`/utilities/weather?region=${wRegion}`).then(setWeather);
    }
  }, [tab, xdBirthYear, xdTargetYear, husbandYear, wifeYear, babyYear, babyGender, babyLastName, wRegion, loadLedger]);

  const handleDrawStick = async () => {
    setShaking(true);
    setTimeout(async () => {
      const res = await apiFetch<{ stick: FortuneStick }>("/utilities/xin-xam");
      setStick(res.stick);
      setShaking(false);
    }, 650);
  };

  const handleAddLedger = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/ledger", {
      method: "POST",
      body: JSON.stringify({
        personName: lName,
        eventType: lType,
        direction: lDir,
        amount: Number(lAmount),
        eventDate: lDate,
        eventTitle: lTitle,
      }),
    });
    setLName("");
    setLTitle("");
    setShowLedgerForm(false);
    loadLedger();
  };

  const toggleReturned = async (entry: LedgerEntry) => {
    await apiFetch(`/ledger/${entry.id}`, {
      method: "PUT",
      body: JSON.stringify({ returned: !entry.returned }),
    });
    loadLedger();
  };

  const deleteLedger = async (id: string) => {
    await apiFetch(`/ledger/${id}`, { method: "DELETE" });
    loadLedger();
  };

  return (
    <AppShell>
      <div className="space-y-3.5">
        {/* Scrollable Pill Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  tab === t.id ? "vn-pill-active" : "vn-pill-idle hover:bg-[var(--bg-card-warm)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. XÔNG ĐẤT */}
        {tab === "xong-dat" && (
          <section className="vn-card space-y-3 p-4 text-xs">
            <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
              Chọn Tuổi Xông Đất &amp; Mở Hàng Đầu Xuân
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block font-semibold text-[var(--ink-muted)]">Năm sinh gia chủ</label>
                <input
                  type="number"
                  min={1930}
                  max={2020}
                  value={xdBirthYear}
                  onChange={(e) => setXdBirthYear(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[var(--ink-muted)]">Năm xông đất</label>
                <button
                  type="button"
                  onClick={() =>
                    openPicker(
                      "Chọn Năm Xông Đất",
                      [
                        { key: "2026", label: "Năm 2026 (Bính Ngọ)" },
                        { key: "2027", label: "Năm 2027 (Đinh Mùi)" },
                        { key: "2028", label: "Năm 2028 (Mậu Thân)" },
                      ],
                      String(xdTargetYear),
                      (k) => setXdTargetYear(Number(k))
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2 font-bold text-[var(--vermilion-dark)]"
                >
                  <span>
                    {xdTargetYear === 2026
                      ? "Năm 2026 (Bính Ngọ)"
                      : xdTargetYear === 2028
                      ? "Năm 2028 (Mậu Thân)"
                      : "Năm 2027 (Đinh Mùi)"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[var(--vermilion)]" />
                </button>
              </div>
            </div>
            {xdData && (
              <div className="space-y-2">
                <div className="vn-card-warm p-2.5">
                  Gia chủ <strong>{xdData.host.birthYear} ({xdData.host.canChi})</strong> • Mệnh{" "}
                  <strong>{xdData.host.napAm.name}</strong> — Top tuổi xông đất đẹp năm{" "}
                  <strong>{xdData.targetYear} ({xdData.yearCanChi})</strong>:
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {xdData.topCandidates.map((c) => (
                    <div key={c.birthYear} className="rounded-xl border border-[var(--gold-border)] bg-white p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--vermilion-dark)]">
                          {c.birthYear} — {c.canChi} ({c.age}t)
                        </span>
                        <span className="rounded-full bg-[var(--jade-bg)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--jade-green)]">
                          {c.score}đ • {c.rating}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{c.napAm}</div>
                      <div className="mt-1 text-[11px] text-[var(--ink-secondary)]">{c.reasons.join(" • ")}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* 2. XIN XĂM ĐẦU XUÂN */}
        {tab === "xin-xam" && (
          <section className="vn-card-ornate space-y-4 p-5 text-center">
            <h2 className="font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">
              Xin Xăm Đầu Xuân — Cầu Bình An &amp; Cát Lành
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Tĩnh tâm chắp tay, nghĩ về điều mong cầu trong năm mới rồi bấm lắc ống xăm.
            </p>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleDrawStick}
                disabled={shaking}
                className={`vn-btn-primary px-6 py-3 text-sm ${shaking ? "animate-bounce" : ""}`}
              >
                {shaking ? "Đang lắc ống xăm..." : "🎋 Lắc Ống Xin Xăm Ngay"}
              </button>
            </div>
            {stick && (
              <div className="vn-card-warm space-y-2.5 p-4 text-left text-xs">
                <div className="flex items-center justify-between border-b border-[var(--gold-border)] pb-2">
                  <span className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                    Quẻ Số {stick.num}: {stick.title}
                  </span>
                  <span className="rounded-full bg-[var(--vermilion)] px-2.5 py-0.5 text-[10px] font-extrabold text-[#FEF3C7]">
                    {stick.grade}
                  </span>
                </div>
                <pre className="whitespace-pre-line rounded-xl bg-white/90 p-3 text-center font-serif-vn text-sm italic text-[var(--vermilion-dark)]">
                  {stick.poem}
                </pre>
                <p className="font-medium text-[var(--ink-primary)]">{stick.meaning}</p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/80 p-2">
                    <strong>Công danh:</strong> {stick.career}
                  </div>
                  <div className="rounded-lg bg-white/80 p-2">
                    <strong>Tài lộc:</strong> {stick.finance}
                  </div>
                  <div className="rounded-lg bg-white/80 p-2">
                    <strong>Gia đạo:</strong> {stick.love}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* 3. SỔ HIẾU HỶ & LÌ XÌ */}
        {tab === "so-hieu-hy" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="vn-card p-2.5">
                <div className="text-[10.5px] text-[var(--ink-muted)]">Đã đi mừng</div>
                <div className="mt-0.5 font-bold text-[var(--vermilion-bright)]">{formatVnd(ledgerStats.totalGiven)}</div>
              </div>
              <div className="vn-card p-2.5">
                <div className="text-[10.5px] text-[var(--ink-muted)]">Đã nhận</div>
                <div className="mt-0.5 font-bold text-[var(--jade-green)]">{formatVnd(ledgerStats.totalReceived)}</div>
              </div>
              <div className="vn-card p-2.5">
                <div className="text-[10.5px] text-[var(--ink-muted)]">Chưa đáp lễ</div>
                <div className="mt-0.5 font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">
                  {ledgerStats.unreturnedCount}
                </div>
              </div>
            </div>

            <section className="vn-card p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">Sổ Hiếu Hỷ &amp; Lì Xì</h2>
                <button
                  type="button"
                  onClick={() => setShowLedgerForm((v) => !v)}
                  className="vn-btn-primary flex items-center gap-1 px-3 py-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Ghi Sổ
                </button>
              </div>

              {showLedgerForm && (
                <form onSubmit={handleAddLedger} className="mt-3 space-y-2 rounded-xl bg-[var(--bg-card-warm)]/60 p-3">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Họ tên người gửi / nhận"
                      value={lName}
                      onChange={(e) => setLName(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    />
                    <input
                      type="number"
                      required
                      step={50000}
                      value={lAmount}
                      onChange={(e) => setLAmount(Number(e.target.value))}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openPicker(
                          "Chọn Loại Sự Kiện",
                          [
                            { key: "CUOI_HOI", label: "Cưới hỏi" },
                            { key: "TANG_LE", label: "Phúng điếu" },
                            { key: "LI_XI", label: "Lì xì Tết" },
                            { key: "TAN_GIA", label: "Tân gia" },
                          ],
                          lType,
                          (k) => setLType(k as LedgerEntry["eventType"])
                        )
                      }
                      className="flex items-center justify-between rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2 font-semibold text-[var(--ink-primary)]"
                    >
                      <span className="truncate">
                        {lType === "CUOI_HOI"
                          ? "Cưới hỏi"
                          : lType === "TANG_LE"
                          ? "Phúng điếu"
                          : lType === "LI_XI"
                          ? "Lì xì Tết"
                          : "Tân gia"}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--vermilion)]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openPicker(
                          "Chọn Chiều Giao Dịch",
                          [
                            { key: "GIVEN", label: "Mình đi mừng" },
                            { key: "RECEIVED", label: "Mình nhận" },
                          ],
                          lDir,
                          (k) => setLDir(k as LedgerEntry["direction"])
                        )
                      }
                      className="flex items-center justify-between rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2 font-semibold text-[var(--ink-primary)]"
                    >
                      <span className="truncate">{lDir === "GIVEN" ? "Mình đi mừng" : "Mình nhận"}</span>
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--vermilion)]" />
                    </button>
                    <input
                      type="date"
                      value={lDate}
                      onChange={(e) => setLDate(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2 py-2"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Tên sự kiện (vd: Cưới con bác Hùng)"
                    value={lTitle}
                    onChange={(e) => setLTitle(e.target.value)}
                    className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                  <button type="submit" className="vn-btn-primary w-full py-2">
                    Lưu Bản Ghi
                  </button>
                </form>
              )}

              <div className="mt-3 space-y-2">
                {entries.map((e) => (
                  <div key={e.id} className="flex items-start justify-between gap-2 rounded-xl border border-[var(--gold-border)] bg-white p-2.5">
                    <button type="button" onClick={() => toggleReturned(e)} title="Đánh dấu đã đáp lễ" className="mt-0.5">
                      {e.returned ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--jade-green)]" />
                      ) : (
                        <Circle className="h-4 w-4 text-[var(--ink-muted)]" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--ink-primary)]">{e.personName}</span>
                        <span className={`font-extrabold ${e.direction === "RECEIVED" ? "text-[var(--jade-green)]" : "text-[var(--vermilion-bright)]"}`}>
                          {e.direction === "RECEIVED" ? "+" : "-"}
                          {formatVnd(e.amount)}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {e.eventTitle || e.eventType} • {e.eventDate.split("-").reverse().join("/")}
                      </div>
                    </div>
                    <button type="button" onClick={() => deleteLedger(e.id)} className="p-1 text-[var(--ink-muted)] hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* 4. HỢP TUỔI & SINH CON */}
        {tab === "hop-tuoi" && (
          <section className="vn-card space-y-3 p-4 text-xs">
            <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
              Xem Hợp Tuổi Vợ Chồng &amp; Năm Sinh Con Đẹp
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block font-semibold">Năm sinh Chồng</label>
                <input
                  type="number"
                  value={husbandYear}
                  onChange={(e) => setHusbandYear(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Năm sinh Vợ</label>
                <input
                  type="number"
                  value={wifeYear}
                  onChange={(e) => setWifeYear(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-3 py-2"
                />
              </div>
            </div>
            {coupleData && (
              <div className="space-y-3">
                <div className="vn-card-warm flex items-center justify-between p-3">
                  <div>
                    <div className="font-bold text-[var(--vermilion-dark)]">{coupleData.verdict}</div>
                    <div className="text-[11px] text-[var(--ink-secondary)]">
                      Chồng {coupleData.husband.canChi} ({coupleData.husband.napAm.element}) • Vợ {coupleData.wife.canChi} ({coupleData.wife.napAm.element})
                    </div>
                  </div>
                  <div className="rounded-xl bg-white px-3 py-1.5 font-serif-vn text-xl font-bold text-[var(--jade-green)] border border-[var(--gold-border)]">
                    {coupleData.totalScore}đ
                  </div>
                </div>
                <div className="space-y-1.5">
                  {coupleData.criteria.map((c) => (
                    <div key={c.name} className="flex items-center justify-between rounded-lg border border-[var(--gold-border)]/60 bg-white p-2.5">
                      <span>
                        <strong>{c.name}:</strong> {c.result}
                      </span>
                      <span className="font-bold text-[var(--vermilion)]">{c.score}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="mb-1.5 font-bold text-[var(--vermilion-dark)]">Gợi ý năm sinh con hợp tuổi bố mẹ:</h3>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {coupleData.babyYears.map((b) => (
                      <div key={b.year} className="rounded-xl border border-[var(--gold-border)] bg-white p-2.5">
                        <div className="flex justify-between font-bold">
                          <span>Năm {b.year} ({b.canChi})</span>
                          <span className="text-[var(--jade-green)]">{b.score}đ</span>
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)]">{b.napAm} • {b.verdict}</div>
                        <div className="text-[10.5px] text-[var(--ink-secondary)]">{b.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* 5. ĐẶT TÊN ĐẸP CHO BÉ */}
        {tab === "dat-ten" && (
          <section className="vn-card space-y-3 p-4 text-xs">
            <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
              Đặt Tên Đẹp Cho Bé Theo Ngũ Hành
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={babyLastName}
                onChange={(e) => setBabyLastName(e.target.value)}
                placeholder="Họ của bé"
                className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
              />
              <input
                type="number"
                value={babyYear}
                onChange={(e) => setBabyYear(Number(e.target.value))}
                className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
              />
              <button
                type="button"
                onClick={() =>
                  openPicker(
                    "Chọn Giới Tính Bé",
                    [
                      { key: "MALE", label: "Bé Trai" },
                      { key: "FEMALE", label: "Bé Gái" },
                    ],
                    babyGender,
                    (k) => setBabyGender(k as "MALE" | "FEMALE")
                  )
                }
                className="flex items-center justify-between rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2 font-bold text-[var(--vermilion-dark)]"
              >
                <span>{babyGender === "MALE" ? "Bé Trai" : "Bé Gái"}</span>
                <ChevronDown className="h-4 w-4 text-[var(--vermilion)]" />
              </button>
            </div>
            {babyData && (
              <div className="space-y-2">
                <div className="vn-card-warm p-2.5">
                  Bé sinh năm <strong>{babyData.birthYear} ({babyData.canChi})</strong> • Mệnh{" "}
                  <strong>{babyData.napAm.name} ({babyData.napAm.element})</strong> — Nên chọn tên hành{" "}
                  <strong>{babyData.recommendedElements.join(" hoặc ")}</strong>.
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {babyData.suggestions.map((s) => (
                    <div key={s.fullName} className="rounded-xl border border-[var(--gold-border)] bg-white p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">{s.fullName}</span>
                        <span className="rounded-full bg-[var(--jade-bg)] px-2 py-0.5 text-[10px] font-bold text-[var(--jade-green)]">
                          {s.matchScore}đ
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10.5px] font-semibold text-[var(--vermilion)]">
                        Hành {s.element} • {s.matchLevel}
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{s.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* 6. XƯNG HÔ HỌ HÀNG 3 MIỀN */}
        {tab === "xung-ho" && (
          <section className="vn-card space-y-2.5 p-4 text-xs">
            <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
              Bảng Tra Cứu Xưng Hô Họ Hàng 3 Miền
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[var(--gold-border)] bg-[var(--bg-card-warm)] text-[11px]">
                    <th className="p-2">Quan hệ</th>
                    <th className="p-2">Miền Bắc</th>
                    <th className="p-2">Miền Trung</th>
                    <th className="p-2">Miền Nam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--gold-border)]/40">
                  {kinship.map((k) => (
                    <tr key={k.relation} className="bg-white/90">
                      <td className="p-2 font-semibold text-[var(--ink-primary)]">{k.relation}</td>
                      <td className="p-2">{k.bac}</td>
                      <td className="p-2">{k.trung}</td>
                      <td className="p-2">{k.nam}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 7. THỜI TIẾT & SỨC KHỎE THỰC TẾ */}
        {tab === "thoi-tiet" && (
          <section className="vn-card space-y-3 p-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-vn text-base font-bold text-[var(--vermilion-dark)]">
                Dự Báo Thời Tiết &amp; Sức Khỏe Thực Tế
              </h2>
              <button
                type="button"
                onClick={() =>
                  openPicker(
                    "Chọn Khu Vực Thời Tiết",
                    [
                      { key: "BAC", label: "Hà Nội (Miền Bắc)" },
                      { key: "TRUNG", label: "Đà Nẵng (Miền Trung)" },
                      { key: "NAM", label: "TP. HCM (Miền Nam)" },
                    ],
                    wRegion,
                    (k) => setWRegion(k as "BAC" | "TRUNG" | "NAM")
                  )
                }
                className="flex items-center gap-1.5 rounded-xl border border-[var(--gold-border)] bg-white px-3 py-1.5 font-bold text-[var(--vermilion-dark)]"
              >
                <span>
                  {wRegion === "BAC"
                    ? "Hà Nội (Bắc)"
                    : wRegion === "TRUNG"
                    ? "Đà Nẵng (Trung)"
                    : "TP. HCM (Nam)"}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[var(--vermilion)]" />
              </button>
            </div>
            {!weather ? (
              <div className="flex justify-center py-8 text-[var(--ink-muted)]">
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Đang tải dữ liệu Open-Meteo...
              </div>
            ) : (
              <div className="vn-card-warm space-y-2.5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-serif-vn text-lg font-bold text-[var(--vermilion-dark)]">{weather.city}</div>
                    <div className="text-[var(--ink-secondary)]">{weather.desc}</div>
                  </div>
                  <div className="font-serif-vn text-4xl font-bold text-[var(--vermilion)]">{weather.temp}°C</div>
                </div>
                <div className="flex gap-3 text-[11px] font-semibold text-[var(--ink-muted)]">
                  <span>Độ ẩm: {weather.humidity}%</span>
                  <span>Gió: {weather.wind} km/h</span>
                  <span>Nguồn: {weather.live ? "Trực tiếp (Open-Meteo)" : "Dự phòng"}</span>
                </div>
                <div className="rounded-xl bg-white/90 p-3 text-[var(--ink-primary)]">
                  <strong>Lời khuyên dưỡng sinh:</strong> {weather.healthTip}
                </div>
              </div>
            )}
          </section>
        )}
      </div>

      <TraditionalPickerModal
        open={picker.open}
        title={picker.title}
        options={picker.options}
        selectedKey={picker.selectedKey}
        onSelect={(key) => {
          picker.onSelect(key);
          setPicker((p) => ({ ...p, open: false }));
        }}
        onClose={() => setPicker((p) => ({ ...p, open: false }))}
      />
    </AppShell>
  );
}

export default function TienIchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs">Đang tải tiện ích...</div>}>
      <TienIchContent />
    </Suspense>
  );
}
