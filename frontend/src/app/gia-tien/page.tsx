"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Download, Users, CalendarHeart, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";

interface MemorialItem {
  id: string;
  branchLabel: string;
  eventName: string;
  deceasedTitle: string;
  deceasedName: string;
  lunarDay: number;
  lunarMonth: number;
  deathYear: number | null;
  notes: string;
  nextSolarDate: string;
  caoGioDate: string;
  daysUntil: number;
}

interface FamilyMember {
  id: string;
  treeSide: "NOI" | "NGOAI";
  generation: number;
  fullName: string;
  courtesyName: string;
  gender: "MALE" | "FEMALE";
  birthYear: number | null;
  deathYear: number | null;
  isAlive: boolean;
  roleTitle: string;
  branchName: string;
  spouseName: string;
  phone: string;
  address: string;
  kinshipFromViewer: string;
}

export default function GiaTienPage() {
  const { profile } = useApp();
  const [subTab, setSubTab] = useState<"memorials" | "family">("memorials");

  // Memorials state
  const [memorials, setMemorials] = useState<MemorialItem[]>([]);
  const [showMemForm, setShowMemForm] = useState(false);
  const [mBranch, setMBranch] = useState("Bên Nội");
  const [mEventName, setMEventName] = useState("");
  const [mTitle, setMTitle] = useState("Cụ Ông");
  const [mName, setMName] = useState("");
  const [mLunarDay, setMLunarDay] = useState(15);
  const [mLunarMonth, setMLunarMonth] = useState(1);
  const [mNotes, setMNotes] = useState("");

  // Family tree state
  const [treeSide, setTreeSide] = useState<"NOI" | "NGOAI">("NOI");
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [viewerId, setViewerId] = useState<string>("");
  const [showFamForm, setShowFamForm] = useState(false);
  const [fName, setFName] = useState("");
  const [fGen, setFGen] = useState(3);
  const [fGender, setFGender] = useState<"MALE" | "FEMALE">("MALE");
  const [fRole, setFRole] = useState("Thành viên");
  const [fBirthYear, setFBirthYear] = useState<number>(1995);
  const [fSpouse, setFSpouse] = useState("");
  const [loading, setLoading] = useState(true);

  const loadMemorials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ memorials: MemorialItem[] }>("/memorials");
      setMemorials(res.memorials);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFamily = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ treeSide, region: profile.region });
      if (viewerId) qs.set("viewerId", viewerId);
      const res = await apiFetch<{ members: FamilyMember[]; viewerId: string | null }>(`/family?${qs.toString()}`);
      setMembers(res.members);
      if (!viewerId && res.viewerId) setViewerId(res.viewerId);
    } finally {
      setLoading(false);
    }
  }, [treeSide, viewerId, profile.region]);

  useEffect(() => {
    if (subTab === "memorials") loadMemorials();
    else loadFamily();
  }, [subTab, loadMemorials, loadFamily]);

  const handleAddMemorial = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/memorials", {
      method: "POST",
      body: JSON.stringify({
        branchLabel: mBranch,
        eventName: mEventName,
        deceasedTitle: mTitle,
        deceasedName: mName,
        lunarDay: Number(mLunarDay),
        lunarMonth: Number(mLunarMonth),
        notes: mNotes,
      }),
    });
    setMEventName("");
    setMName("");
    setMNotes("");
    setShowMemForm(false);
    loadMemorials();
  };

  const handleDeleteMemorial = async (id: string) => {
    await apiFetch(`/memorials/${id}`, { method: "DELETE" });
    loadMemorials();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ memorials }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "so-gio-gia-toc-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/family", {
      method: "POST",
      body: JSON.stringify({
        treeSide,
        generation: Number(fGen),
        fullName: fName,
        gender: fGender,
        roleTitle: fRole,
        birthYear: Number(fBirthYear) || null,
        spouseName: fSpouse,
      }),
    });
    setFName("");
    setFSpouse("");
    setShowFamForm(false);
    loadFamily();
  };

  const handleDeleteMember = async (id: string) => {
    await apiFetch(`/family/${id}`, { method: "DELETE" });
    loadFamily();
  };

  const generations = Array.from(new Set(members.map((m) => m.generation))).sort((a, b) => a - b);

  return (
    <AppShell>
      <div className="space-y-3.5">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("memorials")}
            className={`rounded-full py-2 text-xs font-bold ${
              subTab === "memorials" ? "vn-pill-active" : "vn-pill-idle"
            }`}
          >
            Sổ Giỗ &amp; Lễ Chạp
          </button>
          <button
            type="button"
            onClick={() => setSubTab("family")}
            className={`rounded-full py-2 text-xs font-bold ${
              subTab === "family" ? "vn-pill-active" : "vn-pill-idle"
            }`}
          >
            Cây Gia Phả &amp; Vai Vế
          </button>
        </div>

        {subTab === "memorials" ? (
          <div className="space-y-3.5">
            {/* Summary */}
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="vn-card p-3">
                <div className="text-[11px] font-semibold text-[var(--ink-muted)]">Tổng số ngày giỗ</div>
                <div className="mt-0.5 font-serif-vn text-2xl font-bold text-[var(--vermilion-dark)]">
                  {memorials.length}
                </div>
              </div>
              <div className="vn-card p-3">
                <div className="text-[11px] font-semibold text-[var(--ink-muted)]">Ngày giỗ gần nhất</div>
                <div className="mt-0.5 font-serif-vn text-sm font-bold text-[var(--jade-green)]">
                  {memorials[0] ? `Còn ${memorials[0].daysUntil} ngày` : "Chưa có"}
                </div>
                {memorials[0] && (
                  <div className="truncate text-[10px] text-[var(--ink-muted)]">{memorials[0].eventName}</div>
                )}
              </div>
            </div>

            <section className="vn-card p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 font-serif-vn text-sm font-bold text-[var(--vermilion-dark)]">
                  <CalendarHeart className="h-4 w-4 text-[var(--vermilion)]" />
                  Danh Sách Ngày Giỗ Âm Lịch
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="flex items-center gap-1 rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-1.5 text-[11px] font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" /> Sao Lưu JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMemForm((v) => !v)}
                    className="vn-btn-primary flex items-center gap-1 px-3 py-1.5 text-xs"
                  >
                    <Plus className="h-3.5 w-3.5" /> Thêm Ngày Giỗ
                  </button>
                </div>
              </div>

              {showMemForm && (
                <form onSubmit={handleAddMemorial} className="mt-3 space-y-2.5 rounded-xl bg-[var(--bg-card-warm)]/60 p-3 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={mBranch}
                      onChange={(e) => setMBranch(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    >
                      <option value="Bên Nội">Bên Nội</option>
                      <option value="Bên Ngoại">Bên Ngoại</option>
                      <option value="Sổ Cá Nhân">Sổ Cá Nhân</option>
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Tên lễ (vd: Giỗ Ông Nội)"
                      value={mEventName}
                      onChange={(e) => setMEventName(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Danh xưng (Cụ Ông, Bà Nội...)"
                      value={mTitle}
                      onChange={(e) => setMTitle(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Họ tên người quá cố"
                      value={mName}
                      onChange={(e) => setMName(e.target.value)}
                      className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold">Ngày Âm Lịch</label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={mLunarDay}
                        onChange={(e) => setMLunarDay(Number(e.target.value))}
                        className="mt-0.5 w-full rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold">Tháng Âm Lịch</label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={mLunarMonth}
                        onChange={(e) => setMLunarMonth(Number(e.target.value))}
                        className="mt-0.5 w-full rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-1.5"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Ghi chú gia đình..."
                    value={mNotes}
                    onChange={(e) => setMNotes(e.target.value)}
                    className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                  <button type="submit" className="vn-btn-primary w-full py-2 text-xs">
                    Lưu Vào Sổ Giỗ
                  </button>
                </form>
              )}

              <div className="mt-3 space-y-2.5">
                {loading ? (
                  <div className="flex justify-center py-8 text-xs text-[var(--ink-muted)]">
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Đang tải sổ giỗ...
                  </div>
                ) : (
                  memorials.map((m) => (
                    <div key={m.id} className="rounded-xl border border-[var(--gold-border)] bg-white/95 p-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-[var(--gold-light)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--vermilion-dark)]">
                              {m.branchLabel}
                            </span>
                            <span className="font-bold text-[var(--vermilion-dark)]">{m.eventName}</span>
                          </div>
                          <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                            {m.deceasedTitle}: {m.deceasedName}
                          </div>
                          <div className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                            Ngày Âm: <strong>{m.lunarDay}/{m.lunarMonth} ÂL</strong> • Dương lịch tới:{" "}
                            <strong>{m.nextSolarDate.split("-").reverse().join("/")}</strong> (Còn {m.daysUntil} ngày)
                          </div>
                          <div className="text-[11px] text-[var(--ink-muted)]">
                            Lễ Cáo Giỗ (Tiên Thường): {m.caoGioDate.split("-").reverse().join("/")}
                          </div>
                          {m.notes && <p className="mt-1 italic text-[var(--ink-muted)]">{m.notes}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteMemorial(m.id)}
                          className="rounded-lg p-1 text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        ) : (
          <section className="vn-card space-y-3 p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTreeSide("NOI");
                    setViewerId("");
                  }}
                  className={`rounded-xl px-3 py-1.5 font-bold ${
                    treeSide === "NOI" ? "vn-pill-active" : "vn-pill-idle"
                  }`}
                >
                  Nội Tộc
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTreeSide("NGOAI");
                    setViewerId("");
                  }}
                  className={`rounded-xl px-3 py-1.5 font-bold ${
                    treeSide === "NGOAI" ? "vn-pill-active" : "vn-pill-idle"
                  }`}
                >
                  Ngoại Tộc
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowFamForm((v) => !v)}
                className="vn-btn-primary flex items-center gap-1 px-3 py-1.5"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm Thành Viên
              </button>
            </div>

            {/* Kinship Viewer Selector */}
            {members.length > 0 && (
              <div className="vn-card-warm flex flex-wrap items-center justify-between gap-2 p-2.5">
                <span className="flex items-center gap-1 font-bold text-[var(--vermilion-dark)]">
                  <Users className="h-3.5 w-3.5" /> Xem xưng hô theo vai của:
                </span>
                <select
                  value={viewerId}
                  onChange={(e) => setViewerId(e.target.value)}
                  className="rounded-lg border border-[var(--gold-border)] bg-white px-2.5 py-1 font-semibold"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      Đời {m.generation} — {m.fullName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {showFamForm && (
              <form onSubmit={handleAddMember} className="space-y-2 rounded-xl bg-[var(--bg-card-warm)]/60 p-3">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Họ và tên"
                    value={fName}
                    onChange={(e) => setFName(e.target.value)}
                    className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Vai trò (vd: Trưởng Nam)"
                    value={fRole}
                    onChange={(e) => setFRole(e.target.value)}
                    className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={fGen}
                    onChange={(e) => setFGen(Number(e.target.value))}
                    placeholder="Đời thứ"
                    className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                  <select
                    value={fGender}
                    onChange={(e) => setFGender(e.target.value as "MALE" | "FEMALE")}
                    className="rounded-xl border border-[var(--gold-border)] bg-white px-2 py-2"
                  >
                    <option value="MALE">Nam</option>
                    <option value="FEMALE">Nữ</option>
                  </select>
                  <input
                    type="number"
                    value={fBirthYear}
                    onChange={(e) => setFBirthYear(Number(e.target.value))}
                    placeholder="Năm sinh"
                    className="rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Vợ / Chồng (tùy chọn)"
                  value={fSpouse}
                  onChange={(e) => setFSpouse(e.target.value)}
                  className="w-full rounded-xl border border-[var(--gold-border)] bg-white px-2.5 py-2"
                />
                <button type="submit" className="vn-btn-primary w-full py-2">
                  Thêm Vào Gia Phả
                </button>
              </form>
            )}

            {/* Generation-grouped Family Tree */}
            <div className="space-y-3">
              {generations.map((gen) => (
                <div key={gen} className="space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--vermilion)]">
                    ❖ Đời thứ {gen}
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {members
                      .filter((m) => m.generation === gen)
                      .map((m) => (
                        <div
                          key={m.id}
                          className="flex items-start justify-between rounded-xl border border-[var(--gold-border)] bg-white/95 p-2.5"
                        >
                          <div>
                            <div className="font-bold text-[var(--ink-primary)]">
                              {m.fullName}{" "}
                              {m.birthYear && (
                                <span className="font-normal text-[var(--ink-muted)]">
                                  ({m.birthYear}
                                  {m.deathYear ? `–${m.deathYear}` : ""})
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 flex flex-wrap gap-1 text-[10px]">
                              <span className="rounded bg-[var(--gold-light)] px-1.5 py-0.5 font-bold text-[var(--vermilion-dark)]">
                                Xưng hô: {m.kinshipFromViewer}
                              </span>
                              <span className="rounded bg-[var(--bg-card-warm)] px-1.5 py-0.5 text-[var(--ink-secondary)]">
                                {m.roleTitle}
                              </span>
                            </div>
                            {m.spouseName && (
                              <div className="mt-1 text-[11px] text-[var(--ink-muted)]">Phối ngẫu: {m.spouseName}</div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteMember(m.id)}
                            className="rounded p-1 text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
