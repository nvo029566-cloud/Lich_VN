import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import {
  AuthRequest,
  comparePassword,
  getScopeFilter,
  hashPassword,
  signToken,
} from "../lib/auth";

const router = Router();

const registerSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  fullName: z.string().min(2, "Vui lòng nhập họ tên"),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const profileSchema = z.object({
  ownerName: z.string().min(1).max(120).optional(),
  spouseName: z.string().max(120).optional(),
  birthYear: z.number().int().min(1920).max(2026).optional(),
  gender: z.enum(["MALE", "FEMALE"]).optional(),
  region: z.enum(["BAC", "TRUNG", "NAM"]).optional(),
  roleInFamily: z.string().max(60).optional(),
  address: z.string().max(250).optional(),
  uiSkin: z.enum(["traditional", "youth-jade", "royal-hue"]).optional(),
  fontScale: z.number().min(0.85).max(1.35).optional(),
  fontTheme: z.string().max(40).optional(),
  reminderDays: z.string().max(40).optional(),
});

router.post("/register", async (req: AuthRequest, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" });
    return;
  }
  const { email, password, fullName } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    res.status(409).json({ error: "Email này đã được đăng ký." });
    return;
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      passwordHash,
      fullName,
      profile: {
        create: {
          ownerName: fullName,
        },
      },
    },
    include: { profile: true },
  });

  const token = signToken({ userId: user.id, email: user.email, role: user.role });
  res.status(201).json({
    token,
    user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    profile: user.profile,
  });
});

router.post("/login", async (req: AuthRequest, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Vui lòng nhập đúng email và mật khẩu." });
    return;
  }
  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    include: { profile: true },
  });
  if (!user || !(await comparePassword(password, user.passwordHash))) {
    res.status(401).json({ error: "Email hoặc mật khẩu không chính xác." });
    return;
  }

  const token = signToken({ userId: user.id, email: user.email, role: user.role });
  res.json({
    token,
    user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    profile: user.profile,
  });
});

router.get("/me", async (req: AuthRequest, res) => {
  if (req.auth?.userId) {
    const user = await prisma.user.findUnique({
      where: { id: req.auth.userId },
      include: { profile: true },
    });
    if (!user) {
      res.status(401).json({ error: "Phiên đăng nhập không hợp lệ." });
      return;
    }
    res.json({
      authenticated: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
      profile: user.profile,
    });
    return;
  }

  // Guest profile (auto-create if missing)
  const guestKey = req.guestKey || "default-guest";
  let profile = await prisma.hostProfile.findUnique({ where: { guestKey } });
  if (!profile) {
    profile = await prisma.hostProfile.create({ data: { guestKey } });
  }
  res.json({ authenticated: false, user: null, profile });
});

router.put("/profile", async (req: AuthRequest, res) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dữ liệu hồ sơ không hợp lệ." });
    return;
  }
  const scope = getScopeFilter(req);
  if ("userId" in scope) {
    const profile = await prisma.hostProfile.upsert({
      where: { userId: scope.userId },
      update: parsed.data,
      create: { userId: scope.userId, ...parsed.data },
    });
    res.json({ profile });
  } else {
    const profile = await prisma.hostProfile.upsert({
      where: { guestKey: scope.guestKey },
      update: parsed.data,
      create: { guestKey: scope.guestKey, ...parsed.data },
    });
    res.json({ profile });
  }
});

export default router;
