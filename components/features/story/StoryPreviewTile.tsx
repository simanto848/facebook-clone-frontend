"use client";

import React from "react";
import Image from "next/image";
import { Avatar } from "@/components/ui";

interface StoryPreviewTileProps {
  type: "text" | "image" | "video";
  content: string;
  authorName: string;
  authorAvatar: string;
  onClick: () => void;
}

export function StoryPreviewTile({
  type,
  content,
  authorName,
  authorAvatar,
  onClick,
}: StoryPreviewTileProps) {
  return (
    <div
      onClick={onClick}
      className="relative h-44 w-28 shrink-0 rounded-2xl border border-[#1f2937] bg-[#111827] overflow-hidden cursor-pointer hover:border-blue-500 hover:scale-[1.02] transition-all group shadow-md"
    >
      {type === "text" ? (
        <div className="h-full w-full bg-linear-to-br from-indigo-900 via-purple-900 to-slate-900 p-3 flex items-center justify-center text-center">
          <p className="text-xs font-bold text-white line-clamp-4">{content}</p>
        </div>
      ) : type === "video" ? (
        <div className="relative h-full w-full bg-black">
          <video src={content} className="h-full w-full object-cover" />
        </div>
      ) : (
        <Image
          src={content}
          fill
          sizes="112px"
          className="object-cover group-hover:scale-105 transition duration-300"
          alt={authorName}
        />
      )}

      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-black/70 pointer-events-none" />

      {/* Author Avatar with Ring */}
      <div className="absolute top-2.5 left-2.5 z-10 ring-2 ring-blue-500 rounded-full">
        <Avatar src={authorAvatar} name={authorName} size="xs" />
      </div>

      <div className="absolute bottom-2.5 left-2 right-2 z-10">
        <p className="text-[10px] font-bold text-white truncate drop-shadow-md">
          {authorName}
        </p>
      </div>
    </div>
  );
}
