import React from "react";
import { BookOpen, ChevronUp, ChevronDown, Check, ThumbsUp, ThumbsDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, EmptyState } from "@/components/ui";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  categoryLabel: string;
}

export interface FaqCategoryOption {
  id: string;
  label: string;
}

export interface SupportFaqCardProps {
  faqs: FaqItem[];
  categories: FaqCategoryOption[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  searchQuery: string;
  openFaqIds: Record<string, boolean>;
  onToggleFaq: (id: string) => void;
  onToggleAll: () => void;
  faqFeedback: Record<string, "yes" | "no">;
  onFeedback: (faqId: string, rating: "yes" | "no") => void;
}

function highlightText(text: string, query: string) {
  if (!query.trim()) return text;
  const parts = text.split(
    new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")
  );
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="bg-blue-500/30 text-blue-200 px-0.5 rounded">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function SupportFaqCard({
  faqs,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  openFaqIds,
  onToggleFaq,
  onToggleAll,
  faqFeedback,
  onFeedback,
}: SupportFaqCardProps) {
  const allOpen = faqs.length > 0 && faqs.every((f) => openFaqIds[f.id]);

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <BookOpen size={18} className="text-blue-400" />
          Frequently Asked Questions
        </CardTitle>
        <button
          type="button"
          onClick={onToggleAll}
          className="text-xs text-blue-400 hover:text-blue-300 transition font-medium self-start sm:self-auto cursor-pointer"
        >
          {allOpen ? "Collapse All" : "Expand All"}
        </button>
      </CardHeader>

      {/* Category Filter Chips */}
      <div className="px-5 pb-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[#111827] text-slate-300 border border-[#1f2937] hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <CardContent className="space-y-3">
        {faqs.length > 0 ? (
          faqs.map((faq) => {
            const isOpen = !!openFaqIds[faq.id];
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-[#1f2937] bg-[#0f172a]/50 overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => onToggleFaq(faq.id)}
                  className="flex w-full items-center justify-between p-3.5 text-left font-bold text-xs text-slate-200 hover:text-white transition cursor-pointer"
                >
                  <div className="flex items-center gap-2 flex-1 pr-2">
                    <span>{highlightText(faq.question, searchQuery)}</span>
                    <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                      {faq.categoryLabel}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp size={16} className="text-blue-400 shrink-0" />
                  ) : (
                    <ChevronDown size={16} className="text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-[#1f2937] p-3.5 text-xs text-slate-300 leading-relaxed bg-[#0b0f19] space-y-3">
                    <p>{highlightText(faq.answer, searchQuery)}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                      <span>Was this answer helpful?</span>
                      {faqFeedback[faq.id] ? (
                        <span className="text-emerald-400 font-medium flex items-center gap-1">
                          <Check size={12} /> Thank you for your feedback!
                        </span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onFeedback(faq.id, "yes")}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/60 hover:bg-emerald-500/20 hover:text-emerald-300 text-slate-400 transition cursor-pointer"
                          >
                            <ThumbsUp size={11} />
                            <span>Yes</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onFeedback(faq.id, "no")}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/60 hover:bg-rose-500/20 hover:text-rose-300 text-slate-400 transition cursor-pointer"
                          >
                            <ThumbsDown size={11} />
                            <span>No</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <EmptyState
            title="No matching questions"
            description="Try selecting a different category or clearing search."
          />
        )}
      </CardContent>
    </Card>
  );
}
