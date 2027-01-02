"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface CreatePostSubmitAreaProps {
  content: string;
  submitting: boolean;
  onPost: () => void;
}

export function CreatePostSubmitArea({
  content,
  submitting,
  onPost,
}: CreatePostSubmitAreaProps) {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex items-center gap-3">
      {content.trim().length > 0 && (
        <span className="text-[11px] font-mono text-slate-400 bg-[#0f172a] px-2.5 py-1 rounded-full border border-[#1f2937]/70">
          {content.length} chars • {wordCount} words
        </span>
      )}
      <button
        onClick={onPost}
        disabled={submitting}
        className="flex items-center gap-1.5 bg-blue-600 text-white font-semibold text-xs px-6 py-2.5 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-600/10 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting && <Loader2 size={13} className="animate-spin" />}
        <span>{submitting ? "Posting..." : "Post"}</span>
      </button>
    </div>
  );
}
