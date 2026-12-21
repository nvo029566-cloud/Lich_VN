"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { DailyCalendarView } from "@/components/DailyCalendarView";
import { MonthCalendarView } from "@/components/MonthCalendarView";
import { DateConverterView } from "@/components/DateConverterView";
import { NotesView } from "@/components/NotesView";

type SubTab = "day" | "month" | "convert" | "notes";

export default function HomePage() {
  const [tab, setTab] = useState<SubTab>("day");

  return (
    <AppShell>
      {/* Unified 4-Tab Tray (Exact Match to lichvietvn.com) */}
      <div
        className="no-print mb-3 grid grid-cols-4 gap-1 rounded-[14px] p-1"
        style={{
          background: "var(--bg-card-warm)",
          border: "1.2px solid var(--gold-border)",
        }}
      >
        {[
          { id: "day", label: "Lịch Ngày" },
          { id: "month", label: "Lịch Tháng" },
          { id: "convert", label: "Đổi Ngày" },
          { id: "notes", label: "Ghi Chú" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as SubTab)}
            className={`rounded-[10px] py-2 text-xs font-extrabold transition ${
              tab === t.id
                ? "vn-pill-active"
                : "text-[var(--ink-secondary)] hover:bg-white/50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "day" && <DailyCalendarView />}
      {tab === "month" && (
        <div className="space-y-3.5">
          <MonthCalendarView
            onSelectBloc={() => {
              setTab("day");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenNotes={() => setTab("notes")}
          />
          <DailyCalendarView />
        </div>
      )}
      {tab === "convert" && (
        <div className="space-y-3.5">
          <DateConverterView
            onOpenDay={() => {
              setTab("day");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
          <DailyCalendarView />
        </div>
      )}
      {tab === "notes" && <NotesView />}
    </AppShell>
  );
}
