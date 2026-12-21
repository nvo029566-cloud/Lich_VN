"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Sparkles, Send, Copy, Check, FileText, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/context/AppContext";

interface AiMessage {
  role: "user" | "assistant";
  text: string;
  suggestedPrayer?: string;
  provider?: "gemini" | "local-grounded";
}

const QUICK_PROMPTS = [
  "Soạn văn khấn cúng Mùng 1 / Rằm tại gia ngắn gọn chuẩn cổ truyền",
  "Hôm nay có phải ngày tốt để động thổ, khai trương hay xuất hành không?",
  "Hướng dẫn sắm mâm lễ cúng Thần Tài – Ông Địa mùng 10 chuẩn vùng miền",
  "Soạn bài khấn cúng xe mới mua (ô tô / xe máy) đầy đủ tên gia chủ",
  "Cách xem tuổi xông đất và hướng xuất hành đầu năm mới",
];

export function AiGiaLeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { profile, selectedDate } = useApp();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      role: "assistant",
      text: `Kính chào gia chủ ${profile.ownerName} (sinh năm ${profile.birthYear}).\n\nTôi là Trợ Lý AI Gia Lễ & Lịch Việt — có thể tra cứu ngày giờ Hoàng Đạo, hướng dẫn sắm mâm lễ 3 miền Bắc – Trung – Nam, giải đáp phong tục và soạn bài văn khấn chuẩn theo tên, tuổi, địa chỉ của gia đình để đưa thẳng vào Sớ A4.`,
    },
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!open) return null;

  const sendPrompt = async (promptText: string) => {
    const q = promptText.trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);
    try {
      const res = await apiFetch<{
        reply: string;
        suggestedPrayer?: string;
        provider: "gemini" | "local-grounded";
      }>("/prayers/ai-assistant", {
        method: "POST",
        body: JSON.stringify({
          prompt: q,
          context: {
            ownerName: profile.ownerName,
            birthYear: profile.birthYear,
            region: profile.region,
            address: profile.address,
            selectedDate,
          },
        }),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.reply,
          suggestedPrayer: res.suggestedPrayer,
          provider: res.provider,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            err instanceof Error
              ? `Không thể kết nối Trợ Lý AI: ${err.message}`
              : "Không thể kết nối Trợ Lý AI lúc này.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // ignore
    }
  };

  const handleSendToSoA4 = (prayerText: string) => {
    try {
      localStorage.setItem(
        "lv_ai_custom_prayer",
        JSON.stringify({
          title: "SỚ VĂN KHẤN SOẠN THEO YÊU CẦU GIA CHỦ",
          body: prayerText,
          createdAt: Date.now(),
        })
      );
      window.dispatchEvent(new CustomEvent("lv-ai-prayer-ready"));
    } catch {
      // ignore
    }
    onClose();
    router.push("/van-khan");
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border-2 border-[#C28E3A] bg-[#FAF3E3] shadow-2xl"
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 text-[#FEF3C7]"
          style={{
            background: "linear-gradient(90deg, #6D1212 0%, #991B1B 50%, #6D1212 100%)",
            borderBottom: "2px solid #F59E0B",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FDE68A]/70 bg-[#450A0A] text-[#FDE047]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-serif-vn text-[15px] font-bold leading-tight">
                Trợ Lý AI Gia Lễ &amp; Lịch Việt
              </h2>
              <p className="text-[11px] text-[#FDE68A]/90">
                Hỏi ngày tốt, sắm lễ 3 miền &amp; soạn văn khấn tự điền tên
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FDE68A]/45 bg-black/25 hover:bg-black/40"
            aria-label="Đóng Trợ Lý AI"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Prompts */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#C28E3A]/45 bg-[#F5E8CE] px-3 py-2">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendPrompt(q)}
              disabled={loading}
              className="shrink-0 rounded-full border border-[#C28E3A] bg-[#FFFDF8] px-3 py-1 text-[11px] font-bold text-[#7F1D1D] transition hover:bg-[#FEF3C7] disabled:opacity-50"
            >
              ✦ {q.length > 42 ? `${q.slice(0, 42)}…` : q}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-[13px]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-xs ${
                  m.role === "user"
                    ? "rounded-tr-sm bg-[#8B1E1E] font-medium text-[#FEF3C7]"
                    : "rounded-tl-sm border border-[#C28E3A]/70 bg-[#FFFDF8] text-[#1C130B]"
                }`}
              >
                {m.text}
                {m.role === "assistant" && m.provider && (
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#C28E3A]/35 pt-2 text-[10.5px]">
                    <span className="font-semibold text-[#8B6B4A]">
                      {m.provider === "gemini"
                        ? "✦ Nguồn: Gemini AI + Lịch Vạn Niên"
                        : "✦ Nguồn: Hệ tri thức Lịch Việt & Ngọc Hạp"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(m.suggestedPrayer || m.text, idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#C28E3A]/60 bg-[#FAF3E3] px-2 py-1 font-bold text-[#7F1D1D] hover:bg-[#FEF3C7]"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-700" /> Đã chép
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Sao chép
                          </>
                        )}
                      </button>
                      {m.suggestedPrayer && (
                        <button
                          type="button"
                          onClick={() => handleSendToSoA4(m.suggestedPrayer!)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E1E] px-2.5 py-1 font-bold text-[#FEF3C7] hover:bg-[#7F1D1D]"
                        >
                          <FileText className="h-3 w-3 text-[#FDE047]" /> Đưa vào Sớ A4
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 rounded-xl border border-[#C28E3A]/50 bg-[#FFFDF8] px-3 py-2 text-xs font-semibold text-[#7F1D1D]">
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang tra cứu Lịch Vạn Niên &amp; soạn nội dung chuẩn cổ truyền...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input Footer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(input);
          }}
          className="flex items-center gap-2 border-t border-[#C28E3A]/60 bg-[#F5E8CE] p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập câu hỏi hoặc yêu cầu soạn văn khấn..."
            className="flex-1 rounded-xl border border-[#C28E3A] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1C130B] outline-none focus:border-[#8B1E1E]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="vn-btn-primary flex items-center gap-1.5 px-3.5 py-2 text-xs disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" /> Gửi
          </button>
        </form>
      </div>
    </div>
  );
}
