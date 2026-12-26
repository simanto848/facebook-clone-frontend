"use client";

import React from "react";
import { Search, X, MessageSquare } from "lucide-react";

interface ChatInfoSearchTabProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  matchedMessages: any[];
  conversationName: string;
}

export function ChatInfoSearchTab({
  searchQuery,
  onSearchChange,
  matchedMessages,
  conversationName,
}: ChatInfoSearchTabProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={13} />
        <input
          type="text"
          placeholder="Search in this chat..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-[#1f2937]/70 border border-[#374151]/50 rounded-lg pl-8 pr-7 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {searchQuery.trim() === "" ? (
        <div className="py-8 text-center text-xs text-slate-500 space-y-1">
          <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-60" />
          <p>Type keywords to search past messages.</p>
        </div>
      ) : matchedMessages.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-500">
          <p>No messages matching &ldquo;{searchQuery}&rdquo;</p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-[10px] font-semibold text-slate-400">
            {matchedMessages.length} {matchedMessages.length === 1 ? "result" : "results"} found
          </p>
          {matchedMessages.map((msg: any, i: number) => {
            const isMe = msg.sender === "me";
            return (
              <div
                key={msg.id || i}
                className="p-2.5 rounded-xl bg-[#1f2937]/50 border border-[#374151]/30 text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className={`font-semibold ${isMe ? "text-blue-400" : "text-emerald-400"}`}>
                    {isMe ? "You" : conversationName}
                  </span>
                  <span className="text-slate-500">{msg.time || "Recently"}</span>
                </div>
                <p className="text-slate-200 text-xs leading-relaxed">{msg.text}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
