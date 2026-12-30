"use client";

import React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

interface CreateStoryCardProps {
  avatarUrl: string;
  alt: string;
  onClick: () => void;
}

export function CreateStoryCard({ avatarUrl, alt, onClick }: CreateStoryCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative h-44 w-28 shrink-0 rounded-2xl border border-[#1f2937] bg-[#111827] overflow-hidden cursor-pointer hover:border-blue-500/50 hover:scale-[1.02] transition-all group"
    >
      <div className="relative h-32 w-full bg-[#1f2937]">
        <Image
          src={avatarUrl}
          fill
          sizes="112px"
          className="object-cover group-hover:scale-105 transition duration-300"
          alt={alt}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
      <div className="absolute top-26 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-blue-600 border-2 border-[#111827] flex items-center justify-center text-white shadow-lg">
        <Plus size={18} />
      </div>
      <div className="h-12 pt-4 text-center">
        <p className="text-[11px] font-bold text-white leading-tight">Create Story</p>
      </div>
    </div>
  );
}
