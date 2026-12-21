import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { AuthRequest, getScopeFilter } from "../lib/auth";

const router = Router();

const memberSchema = z.object({
  treeSide: z.enum(["NOI", "NGOAI"]).default("NOI"),
  generation: z.number().int().min(1).max(12).default(1),
  fullName: z.string().min(1, "Vui lòng nhập họ tên").max(120),
  courtesyName: z.string().max(120).optional().default(""),
  gender: z.enum(["MALE", "FEMALE"]).default("MALE"),
  birthYear: z.number().int().min(1800).max(2026).nullable().optional(),
  deathYear: z.number().int().min(1800).max(2026).nullable().optional(),
  isAlive: z.boolean().optional().default(true),
  roleTitle: z.string().max(80).optional().default("Thành viên"),
  branchName: z.string().max(80).optional().default("Chi Trưởng"),
  parentId: z.string().nullable().optional(),
  spouseName: z.string().max(120).optional().default(""),
  phone: z.string().max(30).optional().default(""),
  address: z.string().max(200).optional().default(""),
  notes: z.string().max(1000).optional().default(""),
});

function computeKinship(viewerGen: number, targetGen: number, targetGender: string, treeSide: string, region: string): string {
  const diff = viewerGen - targetGen; // positive => target is older generation
  if (diff === 0) return targetGender === "MALE" ? "Anh / Em trai" : "Chị / Em gái";
  if (diff === 1) {
    if (treeSide === "NGOAI") {
      if (region === "NAM") return targetGender === "MALE" ? "Cậu / Ba" : "Dì / Má";
      return targetGender === "MALE" ? "Cậu / Bố" : "Dì / Mẹ";
    }
    if (region === "NAM") return targetGender === "MALE" ? "Chú / Bác / Ba" : "Cô / Má";
    if (region === "TRUNG") return targetGender === "MALE" ? "Chú / Bác / Ba" : "O / Mẹ";
    return targetGender === "MALE" ? "Bác / Chú / Bố" : "Cô / Mẹ";
  }
  if (diff === 2) {
    return treeSide === "NGOAI"
      ? targetGender === "MALE" ? "Ông Ngoại" : "Bà Ngoại"
      : targetGender === "MALE" ? "Ông Nội" : "Bà Nội";
  }
  if (diff >= 3) {
    return targetGender === "MALE" ? `Cụ Ông (Đời trên +${diff})` : `Cụ Bà (Đời trên +${diff})`;
  }
  if (diff === -1) return targetGender === "MALE" ? "Con trai / Cháu trai" : "Con gái / Cháu gái";
  return `Cháu đời sau (${Math.abs(diff)} đời)`;
}

router.get("/", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const treeSide = (req.query.treeSide as string) || "NOI";
  const viewerId = req.query.viewerId as string | undefined;
  const region = ((req.query.region as string) || "BAC").toUpperCase();

  const members = await prisma.familyMember.findMany({
    where: { ...scope, treeSide },
    orderBy: [{ generation: "asc" }, { birthYear: "asc" }, { fullName: "asc" }],
  });

  const viewer = viewerId ? members.find((m) => m.id === viewerId) : members[members.length - 1];
  const viewerGen = viewer?.generation ?? 3;

  const enriched = members.map((m) => ({
    ...m,
    kinshipFromViewer:
      viewer && m.id === viewer.id
        ? "Bản thân"
        : computeKinship(viewerGen, m.generation, m.gender, treeSide, region),
  }));

  res.json({
    treeSide,
    viewerId: viewer?.id ?? null,
    members: enriched,
    stats: {
      total: enriched.length,
      generations: Array.from(new Set(enriched.map((m) => m.generation))).length,
      branches: Array.from(new Set(enriched.map((m) => m.branchName))),
    },
  });
});

router.post("/", async (req: AuthRequest, res) => {
  const parsed = memberSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Dữ liệu thành viên không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const member = await prisma.familyMember.create({
    data: { ...scope, ...parsed.data },
  });
  res.status(201).json({ member });
});

router.put("/:id", async (req: AuthRequest, res) => {
  const parsed = memberSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dữ liệu cập nhật không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  const existing = await prisma.familyMember.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy thành viên." });
    return;
  }
  const member = await prisma.familyMember.update({
    where: { id: existing.id },
    data: parsed.data,
  });
  res.json({ member });
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const scope = getScopeFilter(req);
  const existing = await prisma.familyMember.findFirst({ where: { id: String(req.params.id), ...scope } });
  if (!existing) {
    res.status(404).json({ error: "Không tìm thấy thành viên." });
    return;
  }
  await prisma.familyMember.delete({ where: { id: existing.id } });
  res.json({ deleted: true, id: existing.id });
});

export default router;
