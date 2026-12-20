"use client";

import React from "react";
import Image from "next/image";
import { Send } from "lucide-react";
import { CommentMentionSuggestions } from "./CommentMentionSuggestions";

interface PostCommentsFormProps {
  userAvatar: string;
  userAlt: string;
  commentText: string;
  mentionQuery: string | null;
  mentionSuggestions: any[];
  onTextChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectMention: (username: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function PostCommentsForm({
  userAvatar,
  userAlt,
  commentText,
  mentionQuery,
  mentionSuggestions,
  onTextChange,
  onSelectMention,
  onSubmit,
}: PostCommentsFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex gap-3">
      <div className="relative h-9 w-9 overflow-hidden rounded-full shrink-0 border border-[#1f2937] bg-slate-800">
        <Image
          src={userAvatar}
          alt={userAlt}
          fill
          sizes="36px"
          className="object-cover"
        />
      </div>

      <div className="relative flex-1">
        {mentionQuery !== null && mentionSuggestions.length > 0 && (
          <CommentMentionSuggestions
            suggestions={mentionSuggestions}
            onSelect={onSelectMention}
          />
        )}

        <input
          type="text"
          placeholder="Write a comment... (Type @ to mention)"
          value={commentText}
          onChange={onTextChange}
          className="w-full rounded-full border border-[#1f2937] bg-[#0f172a] px-4 py-2 pr-10 text-xs text-white outline-none placeholder:text-slate-400 focus:border-blue-500 transition"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition"
        >
          <Send size={14} />
        </button>
      </div>
    </form>
  );
}
