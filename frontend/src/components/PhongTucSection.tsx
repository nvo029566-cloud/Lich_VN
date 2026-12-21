"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Share2 } from "lucide-react";
import type { RegionKey } from "@/lib/vankhanData";
import {
  PHONG_TUC_TOPICS,
  PHONG_TUC_QUICK_TAGS,
  PHONG_TUC_ARTICLES,
  type PhongTucArticle,
} from "@/lib/phongTucData";
import { PHONG_TUC_EXTRA_A } from "@/lib/phongTucExtraA";
import { PHONG_TUC_EXTRA_B } from "@/lib/phongTucExtraB";

const ALL_PHONG_TUC_240: PhongTucArticle[] = [
  ...PHONG_TUC_ARTICLES,
  ...PHONG_TUC_EXTRA_A,
  ...PHONG_TUC_EXTRA_B,
];

interface PhongTucSectionProps {
  profileRegion: RegionKey;
  onOpenSoTemplate: (soTemplateId?: string) => void;
}

const REGION_DISPLAY: Record<RegionKey, { title: string; short: string }> = {
  BAC: { title: "Miền Bắc (Bắc Bộ)", short: "Miền Bắc" },
  TRUNG: { title: "Miền Trung (Nghệ Tĩnh • Huế • Nam Trung Bộ)", short: "Miền Trung" },
  NAM: { title: "Miền Nam & Miền Tây Nam Bộ", short: "Miền Nam" },
};

const INITIAL_VISIBLE = 24;

