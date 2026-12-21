import { Router } from "express";
import {
  EVENT_CATEGORIES,
  evaluateAuspiciousDay,
  getTopDatesInMonth,
  getUpcomingBestDates,
} from "../lib/fengshui";

const router = Router();

router.get("/categories", (_req, res) => {
  res.json({
    categories: EVENT_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      shortName: c.shortName,
    })),
  });
});

router.get("/check", (req, res) => {
  const now = new Date();
  const dateStr = (req.query.date as string) || "";
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    [year, month, day] = dateStr.split("-").map(Number);
  }
  const eventId = (req.query.event as string) || "dong-tho";
  const birthYear = Math.min(2026, Math.max(1920, Number(req.query.birthYear) || 1991));
  const region = ((req.query.region as string) || "TRUNG").toUpperCase();

  const result = evaluateAuspiciousDay(year, month, day, eventId, birthYear, region);
  const upcomingBest = getUpcomingBestDates(year, month, day, eventId, birthYear);
  res.json({ ...result, upcomingBest });
});

router.get("/top-dates", (req, res) => {
  const now = new Date();
  const year = Math.min(2100, Math.max(1900, Number(req.query.year) || now.getFullYear()));
  const month = Math.min(12, Math.max(1, Number(req.query.month) || now.getMonth() + 1));
  const eventId = (req.query.event as string) || "dong-tho";
  const birthYear = Math.min(2026, Math.max(1920, Number(req.query.birthYear) || 1991));

  const dates = getTopDatesInMonth(year, month, eventId, birthYear);
  res.json({ year, month, eventId, birthYear, dates });
});

export default router;
