import "dotenv/config";
import express from "express";
import cors from "cors";
import { attachIdentity } from "./lib/auth";
import authRoutes from "./routes/auth";
import calendarRoutes from "./routes/calendar";
import auspiciousRoutes from "./routes/auspicious";
import horoscopeRoutes from "./routes/horoscope";
import prayersRoutes from "./routes/prayers";
import notesRoutes from "./routes/notes";
import memorialsRoutes from "./routes/memorials";
import familyRoutes from "./routes/family";
import utilitiesRoutes from "./routes/utilities";
import ledgerRoutes from "./routes/ledger";

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";

// Security Headers
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Lightweight In-Memory Rate Limiter (General API: 180 req/min, AI endpoint: 20 req/min)
function createRateLimiter(windowMs: number, maxRequests: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const rec = hits.get(ip);
    if (!rec || now > rec.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    rec.count += 1;
    if (rec.count > maxRequests) {
      res.status(429).json({ error: "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút." });
      return;
    }
    next();
  };
}

const allowedOrigins = CORS_ORIGIN === "*" ? true : CORS_ORIGIN.split(",").map((s) => s.trim());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use("/api", createRateLimiter(60_000, 180));
app.use("/api/prayers/ai-assistant", createRateLimiter(60_000, 20));
app.use(attachIdentity);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "lich-viet-gia-le-api", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/calendar", calendarRoutes);
app.use("/api/auspicious", auspiciousRoutes);
app.use("/api/horoscope", horoscopeRoutes);
app.use("/api/prayers", prayersRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/memorials", memorialsRoutes);
app.use("/api/family", familyRoutes);
app.use("/api/utilities", utilitiesRoutes);
app.use("/api/ledger", ledgerRoutes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[API Error]", err);
  res.status(500).json({ error: "Đã xảy ra lỗi hệ thống. Vui lòng thử lại." });
});

app.listen(PORT, () => {
  console.log(`[Lich Viet API] Running at http://localhost:${PORT}`);
});
