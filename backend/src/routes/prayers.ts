import { Router } from "express";
import { prisma } from "../lib/prisma";
import { getFullDayInfo } from "../lib/lunar";

const router = Router();

const REGION_LABEL: Record<string, string> = {
  BAC: "Miền Bắc",
  TRUNG: "Miền Trung",
  NAM: "Miền Nam",
};

function buildLocalGroundedReply(
  prompt: string,
  ctx: {
    ownerName: string;
    birthYear: number;
    region: string;
    address: string;
    selectedDate: string;
  }
): { reply: string; suggestedPrayer?: string } {
  const q = prompt.toLowerCase();
  const [y, m, d] = (ctx.selectedDate || new Date().toISOString().slice(0, 10))
    .split("-")
    .map(Number);
  const day = getFullDayInfo(y || 2026, m || 1, d || 1);
  const regionName = REGION_LABEL[ctx.region] || "Miền Bắc";
  const hdHours = day.gioHoangDao.map((h) => `${h.canChi} (${h.timeRange})`).join(", ");

  // 1. Auspicious day / date query
  if (
    q.includes("hôm nay") ||
    q.includes("ngày tốt") ||
    q.includes("động thổ") ||
    q.includes("khai trương") ||
    q.includes("xuất hành")
  ) {
    const verdict = day.dayStatus.isHoangDao
      ? `Hôm nay là ngày HOÀNG ĐẠO (${day.dayStatus.starName}), khí cát lành, rất thuận cho các việc khởi sự, cúng lễ và giao dịch.`
      : `Hôm nay là ngày TỊNH NHẬT / HẮC ĐẠO (${day.dayStatus.starName}), gia chủ nên ưu tiên việc thường nhật, dọn dẹp hoặc chọn giờ Hoàng Đạo để tiến hành việc nhẹ.`;

    return {
      reply:
        `✦ TRA CỨU NGÀY ${day.solar.date} (${day.solar.weekdayName})\n` +
        `• Âm lịch: Ngày ${day.lunar.day}/${day.lunar.month}${day.lunar.isLeap ? " (Nhuận)" : ""} năm ${day.lunar.yearName} (Ngày ${day.lunar.dayName} • Nạp âm ${day.lunar.napAm.name})\n` +
        `• Trực: ${day.truc.name} — Sao: ${day.sao.name} — Tiết khí: ${day.tietKhi.name}\n` +
        `• Đánh giá: ${verdict}\n` +
        `• Giờ Hoàng Đạo: ${hdHours}\n` +
        `• Hướng Xuất Hành: Hỷ Thần hướng ${day.directions.hyThan}, Tài Thần hướng ${day.directions.taiThan}.\n\n` +
        `💡 Lời khuyên cho gia chủ ${ctx.ownerName} (${ctx.birthYear}): Nên vào mục "Xem Ngày" ở thanh điều hướng dưới để chấm điểm chi tiết theo tuổi và chọn việc đại sự cụ thể.`,
    };
  }

  // 2. Offerings / Thần Tài / Mâm lễ
  if (q.includes("thần tài") || q.includes("mâm lễ") || q.includes("sắm lễ")) {
    const suggestedPrayer =
      `Nam mô A Di Đà Phật! (3 lần, 3 lạy)\n\n` +
      `- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\n` +
      `- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.\n` +
      `- Con kính lạy Ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.\n` +
      `- Con kính lạy Thần Tài vị tiền, Ngài Bản gia Thổ Địa Long Mạch Tôn thần.\n\n` +
      `Tín chủ con là: ${ctx.ownerName}, sinh năm ${ctx.birthYear}.\n` +
      `Ngụ tại: ${ctx.address}.\n\n` +
      `Hôm nay là ngày ${day.lunar.day} tháng ${day.lunar.month} năm ${day.lunar.yearName} (Dương lịch: ${day.solar.date}).\n` +
      `Tín chủ con thành tâm sửa biện hương hoa, lễ vật, kim ngân trà quả, bộ tam sên, thắp nén tâm hương dâng lên trước án.\n` +
      `Cúi xin Thần Tài – Thổ Địa thương xót tín chủ, giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật, phù trì cho gia chủ buôn may bán đắt, tài lộc hanh thông, gia đạo bình an, vạn sự cát tường.\n\n` +
      `Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.\n` +
      `Nam mô A Di Đà Phật! (3 lần, 3 lạy)`;

    return {
      reply:
        `✦ HƯỚNG DẪN SẮM MÂM LỄ THẦN TÀI – ÔNG ĐỊA CHUẨN ${regionName.toUpperCase()}\n` +
        `1. Bộ Tam Sên: 1 miếng thịt ba chỉ luộc (hoặc heo quay), 1 quả trứng vịt luộc, 1 con tôm (hoặc cua) luộc.\n` +
        `2. Cá lóc nướng trui nguyên con (đặc trưng Miền Nam ngày Vía Thần Tài mùng 10) hoặc xôi gấc, gà luộc.\n` +
        `3. Hoa tươi (hoa cúc vàng / hoa đồng tiền), mâm ngũ quả, 1 hũ gạo, 1 hũ muối, 5 chén nước, 1 đĩa tỏi 5 củ.\n` +
        `4. Nhang trầm sạch (thắp 3 hoặc 5 nén), đèn cầy và 1 bộ giấy tiền vàng mã Thần Tài.\n\n` +
        `📜 Tôi đã soạn sẵn bài Văn Khấn Thần Tài điền tên gia chủ ${ctx.ownerName} bên dưới — bấm "Đưa vào Sớ A4" để xem bản Sớ hoa văn và in ngay!`,
      suggestedPrayer,
    };
  }

  // 3. Vehicle blessing / Cúng xe
  if (q.includes("xe") || q.includes("ô tô") || q.includes("xe máy")) {
    const suggestedPrayer =
      `Nam mô A Di Đà Phật! (3 lần, 3 lạy)\n\n` +
      `- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\n` +
      `- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.\n` +
      `- Con kính lạy Ngài Bản cảnh Thành Hoàng, Ngài Bản xứ Thổ Địa, Ngài Bản gia Táo Quân cùng các chư vị Tôn thần cai quản khu vực này.\n\n` +
      `Tín chủ con là: ${ctx.ownerName}, sinh năm ${ctx.birthYear}.\n` +
      `Ngụ tại: ${ctx.address}.\n\n` +
      `Hôm nay là ngày ${day.lunar.day} tháng ${day.lunar.month} năm ${day.lunar.yearName} (Dương lịch: ${day.solar.date}).\n` +
      `Nhân dịp gia đình con mới mua phương tiện đi lại / làm ăn, tín chủ con thành tâm sắm sửa hương hoa, trà quả, mâm lễ dâng lên trước án.\n` +
      `Cúi xin chư vị Tôn thần chứng giám lòng thành, phù hộ độ trì cho chủ xe và mọi người ngồi trên xe đi đến nơi, về đến chốn, thượng lộ bình an, tay lái vững vàng, tránh mọi tai ương bất trắc, công việc làm ăn thuận buồm xuôi gió.\n\n` +
      `Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.\n` +
      `Nam mô A Di Đà Phật! (3 lần, 3 lạy)`;

    return {
      reply:
        `✦ HƯỚNG DẪN CÚNG XE MỚI MUA CHUẨN CỔ TRUYỀN (${regionName})\n` +
        `• Thời gian: Nên cúng vào Giờ Hoàng Đạo trong ngày (${hdHours}).\n` +
        `• Vị trí: Đặt bàn lễ ngoài sân, hướng đầu xe quay ra hướng tốt (Hỷ Thần: ${day.directions.hyThan}, Tài Thần: ${day.directions.taiThan}).\n` +
        `• Lễ vật: 1 bình hoa tươi, 1 đĩa ngũ quả, 1 đĩa xôi hoặc gà luộc (hoặc lễ chay tùy tâm), 3 chén trà, 3 chén rượu, 1 ly nước lọc, đĩa gạo muối và giấy tiền vàng mã.\n\n` +
        `📜 Bài khấn cúng xe đã điền sẵn họ tên gia chủ ${ctx.ownerName} và ngày ${day.lunar.day}/${day.lunar.month} ÂL — bạn có thể bấm "Đưa vào Sớ A4" để in hoặc lưu ảnh Zalo!`,
      suggestedPrayer,
    };
  }

  // 4. Default: Mùng 1 / Rằm / Custom prayer or general Gia Lễ advice
  const suggestedPrayer =
    `Nam mô A Di Đà Phật! (3 lần, 3 lạy)\n\n` +
    `- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\n` +
    `- Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.\n` +
    `- Con kính lạy Ngài Bản cảnh Thành Hoàng, Ngài Bản xứ Thổ Địa, Ngài Bản gia Táo Quân cùng chư vị Tôn thần.\n` +
    `- Con kính lạy Tổ tiên nội ngoại họ hàng, chư vị Hương linh gia tiên.\n\n` +
    `Tín chủ (chúng) con là: ${ctx.ownerName}, sinh năm ${ctx.birthYear}.\n` +
    `Ngụ tại: ${ctx.address}.\n\n` +
    `Hôm nay là ngày ${day.lunar.day} tháng ${day.lunar.month} năm ${day.lunar.yearName} (Dương lịch: ${day.solar.date}), ngày ${day.lunar.dayName}.\n` +
    `Tín chủ con thành tâm sửa biện hương hoa, lễ vật, trà quả thắp nén tâm hương dâng lên trước án, kính mời chư vị Tôn thần và Gia tiên tiền tổ giáng lâm chứng giám.\n` +
    `Cúi xin các Ngài thương xót phù hộ độ trì cho toàn thể gia quyến chúng con sức khỏe dồi dào, tâm trí an nhiên, gia đạo hòa thuận, công việc hanh thông, bốn mùa không hạn ách, tám tiết hưởng điềm lành.\n\n` +
    `Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.\n` +
    `Nam mô A Di Đà Phật! (3 lần, 3 lạy)`;

  return {
    reply:
      `✦ TƯ VẤN GIA LỄ & SOẠN VĂN KHẤN (${regionName})\n` +
      `• Ngày hành lễ đang chọn: ${day.solar.date} (Âm lịch: ${day.lunar.day}/${day.lunar.month} năm ${day.lunar.yearName}, ngày ${day.lunar.dayName}).\n` +
      `• Giờ Hoàng Đạo tốt trong ngày: ${hdHours}.\n` +
      `• Nguyên tắc cốt lõi: "Tâm thành tất ứng" — trước khi khấn nên bao sái ban thờ gọn gàng, ăn mặc chỉnh tề, thắp số nén hương lẻ (1 hoặc 3 nén), vái 3 vái rồi đọc văn khấn trang nghiêm, rõ ràng.\n\n` +
      `📜 Tôi đã soạn sẵn bài Văn Khấn chuẩn cổ truyền điền sẵn tên gia chủ ${ctx.ownerName} & địa chỉ ${ctx.address}. Bạn bấm nút "Đưa vào Sớ A4" bên dưới để xem bản Sớ hoa văn đẹp và in ngay!`,
    suggestedPrayer,
  };
}

