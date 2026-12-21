import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { AuthRequest, getScopeFilter } from "../lib/auth";
import { convertLunar2Solar } from "../lib/lunar";

const router = Router();

const pad2 = (n: number) => String(n).padStart(2, "0");

function nthWeekdayOfMonth(year: number, month: number, weekday: number, nth: number): string {
  let count = 0;
  for (let d = 1; d <= 31; d++) {
    const dt = new Date(year, month - 1, d);
    if (dt.getMonth() !== month - 1) break;
    if (dt.getDay() === weekday) {
      count++;
      if (count === nth) return `${year}-${pad2(month)}-${pad2(d)}`;
    }
  }
  return `${year}-${pad2(month)}-01`;
}

function getNationalHolidays(year: number) {
  const items: [number, number, string][] = [
    [1, 1, "Tết Dương Lịch"],
    [9, 1, "Ngày Học Sinh – Sinh Viên Việt Nam"],
    [3, 2, "Ngày Thành Lập Đảng Cộng Sản Việt Nam"],
    [27, 2, "Ngày Thầy Thuốc Việt Nam"],
    [8, 3, "Ngày Quốc Tế Phụ Nữ"],
    [26, 3, "Ngày Thành Lập Đoàn TNCS Hồ Chí Minh"],
    [21, 4, "Ngày Sách & Văn Hóa Đọc Việt Nam"],
    [30, 4, "Ngày Giải Phóng Miền Nam, Thống Nhất Đất Nước"],
    [1, 5, "Ngày Quốc Tế Lao Động"],
    [7, 5, "Ngày Chiến Thắng Điện Biên Phủ"],
    [19, 5, "Ngày Sinh Chủ Tịch Hồ Chí Minh"],
    [1, 6, "Ngày Quốc Tế Thiếu Nhi"],
    [21, 6, "Ngày Báo Chí Cách Mạng Việt Nam"],
    [28, 6, "Ngày Gia Đình Việt Nam"],
    [27, 7, "Ngày Thương Binh – Liệt Sĩ"],
    [19, 8, "Ngày Cách Mạng Tháng Tám Thành Công"],
    [2, 9, "Ngày Quốc Khánh Nước CHXHCN Việt Nam"],
    [10, 10, "Ngày Giải Phóng Thủ Đô Hà Nội"],
    [13, 10, "Ngày Doanh Nhân Việt Nam"],
    [20, 10, "Ngày Phụ Nữ Việt Nam"],
    [20, 11, "Ngày Nhà Giáo Việt Nam"],
    [22, 12, "Ngày Thành Lập Quân Đội Nhân Dân Việt Nam"],
  ];
  return items.map(([d, m, title]) => ({
    solarDate: `${year}-${pad2(m)}-${pad2(d)}`,
    title,
    category: "Ngày lễ VN",
    dateType: "SOLAR" as const,
    lunarDay: null as number | null,
    lunarMonth: null as number | null,
  }));
}

function getTraditionalLunarHolidays(year: number) {
  const lunarItems: [number, number, string][] = [
    [1, 1, "Mùng 1 Tết Nguyên Đán"],
    [2, 1, "Mùng 2 Tết Nguyên Đán"],
    [3, 1, "Mùng 3 Tết Nguyên Đán"],
    [15, 1, "Tết Nguyên Tiêu (Rằm Tháng Giêng)"],
    [3, 3, "Tết Hàn Thực (Bánh Trôi – Bánh Chay)"],
    [10, 3, "Giỗ Tổ Hùng Vương (10/3 ÂL)"],
    [15, 4, "Lễ Phật Đản (15/4 ÂL)"],
    [5, 5, "Tết Đoan Ngọ (5/5 ÂL)"],
    [15, 7, "Lễ Vu Lan Báo Hiếu (Rằm Tháng 7)"],
    [15, 8, "Tết Trung Thu (Rằm Tháng 8)"],
  ];

  const out: Array<{
    solarDate: string;
    title: string;
    category: string;
    dateType: "LUNAR";
    lunarDay: number;
    lunarMonth: number;
  }> = [];

  for (const [ld, lm, title] of lunarItems) {
    const conv = convertLunar2Solar(ld, lm, year, false);
    if (conv.year > 0) {
      out.push({
        solarDate: `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}`,
        title,
        category: "Lễ Tết ÂL",
        dateType: "LUNAR",
        lunarDay: ld,
        lunarMonth: lm,
      });
    }
  }
  return out;
}

