"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";

export interface FriendItem {
  id?: string;
  name: string;
  username?: string;
  image: string;
  isOnline?: boolean;
}

interface RightSidebarFriendListProps {
  friends: FriendItem[];
  searchQuery: string;
  onClearSearch: () => void;
  onOpenChat: (friend: { id: string; name: string; avatar: string }) => void;
}

export function RightSidebarFriendList({
  friends,
  searchQuery,
  onClearSearch,
  onOpenChat,
}: RightSidebarFriendListProps) {
  if (friends.length === 0) {
    return (
      <div className="py-6 text-center text-xs text-slate-400 space-y-2">
        <p>No contacts found matching &ldquo;{searchQuery}&rdquo;</p>
        <button
          type="button"
          onClick={onClearSearch}
          className="px-3 py-1 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 text-xs font-semibold transition cursor-pointer"
        >
          Clear Search
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {friends.map((friend) => (
        <div
          key={friend.name}
          className="flex items-center justify-between gap-3 rounded-xl p-2 transition-all duration-200 hover:bg-[#1a2233] group"
        >
          <Link
            href={friend.username ? `/profile/${friend.username}` : "/connections"}
            className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
          >
            <div className="relative shrink-0">
              <Image
                src={friend.image}
                alt={friend.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span
                className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#111827] ${
                  friend.isOnline ? "bg-emerald-500 ring-2 ring-emerald-500/20" : "bg-slate-500"
                }`}
              />
            </div>

            <div className="min-w-0">
              <h3 className="text-xs font-semibold text-slate-200 truncate group-hover:text-white transition">
                {friend.name}
              </h3>
              <p className={`text-[10px] font-medium ${friend.isOnline ? "text-emerald-400" : "text-slate-500"}`}>
                {friend.isOnline ? "Active now" : "Offline"}
              </p>
            </div>
          </Link>

          <button
            onClick={() =>
              onOpenChat({
                id: friend.id || friend.name,
                name: friend.name,
                avatar: friend.image,
              })
            }
            title="Send direct message"
            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer"
          >
            <MessageSquare size={13} />
          </button>
        </div>
      ))}
    </div>
  );
}