router.post("/ai-assistant", async (req, res) => {
  const { prompt, context } = req.body as {
    prompt?: string;
    context?: {
      ownerName?: string;
      birthYear?: number;
      region?: string;
      address?: string;
      selectedDate?: string;
    };
  };

  if (!prompt || !prompt.trim()) {
    res.status(400).json({ error: "Vui lòng nhập câu hỏi hoặc yêu cầu." });
    return;
  }

  const ctx = {
    ownerName: context?.ownerName || "Nguyễn Văn An",
    birthYear: Number(context?.birthYear) || 1990,
    region: context?.region || "BAC",
    address: context?.address || "Hà Nội",
    selectedDate: context?.selectedDate || new Date().toISOString().slice(0, 10),
  };

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (apiKey) {
    try {
      const [y, m, d] = ctx.selectedDate.split("-").map(Number);
      const day = getFullDayInfo(y || 2026, m || 1, d || 1);
      const systemInstruction =
        `Bạn là Trợ Lý Gia Lễ & Lịch Việt cổ truyền (chuyên gia về Lịch Vạn Niên, Văn Khấn Cổ Truyền Việt Nam, Phong tục 3 miền Bắc – Trung – Nam).\n` +
        `Thông tin gia chủ: Họ tên ${ctx.ownerName}, sinh năm ${ctx.birthYear}, vùng ${REGION_LABEL[ctx.region] || "Miền Bắc"}, địa chỉ: ${ctx.address}.\n` +
        `Dữ liệu ngày đang xem (${day.solar.date}): Âm lịch ${day.lunar.day}/${day.lunar.month} năm ${day.lunar.yearName}, ngày ${day.lunar.dayName}, Nạp âm ${day.lunar.napAm.name}, Trực ${day.truc.name}, Sao ${day.sao.name}, ${day.dayStatus.isHoangDao ? "Ngày Hoàng Đạo" : "Ngày Hắc Đạo"} (${day.dayStatus.starName}).\n` +
        `Trả lời bằng tiếng Việt trang trọng, chuẩn xác, ngắn gọn, dễ áp dụng. Nếu người dùng yêu cầu soạn văn khấn, hãy viết đầy đủ bài khấn bắt đầu bằng "Nam mô A Di Đà Phật! (3 lần, 3 lạy)" và điền sẵn thông tin gia chủ.`;

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2048,
              thinkingConfig: { thinkingBudget: 0 },
            },
          }),
        }
      );

      if (resp.ok) {
        const json = (await resp.json()) as {
          candidates?: Array<{
            finishReason?: string;
            content?: { parts?: Array<{ text?: string; thought?: boolean }> };
          }>;
        };
        const parts = json.candidates?.[0]?.content?.parts || [];
        const rawText = parts
          .filter((p) => !p.thought && typeof p.text === "string")
          .map((p) => p.text)
          .join("\n")
          .trim();

        // Guard against rare truncated responses (< 40 chars)
        if (rawText.length >= 40) {
          const cleanText = rawText.replace(/\*\*/g, "");
          const hasPrayer =
            cleanText.includes("Nam mô A Di Đà Phật") ||
            prompt.toLowerCase().includes("văn khấn") ||
            prompt.toLowerCase().includes("bài khấn") ||
            prompt.toLowerCase().includes("sớ");
          res.json({
            reply: cleanText,
            suggestedPrayer: hasPrayer ? cleanText : undefined,
            provider: "gemini",
          });
          return;
        }
      }
    } catch {
      // Fallback to grounded local assistant below
    }
  }

  const local = buildLocalGroundedReply(prompt, ctx);
  res.json({ ...local, provider: "local-grounded" });
});

