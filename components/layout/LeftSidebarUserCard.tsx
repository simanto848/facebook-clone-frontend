"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { User } from "lucide-react";

interface LeftSidebarUserCardProps {
  avatar?: string;
  displayName?: string;
  username: string;
}

export function LeftSidebarUserCard({
  avatar,
  displayName,
  username,
}: LeftSidebarUserCardProps) {
  return (
    <Link href="/profile" className="flex items-center gap-3 mb-8 group cursor-pointer">
      <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-linear-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
        {avatar ? (
          <Image
            src={avatar}
            alt={displayName || username}
            fill
            sizes="48px"
            className="object-cover group-hover:scale-105 transition"
          />
        ) : (
          <User size={24} className="text-white" />
        )}
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#111827] bg-emerald-500 shadow-xs" />
      </div>

      <div className="overflow-hidden">
        <h2 className="font-semibold text-white group-hover:text-blue-400 transition truncate">
          {displayName || username}
        </h2>
        <p className="text-sm text-slate-400 truncate">@{username}</p>
      </div>
    </Link>
  );
}
