import type { FullDayCalendarInfo } from "@/lib/api";

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function exportDailyCalendarPoster(
  info: FullDayCalendarInfo,
  paintingUrl: string,
  paintingTitle: string
): Promise<void> {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // 1. Paper Background
  ctx.fillStyle = "#FAF3E3";
  ctx.fillRect(0, 0, W, H);

  // Outer Crimson Border + Inner Gold Hairline
  ctx.strokeStyle = "#8B1E1E";
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, W - 40, H - 40);

  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // 2. Top Vermilion Crown Banner
  const headerGrad = ctx.createLinearGradient(42, 42, W - 42, 42);
  headerGrad.addColorStop(0, "#6D1212");
  headerGrad.addColorStop(0.5, "#991B1B");
  headerGrad.addColorStop(1, "#6D1212");
  ctx.fillStyle = headerGrad;
  ctx.fillRect(42, 42, W - 84, 88);

  ctx.fillStyle = "#F59E0B";
  ctx.fillRect(42, 128, W - 84, 4);

  ctx.fillStyle = "#FEF3C7";
  ctx.font = 'bold 30px "Lora", Georgia, serif';
  ctx.textAlign = "left";
  ctx.fillText(`LỊCH VIỆT & GIA LỄ  •  TIẾT ${info.tietKhi.name.toUpperCase()}`, 70, 98);

  ctx.fillStyle = "#FDE68A";
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText(`Tháng ${info.solar.month} / ${info.solar.year}`, W - 70, 96);

  // 3. Artwork Window
  const artX = 42;
  const artY = 132;
  const artW = W - 84;
  const artH = 580;

  ctx.save();
  ctx.beginPath();
  ctx.rect(artX, artY, artW, artH);
  ctx.clip();

  const img = await loadImage(paintingUrl);
  if (img) {
    const scale = Math.max(artW / img.width, artH / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, artX + (artW - dw) / 2, artY + (artH - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = "#451A03";
    ctx.fillRect(artX, artY, artW, artH);
  }

  // Scrim overlay for high contrast date readout
  const scrim = ctx.createLinearGradient(0, artY, 0, artY + artH);
  scrim.addColorStop(0, "rgba(28,12,6,0.35)");
  scrim.addColorStop(0.45, "rgba(28,12,6,0.18)");
  scrim.addColorStop(1, "rgba(28,12,6,0.68)");
  ctx.fillStyle = scrim;
  ctx.fillRect(artX, artY, artW, artH);

  // Giant Solar Day Number
  const isSunday = info.solar.weekdayIndex === 0;
  ctx.textAlign = "center";
  ctx.font = 'bold 230px "Lora", Georgia, serif';
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#FFFFFF";
  ctx.strokeText(String(info.solar.day), W / 2, artY + 325);
  ctx.fillStyle = isSunday ? "#DC2626" : "#8B1E1E";
  ctx.fillText(String(info.solar.day), W / 2, artY + 325);

  // Weekday Pill
  const pillW = 310;
  const pillH = 56;
  const pillX = (W - pillW) / 2;
  const pillY = artY + 358;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.fillStyle = isSunday ? "#DC2626" : "#8B1E1E";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#FFFFFF";
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(info.solar.weekdayName.toUpperCase(), W / 2, pillY + 38);

  // Holiday pill if any
  if (info.holidays.length > 0) {
    const hText = info.holidays[0];
    ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
    const hw = Math.min(artW - 120, ctx.measureText(hText).width + 56);
    drawRoundedRect(ctx, (W - hw) / 2, pillY + 72, hw, 42, 21);
    ctx.fillStyle = "rgba(255, 251, 235, 0.95)";
    ctx.fill();
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#7F1D1D";
    ctx.fillText(hText, W / 2, pillY + 100);
  }

  // Painting caption bottom-right
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(254, 243, 199, 0.92)";
  ctx.fillText(`✦ ${paintingTitle}`, artX + artW - 24, artY + artH - 22);

  ctx.restore();

  // 4. Folk Proverb Box
  const provY = artY + artH;
  ctx.fillStyle = "#F9EFD7";
  ctx.fillRect(42, provY, W - 84, 176);
  ctx.fillStyle = "#C28E3A";
  ctx.fillRect(42, provY, W - 84, 2);
  ctx.fillRect(42, provY + 174, W - 84, 2);

  ctx.fillStyle = "#1C130B";
  ctx.font = 'italic 30px "Lora", Georgia, serif';
  ctx.textAlign = "center";
  const quoteLines = wrapCanvasText(ctx, `“${info.proverb.quote}”`, W - 160).slice(0, 3);
  const startQ = provY + 56 + (3 - quoteLines.length) * 14;
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startQ + idx * 40);
  });
  ctx.fillStyle = "#8B1E1E";
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`— ${info.proverb.source}`, W / 2, provY + 156);

  // 5. 3-Column Traditional Footer
  const colY = provY + 176;
  const colH = 290;
  const colW = (W - 84) / 3;

  // Left Col: Solar / Truc / Star
  ctx.fillStyle = "#F6E7CA";
  ctx.fillRect(42, colY, colW, colH);
  // Center Col: Lunar Day
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(42 + colW, colY, colW, colH);
  // Right Col: Lunar Month & Year
  ctx.fillStyle = "#F6E7CA";
  ctx.fillRect(42 + colW * 2, colY, colW, colH);

  // Vertical Dividers
  ctx.fillStyle = "rgba(194, 142, 58, 0.55)";
  ctx.fillRect(42 + colW, colY, 2, colH);
  ctx.fillRect(42 + colW * 2, colY, 2, colH);

  // Col 1 Content
  const c1x = 42 + colW / 2;
  ctx.textAlign = "center";
  ctx.fillStyle = "#8B1E1E";
  ctx.font = 'bold 22px "Lora", Georgia, serif';
  ctx.fillText("TRỰC & TIẾT KHÍ", c1x, colY + 46);
  ctx.fillStyle = "#1C130B";
  ctx.font = 'bold 38px "Lora", Georgia, serif';
  ctx.fillText(`Trực ${info.truc.name}`, c1x, colY + 114);
  ctx.fillStyle = "#4A3525";
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Sao ${info.sao.name}`, c1x, colY + 162);
  ctx.fillStyle = info.dayStatus.isHoangDao ? "#15803D" : "#9A3412";
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(info.dayStatus.starName, c1x, colY + 206);

  // Col 2 Content (Lunar Day)
  const c2x = 42 + colW * 1.5;
  ctx.fillStyle = "#8B1E1E";
  ctx.font = 'bold 22px "Lora", Georgia, serif';
  ctx.fillText("NGÀY ÂM LỊCH", c2x, colY + 46);
  ctx.fillStyle = "#8B1E1E";
  ctx.font = 'bold 88px "Lora", Georgia, serif';
  ctx.fillText(String(info.lunar.day), c2x, colY + 132);
  ctx.fillStyle = "#23150B";
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Ngày ${info.lunar.dayName}`, c2x, colY + 176);
  ctx.fillStyle = "#5C4028";
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${info.lunar.napAm.name} (${info.lunar.napAm.element})`, c2x, colY + 212);

  // Badge Hoàng Đạo / Tịnh Nhật
  const badgeText = info.dayStatus.isHoangDao ? "HOÀNG ĐẠO" : "TỊNH NHẬT";
  drawRoundedRect(ctx, c2x - 105, colY + 230, 210, 42, 8);
  ctx.fillStyle = info.dayStatus.isHoangDao ? "#F0FDF4" : "#FFF5F5";
  ctx.fill();
  ctx.strokeStyle = info.dayStatus.isHoangDao ? "#15803D" : "#B91C1C";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = info.dayStatus.isHoangDao ? "#15803D" : "#991B1B";
  ctx.font = 'bold 22px "Lora", Georgia, serif';
  ctx.fillText(badgeText, c2x, colY + 259);

  // Col 3 Content (Month / Year)
  const c3x = 42 + colW * 2.5;
  ctx.fillStyle = "#8B1E1E";
  ctx.font = 'bold 22px "Lora", Georgia, serif';
  ctx.fillText("THÁNG & NĂM", c3x, colY + 46);
  ctx.fillStyle = "#1C130B";
  ctx.font = 'bold 74px "Lora", Georgia, serif';
  ctx.fillText(`${info.lunar.month}${info.lunar.isLeap ? "N" : ""}`, c3x, colY + 126);
  ctx.fillStyle = "#23150B";
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Tháng ${info.lunar.monthName}`, c3x, colY + 176);
  ctx.fillText(`Năm ${info.lunar.yearName}`, c3x, colY + 214);

  // 6. Hoàng Đạo Hours & Footer Brand Bar
  const footY = colY + colH;
  ctx.fillStyle = "#C28E3A";
  ctx.fillRect(42, footY, W - 84, 2);

  ctx.fillStyle = "#FFF9EC";
  ctx.fillRect(42, footY + 2, W - 84, H - footY - 44);

  ctx.fillStyle = "#7F1D1D";
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("✦ GIỜ HOÀNG ĐẠO TRONG NGÀY ✦", W / 2, footY + 48);

  const hdText = info.gioHoangDao
    .map((h) => `${h.canChi} (${h.timeRange})`)
    .join("  •  ");
  ctx.fillStyle = "#1C130B";
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  const hdLines = wrapCanvasText(ctx, hdText, W - 140).slice(0, 2);
  hdLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, footY + 88 + idx * 34);
  });

  ctx.fillStyle = "#8B6B4A";
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    "Lịch Việt & Gia Lễ • Ấn Bản Cổ Truyền — Chúc Gia Chủ Một Ngày An Khang, Cát Lành",
    W / 2,
    H - 64
  );

  // Download PNG
  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.download = `To-Lich-Viet-${info.solar.date}.png`;
  link.href = dataUrl;
  link.click();
}
