"use client";

import React from "react";

export interface CreatePostArticleDetails {
  title: string;
  summary: string;
  thumbnail: string;
  url: string;
}

export interface CreatePostArticleFieldsProps {
  articleDetails: CreatePostArticleDetails;
  onChange: (details: CreatePostArticleDetails) => void;
}

export function CreatePostArticleFields({
  articleDetails,
  onChange,
}: CreatePostArticleFieldsProps) {
  return (
    <div className="rounded-xl border border-[#1f2937] bg-[#0f172a]/50 p-4 space-y-3">
      <span className="text-xs font-bold text-slate-300">Article Setup</span>
      <input
        type="text"
        placeholder="Article Title..."
        value={articleDetails.title}
        onChange={(e) => onChange({ ...articleDetails, title: e.target.value })}
        className="w-full rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-2 text-xs text-white outline-none focus:border-blue-500 font-semibold"
      />
      <input
        type="text"
        placeholder="Article Thumbnail Image URL..."
        value={articleDetails.thumbnail}
        onChange={(e) => onChange({ ...articleDetails, thumbnail: e.target.value })}
        className="w-full rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
      />
      <textarea
        placeholder="Summary/Intro description..."
        value={articleDetails.summary}
        onChange={(e) => onChange({ ...articleDetails, summary: e.target.value })}
        className="w-full h-16 rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-2 text-xs text-white outline-none focus:border-blue-500 resize-none"
      />
    </div>
  );
}