function getInternationalHolidays(year: number) {
  return [
    { solarDate: `${year}-02-14`, title: "Lễ Tình Nhân (Valentine)" },
    { solarDate: `${year}-03-20`, title: "Ngày Quốc Tế Hạnh Phúc" },
    { solarDate: `${year}-04-01`, title: "Ngày Cá Tháng Tư" },
    { solarDate: nthWeekdayOfMonth(year, 5, 0, 2), title: "Ngày Của Mẹ (Mother's Day)" },
    { solarDate: nthWeekdayOfMonth(year, 6, 0, 3), title: "Ngày Của Cha (Father's Day)" },
    { solarDate: `${year}-10-31`, title: "Lễ Hội Hóa Trang (Halloween)" },
    { solarDate: nthWeekdayOfMonth(year, 11, 4, 4), title: "Lễ Tạ Ơn (Thanksgiving)" },
    { solarDate: `${year}-12-24`, title: "Đêm Giáng Sinh (Christmas Eve)" },
    { solarDate: `${year}-12-25`, title: "Lễ Giáng Sinh (Noel)" },
  ].map((item) => ({
    ...item,
    category: "Lễ Quốc tế",
    dateType: "SOLAR" as const,
    lunarDay: null as number | null,
    lunarMonth: null as number | null,
  }));
}

function parseIcsEvents(icsText: string) {
  const unfolded = icsText.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
  const blocks = unfolded.split("BEGIN:VEVENT").slice(1);
  const events: Array<{ solarDate: string; title: string; content: string }> = [];

  for (const rawBlock of blocks) {
    const block = rawBlock.split("END:VEVENT")[0] || "";
    const dtMatch = block.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})/);
    const sumMatch = block.match(/SUMMARY[^:]*:([^\r\n]+)/);
    if (!dtMatch || !sumMatch) continue;

    const solarDate = `${dtMatch[1]}-${dtMatch[2]}-${dtMatch[3]}`;
    const descMatch = block.match(/DESCRIPTION[^:]*:([^\r\n]+)/);
    const unescapeIcs = (s: string) =>
      s.replace(/\\n/g, " ").replace(/\\,/g, ",").replace(/\\;/g, ";").trim();

    events.push({
      solarDate,
      title: unescapeIcs(sumMatch[1]).slice(0, 150),
      content: descMatch ? unescapeIcs(descMatch[1]).slice(0, 600) : "Nhập từ Google Lịch (.ics)",
    });
  }
  return events;
}

function escapeIcsText(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

const noteSchema = z.object({
  title: z.string().min(1, "Vui lòng nhập tiêu đề ghi chú").max(160),
  content: z.string().max(2000).optional().default(""),
  category: z.string().max(60).optional().default("Cá nhân"),
  dateType: z.enum(["SOLAR", "LUNAR"]).optional().default("SOLAR"),
  solarDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  lunarDay: z.number().int().min(1).max(30).nullable().optional(),
  lunarMonth: z.number().int().min(1).max(12).nullable().optional(),
  isRecurring: z.boolean().optional().default(false),
  priority: z.enum(["LOW", "NORMAL", "HIGH"]).optional().default("NORMAL"),
  completed: z.boolean().optional().default(false),
});

router.get("/", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const rawNotes = await prisma.note.findMany({
    where: scope,
    orderBy: [{ completed: "asc" }, { solarDate: "asc" }],
  });

  const today = new Date().toISOString().slice(0, 10);
  const currentYear = new Date().getFullYear();

  // Auto-rollover recurring Lunar notes (e.g. Ngày Giỗ, Cúng lễ Âm lịch) to next upcoming Solar date
  const notes = rawNotes.map((n) => {
    if (n.dateType === "LUNAR" && n.isRecurring && n.lunarDay && n.lunarMonth && n.solarDate < today) {
      let conv = convertLunar2Solar(n.lunarDay, n.lunarMonth, currentYear, false);
      let nextIso =
        conv.year > 0 ? `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}` : n.solarDate;
      if (nextIso < today) {
        conv = convertLunar2Solar(n.lunarDay, n.lunarMonth, currentYear + 1, false);
        if (conv.year > 0) {
          nextIso = `${conv.year}-${pad2(conv.month)}-${pad2(conv.day)}`;
        }
      }
      return { ...n, solarDate: nextIso };
    }
    return n;
  });

  notes.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return a.solarDate.localeCompare(b.solarDate);
  });

  const in7Days = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);

  const urgentCount = notes.filter((n) => !n.completed && n.solarDate <= today).length;
  const upcoming7Count = notes.filter((n) => !n.completed && n.solarDate >= today && n.solarDate <= in7Days).length;

  res.json({
    notes,
    stats: {
      total: notes.length,
      urgentCount,
      upcoming7Count,
    },
  });
});

