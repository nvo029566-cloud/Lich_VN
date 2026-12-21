import { Router } from "express";
import {
  evaluateLoBan,
  getBatTrach,
  getDailyHoroscope,
  getYearlyHoroscope,
} from "../lib/fengshui";

const router = Router();

router.get("/daily", (req, res) => {
  const now = new Date();
  const dateStr = (req.query.date as string) || "";
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    [year, month, day] = dateStr.split("-").map(Number);
  }
  const birthYear = Math.min(2026, Math.max(1920, Number(req.query.birthYear) || 1991));
  const gender = ((req.query.gender as string) || "MALE").toUpperCase();

  res.json(getDailyHoroscope(year, month, day, birthYear, gender));
});

router.get("/yearly", (req, res) => {
  const now = new Date();
  const targetYear = Math.min(2100, Math.max(1900, Number(req.query.year) || now.getFullYear()));
  const birthYear = Math.min(2026, Math.max(1920, Number(req.query.birthYear) || 1991));
  const gender = ((req.query.gender as string) || "MALE").toUpperCase();

  res.json(getYearlyHoroscope(targetYear, birthYear, gender));
});

router.get("/fengshui", (req, res) => {
  const birthYear = Math.min(2026, Math.max(1920, Number(req.query.birthYear) || 1991));
  const gender = ((req.query.gender as string) || "MALE").toUpperCase();
  res.json(getBatTrach(birthYear, gender));
});

router.get("/loban", (req, res) => {
  const mm = Number(req.query.mm) || 1270;
  res.json(evaluateLoBan(mm));
});

export default router;