router.get("/categories", async (_req, res) => {
  const categories = await prisma.prayerCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { prayers: true } },
    },
  });
  res.json({ categories });
});

router.get("/", async (req, res) => {
  const categoryId = req.query.categoryId as string | undefined;
  const q = (req.query.q as string | undefined)?.trim();

  const where: Record<string, unknown> = {};
  if (categoryId) where.categoryId = categoryId;
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { meaning: { contains: q } },
      { content: { contains: q } },
    ];
  }

  const prayers = await prisma.prayer.findMany({
    where,
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    include: { category: { select: { id: true, name: true, slug: true } } },
  });
  res.json({ prayers });
});

router.get("/customs/list", async (req, res) => {
  const region = req.query.region as string | undefined;
  const topic = req.query.topic as string | undefined;
  const q = (req.query.q as string | undefined)?.trim();

  const where: Record<string, unknown> = {};
  if (region && region !== "ALL") where.region = region;
  if (topic && topic !== "ALL") where.topic = topic;
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { summary: { contains: q } },
      { tags: { contains: q } },
    ];
  }

  const customs = await prisma.folkCustom.findMany({
    where,
    orderBy: { title: "asc" },
  });
  res.json({ customs });
});

router.get("/tips/list", async (req, res) => {
  const category = req.query.category as string | undefined;
  const q = (req.query.q as string | undefined)?.trim();

  const where: Record<string, unknown> = {};
  if (category && category !== "ALL") where.category = category;
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { content: { contains: q } },
    ];
  }

  const tips = await prisma.householdTip.findMany({
    where,
    orderBy: { category: "asc" },
  });
  const categories = Array.from(new Set(tips.map((t) => t.category)));
  res.json({ tips, categories });
});

router.get("/:slug", async (req, res) => {
  const prayer = await prisma.prayer.findUnique({
    where: { slug: String(req.params.slug) },
    include: { category: true },
  });
  if (!prayer) {
    res.status(404).json({ error: "Không tìm thấy bài văn khấn." });
    return;
  }
  res.json({ prayer });
});

export default router;