// 1-Tap Full User Data Backup (Notes + Ledger)
router.get("/backup/export", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const [notes, ledger] = await Promise.all([
    prisma.note.findMany({ where: scope, orderBy: { solarDate: "asc" } }),
    prisma.giftLedgerEntry.findMany({ where: scope, orderBy: { eventDate: "desc" } }),
  ]);
  res.json({
    version: 1,
    app: "Lich Viet & Gia Le",
    exportedAt: new Date().toISOString(),
    notes,
    ledger,
  });
});

router.post("/backup/import", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const incomingNotes = Array.isArray(req.body?.notes) ? req.body.notes : [];
  const incomingLedger = Array.isArray(req.body?.ledger) ? req.body.ledger : [];

  const existingNotes = await prisma.note.findMany({
    where: scope,
    select: { solarDate: true, title: true },
  });
  const noteKeys = new Set(existingNotes.map((n) => `${n.solarDate}|${n.title.trim().toLowerCase()}`));

  let restoredNotes = 0;
  for (const item of incomingNotes.slice(0, 500)) {
    if (!item?.title || !item?.solarDate) continue;
    const key = `${item.solarDate}|${String(item.title).trim().toLowerCase()}`;
    if (noteKeys.has(key)) continue;
    await prisma.note.create({
      data: {
        ...scope,
        title: String(item.title).slice(0, 200),
        content: String(item.content || "").slice(0, 2000),
        category: String(item.category || "Cá nhân").slice(0, 60),
        dateType: item.dateType === "LUNAR" ? "LUNAR" : "SOLAR",
        solarDate: String(item.solarDate).slice(0, 10),
        lunarDay: typeof item.lunarDay === "number" ? item.lunarDay : null,
        lunarMonth: typeof item.lunarMonth === "number" ? item.lunarMonth : null,
        isRecurring: Boolean(item.isRecurring),
        priority: item.priority === "HIGH" ? "HIGH" : "NORMAL",
        completed: Boolean(item.completed),
      },
    });
    noteKeys.add(key);
    restoredNotes++;
  }

  let restoredLedger = 0;
  const existingLedger = await prisma.giftLedgerEntry.findMany({
    where: scope,
    select: { eventDate: true, personName: true, amount: true },
  });
  const ledgerKeys = new Set(
    existingLedger.map((l) => `${l.eventDate}|${l.personName.trim().toLowerCase()}|${l.amount}`)
  );
  for (const item of incomingLedger.slice(0, 500)) {
    if (!item?.personName || !item?.eventDate) continue;
    const amt = Number(item.amount) || 0;
    const key = `${item.eventDate}|${String(item.personName).trim().toLowerCase()}|${amt}`;
    if (ledgerKeys.has(key)) continue;
    await prisma.giftLedgerEntry.create({
      data: {
        ...scope,
        eventType: String(item.eventType || "CUOI_HOI"),
        direction: item.direction === "RECEIVED" ? "RECEIVED" : "GIVEN",
        personName: String(item.personName).slice(0, 120),
        relation: String(item.relation || "").slice(0, 80),
        amount: amt,
        eventDate: String(item.eventDate).slice(0, 10),
        eventTitle: String(item.eventTitle || "").slice(0, 160),
        returned: Boolean(item.returned),
        notes: String(item.notes || "").slice(0, 500),
      },
    });
    ledgerKeys.add(key);
    restoredLedger++;
  }

  res.json({ restoredNotes, restoredLedger });
});