export function PhongTucSection({
  profileRegion,
  onOpenSoTemplate,
}: PhongTucSectionProps) {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState<"ALL" | RegionKey>("ALL");
  const [topicFilter, setTopicFilter] = useState<string>("Tất cả chủ đề");
  const [activeId, setActiveId] = useState<string>(ALL_PHONG_TUC_240[0].id);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  const articleTopRef = useRef<HTMLElement | null>(null);

  const filteredArticles = useMemo<PhongTucArticle[]>(() => {
    const q = search.trim().toLowerCase();
    return ALL_PHONG_TUC_240.filter((a) => {
      if (topicFilter !== "Tất cả chủ đề" && a.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.narrative.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.regions.BAC.toLowerCase().includes(q) ||
        a.regions.TRUNG.toLowerCase().includes(q) ||
        a.regions.NAM.toLowerCase().includes(q)
      );
    });
  }, [search, topicFilter]);

  const activeArticle = useMemo<PhongTucArticle | null>(() => {
    return (
      ALL_PHONG_TUC_240.find((a) => a.id === activeId) ||
      filteredArticles[0] ||
      ALL_PHONG_TUC_240[0] ||
      null
    );
  }, [activeId, filteredArticles]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return ALL_PHONG_TUC_240.filter(
      (a) => a.topic === activeArticle.topic && a.id !== activeArticle.id
    ).slice(0, 6);
  }, [activeArticle]);

  const highlightedRegion: RegionKey =
    regionFilter !== "ALL" ? regionFilter : profileRegion;

  const isAnyFilterActive =
    search.trim().length > 0 ||
    topicFilter !== "Tất cả chủ đề" ||
    regionFilter !== "ALL";

  const handleSelectTopic = (topic: string) => {
    setTopicFilter(topic);
    setVisibleCount(INITIAL_VISIBLE);
    const firstMatch = ALL_PHONG_TUC_240.find(
      (a) => topic === "Tất cả chủ đề" || a.topic === topic
    );
    if (firstMatch) setActiveId(firstMatch.id);
  };

  const handleSelectArticle = (id: string) => {
    setActiveId(id);
    setShareCopied(false);
    setTimeout(() => {
      articleTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  const handleResetAll = () => {
    setSearch("");
    setTopicFilter("Tất cả chủ đề");
    setRegionFilter("ALL");
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleShare = () => {
    if (!activeArticle) return;
    navigator.clipboard?.writeText(
      `${activeArticle.title}\n\n${activeArticle.summary}\n\n— Lịch Việt & Gia Lễ`
    );
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2600);
  };

  const visibleList = filteredArticles.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredArticles.length - visibleCount);

  return (
    <div className="space-y-3.5">
      {/* 1. HEADER CARD — exact match to .folk-card-ornate on lichvietvn.com */}
      <section
        className="rounded-2xl border-[1.5px] border-[#C28E3A] bg-[#FFFDF7] p-3.5 shadow-sm space-y-3"
        style={{
          boxShadow: "0 6px 18px rgba(92, 58, 33, 0.08), inset 0 0 0 1px rgba(254, 243, 199, 0.7)",
        }}
      >
        {/* Top Row: 44x44 Crest + Eyebrow & Title + Stamp Badge */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5">
            {/* 44x44 Traditional Book & Star Seal SVG Crest */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="42" height="42" rx="10" fill="#8B1E1E" stroke="#D97706" strokeWidth="1.8" />
              <rect x="4.5" y="4.5" width="35" height="35" rx="7" fill="#FAF3E3" stroke="#C28E3A" strokeWidth="1.2" />
              <path
                d="M11 15.5 C15 14 19 14.5 22 16.5 C25 14.5 29 14 33 15.5 V29.5 C29 28 25 28.5 22 30.5 C19 28.5 15 28 11 29.5 Z"
                fill="#FFFBEB"
                stroke="#8B1E1E"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line x1="22" y1="16.5" x2="22" y2="30.5" stroke="#8B1E1E" strokeWidth="1.4" />
              <circle cx="31.5" cy="12.5" r="5.5" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.3" />
              <text x="31.5" y="15.3" textAnchor="middle" fontSize="8" fill="#FEF08A" fontWeight="bold">
                ✦
              </text>
            </svg>

            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#991B1B]">
                ✦ WIKI VĂN HÓA DÂN GIAN • BẮC – TRUNG – NAM
              </div>
              <h2 className="mt-0.5 font-serif-vn text-[18px] font-black leading-tight text-[#7F1D1D]">
                Bách Khoa Phong Tục Việt Nam
              </h2>
            </div>
          </div>

          {/* Right Rectangular Seal Stamp Badge */}
          <span className="shrink-0 rounded-md border-[1.8px] border-double border-[#991B1B] bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-black tracking-wide text-[#991B1B]">
            {ALL_PHONG_TUC_240.length} BÀI
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-[13px] leading-[1.52] text-[#4A3525]">
          Tra cứu nguồn gốc, ý nghĩa và sự khác biệt thú vị giữa{" "}
          <strong className="text-[#2B1810]">Miền Bắc – Miền Trung – Miền Nam</strong> trong Cưới hỏi, Lễ Tết, Làm nhà, Đầy tháng, Thờ cúng &amp; Gia phong người Việt.
        </p>

        {/* Search Input with inline Xóa button */}
        <div className="relative">
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(INITIAL_VISIBLE);
            }}
            placeholder="Tìm phong tục (VD: dạm ngõ, ông táo, mâm ngũ quả, nhập trạch...)"
            className="w-full rounded-[10px] border-[1.8px] border-[#991B1B] bg-[#FFFBEB] py-2.5 pl-3 pr-16 text-[13.5px] font-bold text-[#1C140D] placeholder:font-medium placeholder:text-[#8C6D46] focus:outline-none"
          />
          {search.trim().length > 0 && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-[6px] bg-[#991B1B] px-2.5 py-1 text-[11.5px] font-extrabold text-[#FEF3C7] hover:bg-[#7F1D1D]"
            >
              Xóa
            </button>
          )}
        </div>

        {/* 8 Quick Tag Chips */}
        <div className="flex flex-wrap gap-1.5">
          {PHONG_TUC_QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearch(tag);
                setTopicFilter("Tất cả chủ đề");
                setVisibleCount(INITIAL_VISIBLE);
              }}
              className="rounded-full border border-[#D6B887] bg-[#FAF1DE] px-2.5 py-1 text-[11.5px] font-bold text-[#5C3A21] transition hover:border-[#991B1B] hover:text-[#991B1B]"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* 4-Column Region Filter Pills */}
        <div className="grid grid-cols-4 gap-1.5">
          {(
            [
              { id: "ALL", label: "3 Miền" },
              { id: "BAC", label: "Miền Bắc" },
              { id: "TRUNG", label: "Miền Trung" },
              { id: "NAM", label: "Miền Nam" },
            ] as const
          ).map((r) => {
            const isActive = regionFilter === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegionFilter(r.id)}
                className={`rounded-[8px] px-1 py-2 text-[12.5px] font-extrabold transition ${
                  isActive
                    ? "border-[1.6px] border-[#991B1B] bg-[#991B1B] text-[#FEF3C7] shadow-sm"
                    : "border border-[#C28E3A] bg-[#FFFDF7] text-[#3E2716] hover:bg-[#FAF1DE]"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        {/* 10 Topic Filter Pills with Counts */}
        <div className="flex flex-wrap gap-1.5">
          {PHONG_TUC_TOPICS.map((topic) => {
            const active = topicFilter === topic;
            const count =
              topic === "Tất cả chủ đề"
                ? ALL_PHONG_TUC_240.length
                : ALL_PHONG_TUC_240.filter((a) => a.topic === topic).length;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handleSelectTopic(topic)}
                className={`rounded-full px-3 py-1.5 text-[12px] font-extrabold transition ${
                  active
                    ? "border border-[#991B1B] bg-[#991B1B] text-[#FEF3C7] shadow-sm"
                    : "border border-[#D6B887] bg-[#FFFDF7] text-[#3E2716] hover:bg-[#FAF1DE]"
                }`}
              >
                {topic} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. MAIN ARTICLE CARD — exact match to <article class="folk-card-ornate"> */}
      {activeArticle && (
        <article
          ref={articleTopRef}
          className="scroll-mt-4 rounded-2xl border-[1.5px] border-[#C28E3A] bg-[#FFFDF7] p-4 shadow-sm space-y-3.5"
        >
          {/* Top Meta & Share Action Row */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C28E3A] bg-[#FAF1DE] px-2.5 py-1 text-[12px] font-extrabold text-[#7F1D1D]">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#991B1B] text-[8px] text-[#FEF08A]">
                  ✦
                </span>
                {activeArticle.topic}
              </span>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-[8px] border-[1.2px] border-[#991B1B] bg-[#FFFDF7] px-2.5 py-1 text-[12px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FAF1DE]"
              >
                <Share2 className="h-3.5 w-3.5" />
                Chia sẻ bài
              </button>
            </div>

            {shareCopied && (
              <div className="rounded-lg border border-[#16A34A]/50 bg-[#F0FDF4] px-3 py-1.5 text-[12px] font-bold text-[#166534]">
                ✓ Đã sao chép nội dung bài viết để gửi cho người thân!
              </div>
            )}
          </div>

          {/* Article Title */}
          <h3 className="font-serif-vn text-[19px] font-black leading-[1.36] text-[#7F1D1D]">
            {activeArticle.title}
          </h3>

          {/* Section 3: TÓM LƯỢC CỐT LÕI (gold gradient + 4px crimson left bar) */}
          <div
            className="rounded-[10px] border-[1.5px] border-[#D97706] border-l-[4px] border-l-[#991B1B] p-3"
            style={{
              background: "linear-gradient(180deg, #FFFBEB 0%, #FAF1DE 100%)",
            }}
          >
            <div className="text-[11px] font-black uppercase tracking-wider text-[#991B1B]">
              ✦ TÓM LƯỢC CỐT LÕI
            </div>
            <p className="mt-1 text-[13.5px] font-semibold leading-[1.58] text-[#2B1810]">
              {activeArticle.summary}
            </p>
          </div>

          {/* Section 4: ĐỐI CHIẾU THỰC HÀNH 3 MIỀN BẮC – TRUNG – NAM */}
          {activeArticle.has3RegionCompare && (
            <div className="rounded-[11px] border-[1.5px] border-[#C28E3A] bg-[#FFFDF7] p-3 space-y-2.5">
              <div className="font-serif-vn text-[12.5px] font-black uppercase tracking-wide text-[#7F1D1D]">
                ✦ ĐỐI CHIẾU THỰC HÀNH 3 MIỀN BẮC – TRUNG – NAM
              </div>

              <div className="space-y-2">
                {(["BAC", "TRUNG", "NAM"] as const).map((rKey) => {
                  const isHighlighted = highlightedRegion === rKey;
                  return (
                    <div
                      key={rKey}
                      className={`rounded-[9px] p-3 text-[13.5px] leading-[1.58] transition ${
                        isHighlighted
                          ? "border-[1.5px] border-[#D97706] bg-[#FEF3C7]"
                          : "border border-[#E5D5B7] bg-[#FAF5E8]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extrabold text-[#7F1D1D]">
                          {REGION_DISPLAY[rKey].title}
                        </span>
                        {isHighlighted && (
                          <span className="rounded-full bg-[#991B1B] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#FEF3C7]">
                            Vùng đang chọn ({REGION_DISPLAY[rKey].short})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[#2B1810]">{activeArticle.regions[rKey]}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 5: Main Narrative Body (structured headings + bullets + rich prose) */}
          <div className="space-y-2.5 text-[14px] leading-[1.72] text-[#1C140D]">
            {activeArticle.narrative.split("\n").map((line, idx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;
              const isHeading = /^[1-4]\.\s+/.test(trimmed);
              const isBullet = trimmed.startsWith("• ");
              if (isHeading) {
                return (
                  <h4
                    key={idx}
                    className="pt-1.5 font-serif-vn text-[15px] font-black text-[#7F1D1D]"
                  >
                    {trimmed}
                  </h4>
                );
              }
              if (isBullet) {
                return (
                  <p key={idx} className="pl-3 text-[#2B1810]">
                    <span className="mr-1.5 font-bold text-[#991B1B]">•</span>
                    {trimmed.slice(2)}
                  </p>
                );
              }
              return <p key={idx}>{trimmed}</p>;
            })}
          </div>

          {/* Section 6: GÓC NHÌN VĂN MINH & ỨNG DỤNG THỜI NAY (Green callout box) */}
          <div className="rounded-[10px] border-[1.4px] border-[#16A34A] bg-[#F0FDF4] p-3">
            <div className="text-[11.5px] font-black uppercase tracking-wider text-[#166534]">
              ✦ GÓC NHÌN VĂN MINH &amp; ỨNG DỤNG THỜI NAY
            </div>
            <p className="mt-1 text-[13.5px] leading-[1.58] text-[#14532D]">
              {activeArticle.modernView}
            </p>
          </div>

          {/* Section 7: GIẢI ĐÁP NHANH CÂU HỎI THƯỜNG GẶP (FAQ Cards) */}
          {activeArticle.faqs.length > 0 && (
            <div className="rounded-[10px] border-[1.2px] border-[#D6B887] bg-[#FAF5E8] p-3 space-y-2.5">
              <div className="font-serif-vn text-[13px] font-black uppercase tracking-wide text-[#7F1D1D]">
                ✦ GIẢI ĐÁP NHANH CÂU HỎI THƯỜNG GẶP
              </div>
              <div className="space-y-2">
                {activeArticle.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-[8px] border border-[#E5D5B7] bg-[#FFFDF7] p-2.5 text-[13.5px] leading-relaxed"
                  >
                    <div className="font-extrabold text-[#7F1D1D]">Hỏi: {faq.q}</div>
                    <div className="mt-1 text-[#2B1810]">
                      <strong className="text-[#5C3A21]">Đáp:</strong> {faq.a}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 8: CÔNG CỤ THỰC HÀNH NGAY CHO PHONG TỤC NÀY (Crimson-Gold CTA Card, NO external ads) */}
          <div
            className="rounded-[12px] border-2 border-[#F59E0B] p-3.5 space-y-2.5 shadow-md"
            style={{
              background: "linear-gradient(135deg, #6B0F14 0%, #8B1E1E 100%)",
            }}
          >
            <div>
              <div className="text-[11.5px] font-black uppercase tracking-wider text-[#FDE047]">
                ✦ CÔNG CỤ THỰC HÀNH NGAY CHO PHONG TỤC NÀY
              </div>
              <p className="mt-0.5 text-[12.5px] text-[#FEF3C7]">
                Tra cứu ngày đẹp hợp tuổi gia chủ và mở ngay bài sớ văn khấn tự động điền tên &amp; ngày Âm lịch:
              </p>
            </div>

            <div className="space-y-2">
              <Link
                href={activeArticle.ctaHref}
                className="block w-full rounded-[10px] border-[1.5px] border-[#FFFBEB] px-3.5 py-2.5 text-center text-[13.5px] font-black text-[#451A03] shadow-sm transition hover:brightness-105"
                style={{
                  background: "linear-gradient(180deg, #FEF08A 0%, #F59E0B 100%)",
                }}
              >
                {activeArticle.ctaLabel}
              </Link>

              <button
                type="button"
                onClick={() => onOpenSoTemplate(activeArticle.soTemplateId)}
                className="block w-full rounded-[10px] border-[1.2px] border-[#FDE047]/65 bg-[#FFFBEB]/15 px-3.5 py-2.5 text-center text-[13px] font-extrabold text-[#FFFBEB] transition hover:bg-[#FFFBEB]/25"
              >
                → Mở Bài Văn Khấn Cổ Truyền (Tự Điền Tên Gia Chủ &amp; In A4)
              </button>
            </div>
          </div>

          {/* Section 9: Xem Tiếp Phong Tục Cùng Chủ Đề */}
          {relatedArticles.length > 0 && (
            <div className="border-t border-dashed border-[#C28E3A] pt-3 space-y-2">
              <div className="font-serif-vn text-[13.5px] font-black text-[#7F1D1D]">
                ✦ Xem Tiếp Phong Tục Cùng Chủ Đề ({activeArticle.topic})
              </div>
              <div className="space-y-1.5">
                {relatedArticles.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => handleSelectArticle(rel.id)}
                    className="block w-full rounded-[8px] border border-[#D6B887] bg-[#FAF5E8] px-3 py-2 text-left text-[13px] font-bold text-[#3E2716] transition hover:border-[#991B1B] hover:bg-[#FEF3C7]"
                  >
                    › {rel.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      )}

      {/* 3. DANH MỤC TRA CỨU CARD — exact match to .folk-card on lichvietvn.com */}
      <section className="rounded-2xl border-[1.5px] border-[#C28E3A] bg-[#FFFDF7] p-3.5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-serif-vn text-[16px] font-black text-[#7F1D1D]">
            Danh Mục Tra Cứu ({filteredArticles.length} bài viết)
          </h3>

          {isAnyFilterActive && (
            <button
              type="button"
              onClick={handleResetAll}
              className="rounded-[7px] border border-[#C28E3A] bg-[#FAF1DE] px-2.5 py-1 text-[12px] font-extrabold text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
            >
              Hiện tất cả
            </button>
          )}
        </div>

        {visibleList.length === 0 ? (
          <div className="rounded-xl border border-[#E5D5B7] bg-[#FAF5E8] p-6 text-center text-[13px] font-semibold text-[#5C3A21]">
            Không tìm thấy bài phong tục khớp từ khóa. Hãy bấm «Hiện tất cả» để xem toàn bộ danh mục.
          </div>
        ) : (
          <div className="space-y-2">
            {visibleList.map((item) => {
              const isSelected = activeArticle?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectArticle(item.id)}
                  className={`block w-full rounded-[10px] p-3 text-left transition ${
                    isSelected
                      ? "border-[1.8px] border-[#991B1B] bg-[#FEF3C7] shadow-sm"
                      : "border-[1.2px] border-[#D6B887] bg-[#FFFDF7] hover:border-[#991B1B]/60 hover:bg-[#FAF5E8]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#991B1B]">
                      {item.topic}
                    </span>
                    {item.has3RegionCompare && (
                      <span className="rounded-full border border-[#C28E3A] bg-[#FAF1DE] px-2 py-0.5 text-[10.5px] font-extrabold text-[#78350F]">
                        Đối chiếu 3 Miền
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-serif-vn text-[14px] font-extrabold leading-snug text-[#2B1810]">
                    {item.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[#5C4028]">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {remainingCount > 0 && (
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 30)}
            className="mt-3 w-full rounded-[9px] border-[1.6px] border-[#991B1B] bg-[#FAF1DE] px-3 py-2.5 text-center text-[13.5px] font-black text-[#7F1D1D] transition hover:bg-[#FEF3C7]"
          >
            Xem thêm ({remainingCount} bài phong tục còn lại)
          </button>
        )}
      </section>
    </div>
  );
}
