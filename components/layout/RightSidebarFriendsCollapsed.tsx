"use client";

import React from "react";
import Image from "next/image";
import type { FriendItem } from "./RightSidebarFriendList";

interface RightSidebarFriendsCollapsedProps {
  friends: FriendItem[];
  onExpand: () => void;
}

export function RightSidebarFriendsCollapsed({
  friends,
  onExpand,
}: RightSidebarFriendsCollapsedProps) {
  const activeCount = friends.filter((f) => f.isOnline).length;

  return (
    <div
      onClick={onExpand}
      className="mt-3 p-2.5 rounded-xl bg-[#0f172a]/60 hover:bg-[#1f2937]/70 border border-[#1f2937] flex items-center justify-between text-xs text-slate-400 cursor-pointer transition"
    >
      <div className="flex items-center gap-2">
        <div className="flex -space-x-1.5 overflow-hidden">
          {friends.slice(0, 3).map((f) => (
            <div key={f.name} className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-[#111827]">
              <Image src={f.image} alt={f.name} fill className="object-cover" />
            </div>
          ))}
        </div>
        <span className="text-[11px] text-slate-300 font-medium">
          {activeCount} active contacts
        </span>
      </div>
      <span className="text-[10px] text-blue-400 font-semibold">Expand</span>
    </div>
  );
}
