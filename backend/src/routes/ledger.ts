import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { AuthRequest, getScopeFilter } from "../lib/auth";

const router = Router();

const ledgerSchema = z.object({
  eventType: z.enum(["CUOI_HOI", "TANG_LE", "LI_XI", "TAN_GIA"]).default("CUOI_HOI"),
  direction: z.enum(["GIVEN", "RECEIVED"]).default("GIVEN"),
  personName: z.string().min(1, "Vui lòng nhập tên người gửi/nhận").max(120),
  relation: z.string().max(60).optional().default("Bạn bè"),
  amount: z.number().int().min(0).max(1000000000),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  eventTitle: z.string().max(160).optional().default(""),
  returned: z.boolean().optional().default(false),
  notes: z.string().max(500).optional().default(""),
});

router.get("/", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const entries = await prisma.giftLedgerEntry.findMany({
    where: scope,
    orderBy: [{ eventDate: "desc" }, { createdAt: "desc" }],
  });

  const totalGiven = entries.filter((e) => e.direction === "GIVEN").reduce((s, e) => s + e.amount, 0);
  const totalReceived = entries.filter((e) => e.direction === "RECEIVED").reduce((s, e) => s + e.amount, 0);
  const unreturnedCount = entries.filter((e) => !e.returned).length;

  res.json({
    entries,
    stats: {
      totalCount: entries.length,
      totalGiven,
      totalReceived,
      balance: totalReceived - totalGiven,
      unreturnedCount,
    },
  });
});

router.post("/", async (req: AuthRequest, res) => {
  const parsed = ledgerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const entry = await prisma.giftLedgerEntry.create({
    data: { ...scope, ...parsed.data },
  });
  res.status(201).json({ entry });
});

router.put("/:id", async (req: AuthRequest, res) => {
  const parsed = ledgerSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dữ liệu cập nhật không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const existing = await prisma.giftLedgerEntry.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy bản ghi." });
    return;
  }
  const entry = await prisma.giftLedgerEntry.update({
    where: { id: existing.id },
    data: parsed.data,
  });
  res.json({ entry });
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const existing = await prisma.giftLedgerEntry.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy bản ghi." });
    return;
  }
  await prisma.giftLedgerEntry.delete({ where: { id: existing.id } });
  res.json({ deleted: true, id: existing.id });
});

export default router;
