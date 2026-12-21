import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { AuthRequest, getScopeFilter } from "../lib/auth";
import { getNextSolarForLunar } from "../lib/lunar";

const router = Router();

const memorialSchema = z.object({
  branchLabel: z.string().min(1).max(60).default("Bên Nội"),
  eventName: z.string().min(1, "Vui lòng nhập tên ngày giỗ / lễ").max(160),
  deceasedTitle: z.string().max(60).default("Cụ Ông"),
  deceasedName: z.string().min(1, "Vui lòng nhập tên người quá cố").max(120),
  lunarDay: z.number().int().min(1).max(30),
  lunarMonth: z.number().int().min(1).max(12),
  deathYear: z.number().int().min(1800).max(2026).nullable().optional(),
  notes: z.string().max(1000).optional().default(""),
});

router.get("/", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const items = await prisma.memorialEvent.findMany({
    where: scope,
    orderBy: [{ lunarMonth: "asc" }, { lunarDay: "asc" }],
  });

  const enriched = items
    .map((m) => {
      const next = getNextSolarForLunar(m.lunarDay, m.lunarMonth);
      return {
        ...m,
        nextSolarDate: next.solarDate,
        caoGioDate: next.caoGioDate,
        daysUntil: next.daysUntil,
      };
    })
    .sort((a, b) => a.daysUntil - b.daysUntil);

  res.json({
    memorials: enriched,
    stats: {
      total: enriched.length,
      nearest: enriched[0] ?? null,
    },
  });
});

router.post("/", async (req: AuthRequest, res) => {
  const parsed = memorialSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const created = await prisma.memorialEvent.create({
    data: { ...scope, ...parsed.data },
  });
  const next = getNextSolarForLunar(created.lunarDay, created.lunarMonth);
  res.status(201).json({
    memorial: {
      ...created,
      nextSolarDate: next.solarDate,
      caoGioDate: next.caoGioDate,
      daysUntil: next.daysUntil,
    },
  });
});

router.put("/:id", async (req: AuthRequest, res) => {
  const parsed = memorialSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dữ liệu cập nhật không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const existing = await prisma.memorialEvent.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy ngày giỗ." });
    return;
  }
  const updated = await prisma.memorialEvent.update({
    where: { id: existing.id },
    data: parsed.data,
  });
  const next = getNextSolarForLunar(updated.lunarDay, updated.lunarMonth);
  res.json({
    memorial: {
      ...updated,
      nextSolarDate: next.solarDate,
      caoGioDate: next.caoGioDate,
      daysUntil: next.daysUntil,
    },
  });
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const existing = await prisma.memorialEvent.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy ngày giỗ." });
    return;
  }
  await prisma.memorialEvent.delete({ where: { id: existing.id } });
  res.json({ deleted: true, id: existing.id });
});

router.post("/import", async (req: AuthRequest, res) => {
  const arrSchema = z.array(memorialSchema).max(200);
  const parsed = arrSchema.safeParse(req.body?.memorials);
  if (!parsed.success) {
    res.status(400).json({ error: "Tệp JSON sao lưu không đúng định dạng." });
    return;
  }
  const scope = getScopeFilter(req);
  const created = await prisma.$transaction(
    parsed.data.map((item) => prisma.memorialEvent.create({ data: { ...scope, ...item } }))
  );
  res.status(201).json({ importedCount: created.length });
});

export default router;