router.post("/", async (req: AuthRequest, res) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Dữ liệu ghi chú không hợp lệ." });
    return;
  }

  const data = parsed.data;
  let solarDate = data.solarDate || new Date().toISOString().slice(0, 10);
  if (data.dateType === "LUNAR" && data.lunarDay && data.lunarMonth) {
    const yr = new Date().getFullYear();
    const conv = convertLunar2Solar(data.lunarDay, data.lunarMonth, yr, false);
    if (conv.year > 0) {
      const pad = (n: number) => String(n).padStart(2, "0");
      solarDate = `${conv.year}-${pad(conv.month)}-${pad(conv.day)}`;
    }
  }

  const scope = getScopeFilter(req);
  const note = await prisma.note.create({
    data: {
      ...scope,
      ...data,
      solarDate,
    },
  });
  res.status(201).json({ note });
});

router.post("/sync-holidays", async (req: AuthRequest, res) => {
  const year = Math.min(2100, Math.max(1950, Number(req.body?.year) || new Date().getFullYear()));
  const national = req.body?.national !== false;
  const traditional = req.body?.traditional !== false;
  const international = Boolean(req.body?.international);
  const reminder = Boolean(req.body?.reminder);

  const candidates = [
    ...(national ? getNationalHolidays(year) : []),
    ...(traditional ? getTraditionalLunarHolidays(year) : []),
    ...(international ? getInternationalHolidays(year) : []),
  ];

  const scope = getScopeFilter(req);
  const existing = await prisma.note.findMany({
    where: scope,
    select: { solarDate: true, title: true },
  });
  const existingKeys = new Set(existing.map((e) => `${e.solarDate}|${e.title.trim().toLowerCase()}`));

  let addedCount = 0;
  let skippedCount = 0;

  for (const item of candidates) {
    const key = `${item.solarDate}|${item.title.trim().toLowerCase()}`;
    if (existingKeys.has(key)) {
      skippedCount++;
      continue;
    }
    await prisma.note.create({
      data: {
        ...scope,
        title: item.title,
        content: reminder
          ? "Đồng bộ từ Google Lịch • Nhắc chuông 07:30 sáng"
          : "Đồng bộ từ Google Lịch • Chỉ hiện trên lịch (Im lặng)",
        category: item.category,
        dateType: item.dateType,
        solarDate: item.solarDate,
        lunarDay: item.lunarDay,
        lunarMonth: item.lunarMonth,
        isRecurring: true,
        priority: item.category === "Lễ Tết ÂL" ? "HIGH" : "NORMAL",
      },
    });
    existingKeys.add(key);
    addedCount++;
  }

  res.json({ year, addedCount, skippedCount, totalSelected: candidates.length });
});

router.post("/import-ics", async (req: AuthRequest, res) => {
  const icsText = typeof req.body?.icsText === "string" ? req.body.icsText : "";
  const includePast = Boolean(req.body?.includePast);
  const reminder = Boolean(req.body?.reminder);

  if (!icsText.includes("BEGIN:VEVENT")) {
    res.status(400).json({ error: "Tệp không chứa sự kiện hợp lệ (BEGIN:VEVENT)." });
    return;
  }

  const parsed = parseIcsEvents(icsText);
  const today = new Date().toISOString().slice(0, 10);
  const filtered = includePast ? parsed : parsed.filter((e) => e.solarDate >= today);

  const scope = getScopeFilter(req);
  const existing = await prisma.note.findMany({
    where: scope,
    select: { solarDate: true, title: true },
  });
  const existingKeys = new Set(existing.map((e) => `${e.solarDate}|${e.title.trim().toLowerCase()}`));

  let addedCount = 0;
  let skippedCount = 0;

  for (const ev of filtered.slice(0, 400)) {
    const key = `${ev.solarDate}|${ev.title.trim().toLowerCase()}`;
    if (existingKeys.has(key)) {
      skippedCount++;
      continue;
    }
    await prisma.note.create({
      data: {
        ...scope,
        title: ev.title,
        content: reminder ? `${ev.content} • Nhắc chuông` : ev.content,
        category: "Google Lịch",
        dateType: "SOLAR",
        solarDate: ev.solarDate,
        priority: "NORMAL",
      },
    });
    existingKeys.add(key);
    addedCount++;
  }

  res.json({ parsedCount: parsed.length, addedCount, skippedCount });
});

