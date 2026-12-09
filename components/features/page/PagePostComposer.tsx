"use client";

import React from "react";
import Image from "next/image";
import { Check, Image as ImageIcon, Send, X } from "lucide-react";
import { Avatar, Button } from "@/components/ui";

export type PagePostCategory = "Announcement" | "Update" | "Discussion";

export interface PagePostComposerProps {
  pageName: string;
  pageAvatar?: string | null;
  postCategory: PagePostCategory;
  onCategoryChange: (cat: PagePostCategory) => void;
  postContent: string;
  onContentChange: (content: string) => void;
  postImageUrl: string;
  onImageUrlChange: (url: string) => void;
  showImageInput: boolean;
  onToggleImageInput: () => void;
  posting: boolean;
  postSuccess: boolean;
  postError: string | null;
  onSubmit: (e: React.FormEvent) => void;
}

export function PagePostComposer({
  pageName,
  pageAvatar,
  postCategory,
  onCategoryChange,
  postContent,
  onContentChange,
  postImageUrl,
  onImageUrlChange,
  showImageInput,
  onToggleImageInput,
  posting,
  postSuccess,
  postError,
  onSubmit,
}: PagePostComposerProps) {
  return (
    <div className="rounded-2xl border border-[#1f2937] bg-[#111827] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar
            src={pageAvatar || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200"}
            name={pageName}
            size="sm"
          />
          <div>
            <span className="text-xs font-bold text-white block">Post as {pageName}</span>
            <span className="text-[10px] text-slate-400">Official Page Administrator</span>
          </div>
        </div>

        {/* Category selection tag */}
        <div className="flex items-center gap-1 bg-[#0f172a] p-1 rounded-lg border border-[#1f2937]">
          {(["Announcement", "Update", "Discussion"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`px-2 py-0.5 rounded text-[10px] font-medium transition ${
                postCategory === cat
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {postSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
          <Check size={14} />
          <span>Page post published successfully!</span>
        </div>
      )}

      {postError && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
          {postError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <textarea
            rows={3}
            placeholder={`Share an official ${postCategory.toLowerCase()} or news update for ${pageName}...`}
            value={postContent}
            onChange={(e) => onContentChange(e.target.value)}
            className="w-full rounded-xl border border-[#1f2937] bg-[#0f172a] px-3.5 py-2.5 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500 transition resize-none"
          />
          <div className="flex items-center justify-between mt-1 text-[10px] text-slate-500 px-1">
            <span>Markdown & links supported</span>
            <span>{postContent.length}/1000</span>
          </div>
        </div>

        {showImageInput && (
          <div className="flex items-center gap-2 p-2 rounded-xl bg-[#0f172a] border border-[#1f2937]">
            <ImageIcon size={14} className="text-slate-400 ml-1" />
            <input
              type="text"
              placeholder="Image URL (e.g. https://images.unsplash.com/...)"
              value={postImageUrl}
              onChange={(e) => onImageUrlChange(e.target.value)}
              className="flex-1 bg-transparent text-xs text-white outline-none placeholder:text-slate-500"
            />
            {postImageUrl && (
              <div className="flex items-center gap-2">
                <div className="relative h-7 w-7 rounded overflow-hidden border border-blue-500 shrink-0">
                  <Image src={postImageUrl} alt="preview" fill sizes="28px" className="object-cover" />
                </div>
                <button
                  type="button"
                  onClick={() => onImageUrlChange("")}
                  className="text-slate-400 hover:text-red-400 p-1"
                >
                  <X size={12} />
                </button>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-1 border-t border-[#1f2937]/50">
          <button
            type="button"
            onClick={onToggleImageInput}
            className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition ${
              showImageInput || postImageUrl
                ? "border-blue-500/50 bg-blue-500/10 text-blue-400"
                : "border-[#1f2937] bg-[#0f172a] text-slate-400 hover:text-white"
            }`}
          >
            <ImageIcon size={13} />
            <span>{showImageInput ? "Hide Photo URL" : "Attach Image"}</span>
          </button>

          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={posting || !postContent.trim()}
            loading={posting}
            leftIcon={<Send size={13} />}
          >
            {posting ? "Publishing..." : "Publish Post"}
          </Button>
        </div>
      </form>
    </div>
  );
}
