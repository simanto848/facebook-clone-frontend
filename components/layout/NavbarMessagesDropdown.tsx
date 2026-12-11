"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Search, X } from "lucide-react";

export interface NavbarConversationItem {
  id: string;
  name: string;
  avatar: string;
  hasUnread?: boolean;
  messages: { text: string; time?: string }[];
}

export interface NavbarMessagesDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  conversations: NavbarConversationItem[];
  messageSearchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectConversation: (conv: { id: string; name: string; avatar: string }) => void;
}

export function NavbarMessagesDropdown({
  isOpen,
  onToggle,
  conversations,
  messageSearchQuery,
  onSearchChange,
  onSelectConversation,
}: NavbarMessagesDropdownProps) {
  const unreadCount = conversations.filter((c) => c.hasUnread).length;

  const filteredConversations = conversations.filter((conv) => {
    if (!messageSearchQuery.trim()) return true;
    const q = messageSearchQuery.toLowerCase();
    const matchName = conv.name.toLowerCase().includes(q);
    const lastMsg = conv.messages[conv.messages.length - 1];
    const matchMsg = lastMsg?.text?.toLowerCase().includes(q);
    return matchName || Boolean(matchMsg);
  });

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
          isOpen ? "bg-blue-600 text-white" : "bg-[#1f2937] text-slate-300 hover:bg-[#2a3447]"
        }`}
      >
        <Mail size={18} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] font-semibold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-80 rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between border-b border-[#1f2937] p-4 bg-[#111827]/80">
            <p className="font-bold text-white text-sm">Recent Messages</p>
            <Link href="/messages" className="text-[10px] text-blue-400 hover:text-blue-500 font-semibold transition">
              Open Chat
            </Link>
          </div>

          {/* Search input for messages */}
          <div className="p-2.5 border-b border-[#1f2937] bg-[#0f172a]/60">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={13} />
              <input
                type="text"
                placeholder="Search messages or contacts..."
                value={messageSearchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-[#1f2937] bg-[#111827] text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition"
              />
              {messageSearchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white p-0.5 cursor-pointer"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[#1f2937] custom-scrollbar">
            {filteredConversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                {messageSearchQuery.trim()
                  ? `No conversations match "${messageSearchQuery}"`
                  : "No active conversations yet"}
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const lastMsg = conv.messages[conv.messages.length - 1];
                return (
                  <div
                    key={conv.id}
                    onClick={() =>
                      onSelectConversation({
                        id: conv.id,
                        name: conv.name,
                        avatar: conv.avatar,
                      })
                    }
                    className={`flex gap-3 p-3.5 hover:bg-[#1f2937]/50 transition cursor-pointer ${
                      conv.hasUnread ? "bg-blue-500/10" : ""
                    }`}
                  >
                    <div className="relative h-9 w-9 rounded-full overflow-hidden shrink-0 border border-[#1f2937]">
                      <Image src={conv.avatar} fill className="object-cover" alt={conv.name} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white text-xs">{conv.name}</span>
                        <span className="text-[9px] text-slate-500 font-medium">{lastMsg?.time || "Active"}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1 leading-normal">
                        {lastMsg ? lastMsg.text : "Click to start chatting"}
                      </p>
                    </div>
                    {conv.hasUnread && (
                      <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0 self-center" />
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-[#1f2937] bg-[#1f2937]/20 p-2.5 text-center">
            <Link href="/messages" className="text-xs font-semibold text-slate-400 hover:text-white transition block">
              View All in Messenger
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
