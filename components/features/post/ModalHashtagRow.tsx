"use client";

import React from "react";
import { Hash, Trash2 } from "lucide-react";

const QUICK_TAGS = ["#tech", "#community", "#updates", "#lifestyle", "#ideas"];

export interface ModalHashtagRowProps {
  contentLength: number;
  onAddHashtag: (tag: string) => void;
  onClearDraft: () => void;
}

export function ModalHashtagRow({
  contentLength,
  onAddHashtag,
  onClearDraft,
}: ModalHashtagRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] text-slate-500 font-medium flex items-center gap-0.5">
          <Hash size={11} className="text-blue-400" /> Tags:
        </span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onAddHashtag(tag)}
            className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white border border-slate-700 transition"
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {contentLength > 0 && (
          <button
            type="button"
            onClick={onClearDraft}
            className="text-[10px] text-rose-400 hover:text-rose-300 transition cursor-pointer flex items-center gap-1"
            title="Clear saved draft"
          >
            <Trash2 size={11} />
            Clear draft
          </button>
        )}
        <span className="text-[10px] text-slate-500 font-mono">
          {contentLength} chars
        </span>
      </div>
    </div>
  );
}
