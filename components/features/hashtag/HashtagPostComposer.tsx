"use client";

import React from "react";
import { Plus, Send } from "lucide-react";
import { Avatar, Button } from "@/components/ui";

export interface HashtagPostComposerProps {
  tag: string;
  userAvatar?: string | null;
  userName?: string | null;
  newPostText: string;
  onTextChange: (text: string) => void;
  isPosting: boolean;
  postError: string | null;
  onSubmit: (e: React.FormEvent) => void;
}

export function HashtagPostComposer({
  tag,
  userAvatar,
  userName,
  newPostText,
  onTextChange,
  isPosting,
  postError,
  onSubmit,
}: HashtagPostComposerProps) {
  return (
    <div className="rounded-2xl border border-[#1f2937] bg-[#111827] p-4 space-y-3 shadow-lg">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
        <Plus size={14} className="text-blue-400" />
        <span>Publish to #{tag}</span>
      </div>

      {postError && (
        <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
          {postError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <div className="flex gap-2.5 items-center">
          <Avatar
            src={userAvatar || "https://images.unsplash.com/photo-1779040622687-42bb00790c67?w=100"}
            name={userName || "You"}
            size="sm"
            className="shrink-0"
          />
          <input
            type="text"
            placeholder={`Write a thought or code tip about #${tag}...`}
            value={newPostText}
            onChange={(e) => onTextChange(e.target.value)}
            className="flex-1 rounded-xl border border-[#1f2937] bg-[#0f172a] px-4 py-2.5 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500 transition"
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            loading={isPosting}
            disabled={isPosting || !newPostText.trim()}
            leftIcon={<Send size={13} />}
          >
            {isPosting ? "Posting..." : "Post"}
          </Button>
        </div>
      </form>
    </div>
  );
}