router.post("/import-ical-url", async (req: AuthRequest, res) => {
  const url = typeof req.body?.url === "string" ? req.body.url.trim() : "";
  const includePast = Boolean(req.body?.includePast);
  const reminder = Boolean(req.body?.reminder);

  if (!/^https:\/\/.+/i.test(url)) {
    res.status(400).json({ error: "Vui lòng nhập đường dẫn iCal bắt đầu bằng https://..." });
    return;
  }

  try {
    const resp = await fetch(url, { headers: { "User-Agent": "LichVietGiaLe/1.0" } });
    if (!resp.ok) {
      res.status(400).json({ error: `Không thể tải lịch iCal (HTTP ${resp.status}).` });
      return;
    }
    const icsText = await resp.text();
    if (!icsText.includes("BEGIN:VEVENT")) {
      res.status(400).json({ error: "Địa chỉ iCal không chứa sự kiện VEVENT hợp lệ." });
      return;
    }

    const parsed = parseIcsEvents(icsText);
    const today = new Date().toISOString().slice(0, 10);
    const filtered = includePast ? parsed : parsed.filter((e) => e.solarDate >= today);

    const scope = getScopeFilter(req);
    const existing = await prisma.note.findMany({
      where: scope,
      select: { solarDate: true, title: true },
    });
    const existingKeys = new Set(existing.map((e) => `${e.solarDate}|${e.title.trim().toLowerCase()}`));

    let addedCount = 0;
    let skippedCount = 0;

    for (const ev of filtered.slice(0, 400)) {
      const key = `${ev.solarDate}|${ev.title.trim().toLowerCase()}`;
      if (existingKeys.has(key)) {
        skippedCount++;
        continue;
      }
      await prisma.note.create({
        data: {
          ...scope,
          title: ev.title,
          content: reminder ? `${ev.content} • Nhắc chuông` : ev.content,
          category: "Google Lịch",
          dateType: "SOLAR",
          solarDate: ev.solarDate,
          priority: "NORMAL",
        },
      });
      existingKeys.add(key);
      addedCount++;
    }

    res.json({ parsedCount: parsed.length, addedCount, skippedCount });
  } catch (err) {
    res.status(502).json({
      error: err instanceof Error ? `Lỗi kết nối iCal: ${err.message}` : "Không thể tải liên kết iCal.",
    });
  }
});

router.get("/export-ics", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const [notes, memorials] = await Promise.all([
    prisma.note.findMany({ where: scope, orderBy: { solarDate: "asc" } }),
    prisma.memorialEvent.findMany({ where: scope }),
  ]);

  const nowStamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lich Viet & Gia Le//VN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Lịch Việt & Gia Lễ",
  ];

  for (const n of notes) {
    const dt = n.solarDate.replace(/-/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:note-${n.id}@lichviet.local`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${escapeIcsText(n.title)}`,
      `DESCRIPTION:${escapeIcsText(n.content || n.category)}`,
      "END:VEVENT"
    );
  }

  const curYear = new Date().getFullYear();
  for (const m of memorials) {
    for (const yr of [curYear, curYear + 1]) {
      const conv = convertLunar2Solar(m.lunarDay, m.lunarMonth, yr, false);
      if (conv.year > 0) {
        const dt = `${conv.year}${pad2(conv.month)}${pad2(conv.day)}`;
        lines.push(
          "BEGIN:VEVENT",
          `UID:memorial-${m.id}-${yr}@lichviet.local`,
          `DTSTAMP:${nowStamp}`,
          `DTSTART;VALUE=DATE:${dt}`,
          `SUMMARY:${escapeIcsText(`${m.eventName} (${m.lunarDay}/${m.lunarMonth} ÂL)`)}`,
          `DESCRIPTION:${escapeIcsText(m.notes || "Lịch Giỗ Chạp Gia Tiên — Lịch Việt & Gia Lễ")}`,
          "END:VEVENT"
        );
      }
    }
  }

  lines.push("END:VCALENDAR");
  res.setHeader("Content-Type", "text/calendar; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="lich-viet-gia-le.ics"');
  res.send(lines.join("\r\n"));
});

router.put("/:id", async (req: AuthRequest, res) => {
  const parsed = noteSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dữ liệu cập nhật không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const existing = await prisma.note.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy ghi chú." });
    return;
  }
  const note = await prisma.note.update({
    where: { id: existing.id },
    data: parsed.data,
  });
  res.json({ note });
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const existing = await prisma.note.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy ghi chú." });
    return;
  }
  await prisma.note.delete({ where: { id: existing.id } });
  res.json({ deleted: true, id: existing.id });
});

export default router;
