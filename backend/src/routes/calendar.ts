import { Router } from "express";
import {
  convertLunar2Solar,
  convertSolar2Lunar,
  getCanChiYear,
  getFullDayInfo,
  jdFromDate,
} from "../lib/lunar";
import { prisma } from "../lib/prisma";
import { AuthRequest, getScopeFilter } from "../lib/auth";

const router = Router();

function parseDateParam(dateStr?: string): { year: number; month: number; day: number } {
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [y, m, d] = dateStr.split("-").map(Number);
    if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { year: y, month: m, day: d };
    }
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

router.get("/day", (req, res) => {
  const { year, month, day } = parseDateParam(req.query.date as string | undefined);
  const info = getFullDayInfo(year, month, day);
  res.json(info);
});

router.get("/month", async (req: AuthRequest, res) => {
  const now = new Date();
  const year = Math.min(2100, Math.max(1900, Number(req.query.year) || now.getFullYear()));
  const month = Math.min(12, Math.max(1, Number(req.query.month) || now.getMonth() + 1));

  const daysInMonth = new Date(year, month, 0).getDate();
  const scope = getScopeFilter(req);
  const pad = (n: number) => String(n).padStart(2, "0");
  const prefix = `${year}-${pad(month)}-`;

  const notes = await prisma.note.findMany({
    where: { ...scope, solarDate: { startsWith: prefix } },
    select: { solarDate: true },
  });
  const noteDates = new Set(notes.map((n) => n.solarDate));

  const days = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const info = getFullDayInfo(year, month, d);
    days.push({
      solarDate: info.solar.date,
      solarDay: d,
      weekdayIndex: info.solar.weekdayIndex,
      lunarDay: info.lunar.day,
      lunarMonth: info.lunar.month,
      lunarIsLeap: info.lunar.isLeap,
      dayCanChi: info.lunar.dayName,
      isHoangDao: info.dayStatus.isHoangDao,
      holidays: info.holidays,
      hasNotes: noteDates.has(info.solar.date),
    });
  }

  const yearCC = getCanChiYear(year);
  res.json({
    year,
    month,
    yearCanChi: yearCC.name,
    firstWeekdayIndex: days[0]?.weekdayIndex ?? 0,
    days,
  });
});

router.get("/year-months", (req, res) => {
  const now = new Date();
  const year = Math.min(2100, Math.max(1900, Number(req.query.year) || now.getFullYear()));
  const pad = (n: number) => String(n).padStart(2, "0");

  const months = [];
  for (let m = 1; m <= 12; m++) {
    const daysInMonth = new Date(year, m, 0).getDate();
    const first = convertSolar2Lunar(1, m, year);
    const last = convertSolar2Lunar(daysInMonth, m, year);
    const fmtL = (l: { day: number; month: number; isLeap: boolean }) =>
      `${l.day}/${l.month}${l.isLeap ? "N" : ""}`;

    let tetDate: string | null = null;
    if (m === 1 || m === 2) {
      for (let d = 1; d <= daysInMonth; d++) {
        const l = convertSolar2Lunar(d, m, year);
        if (l.day === 1 && l.month === 1 && !l.isLeap) {
          tetDate = `${pad(d)}/${pad(m)}/${year}`;
          break;
        }
      }
    }

    months.push({
      month: m,
      lunarRange: `Âm lịch: ${fmtL(first)} → ${fmtL(last)} ÂL`,
      tetDate,
    });
  }

  res.json({ year, yearCanChi: getCanChiYear(year).name, months });
});

router.get("/convert", (req, res) => {
  const type = (req.query.type as string) || "solar";
  const day = Number(req.query.day) || 1;
  const month = Number(req.query.month) || 1;
  const year = Number(req.query.year) || new Date().getFullYear();
  const isLeap = req.query.isLeap === "true";

  if (type === "lunar") {
    const solar = convertLunar2Solar(day, month, year, isLeap);
    if (solar.year === 0) {
      res.status(400).json({ error: "Ngày âm lịch không tồn tại (kiểm tra tháng nhuận)." });
      return;
    }
    const full = getFullDayInfo(solar.year, solar.month, solar.day);
    res.json({ direction: "lunar-to-solar", result: full });
    return;
  }

  const lunar = convertSolar2Lunar(day, month, year);
  const full = getFullDayInfo(year, month, day);
  res.json({ direction: "solar-to-lunar", lunar, result: full });
});

router.get("/countdown", (req, res) => {
  const target = parseDateParam(req.query.target as string | undefined);
  const now = new Date();
  const todayJd = jdFromDate(now.getDate(), now.getMonth() + 1, now.getFullYear());
  const targetJd = jdFromDate(target.day, target.month, target.year);
  const full = getFullDayInfo(target.year, target.month, target.day);
  res.json({
    daysDifference: targetJd - todayJd,
    target: full,
  });
});

export default router;
