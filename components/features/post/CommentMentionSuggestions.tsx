"use client";

import React from "react";
import Image from "next/image";

export interface CommentMentionSuggestionsProps {
  suggestions: any[];
  onSelect: (user: any) => void;
}

export function CommentMentionSuggestions({
  suggestions,
  onSelect,
}: CommentMentionSuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="absolute left-0 bottom-full z-50 mb-2 w-64 rounded-xl border border-[#1f2937] bg-[#111827] shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-1 duration-150">
      <div className="p-2 border-b border-[#1f2937] bg-[#1a2233] text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        Mention user
      </div>
      <div className="max-h-36 overflow-y-auto divide-y divide-[#1f2937]">
        {suggestions.map((u) => (
          <button
            key={u.id || u.username}
            type="button"
            onClick={() => onSelect(u)}
            className="w-full flex items-center gap-2.5 p-2 text-left hover:bg-blue-600/20 transition cursor-pointer"
          >
            <div className="relative h-6 w-6 rounded-full overflow-hidden shrink-0 border border-[#374151] bg-slate-800">
              {u.avatar ? (
                <Image src={u.avatar} fill className="object-cover" alt={u.name || u.username} />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-[10px] text-white">
                  {(u.name || u.username)?.[0]?.toUpperCase()}
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{u.name || u.username}</p>
              <p className="text-[10px] text-slate-400 truncate">@{u.username || "user"}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
