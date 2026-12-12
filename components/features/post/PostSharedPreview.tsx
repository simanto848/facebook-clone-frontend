"use client";

import React from "react";
import Image from "next/image";

export interface PostSharedPreviewProps {
  sharedPost: {
    author: {
      name: string;
      avatar: string;
    };
    createdAt: string;
    content: string;
  };
}

export function PostSharedPreview({ sharedPost }: PostSharedPreviewProps) {
  return (
    <div className="border border-[#1f2937] rounded-2xl p-4 bg-[#0f172a]/30 mt-3 space-y-2">
      <div className="flex items-center gap-2">
        <div className="relative h-6 w-6 overflow-hidden rounded-full">
          <Image
            src={sharedPost.author.avatar}
            alt={sharedPost.author.name}
            fill
            sizes="24px"
            className="object-cover"
          />
        </div>
        <div>
          <span className="font-semibold text-xs text-white">
            {sharedPost.author.name}
          </span>
          <span className="text-[10px] text-slate-500 ml-1.5">
            {sharedPost.createdAt}
          </span>
        </div>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">
        {sharedPost.content}
      </p>
    </div>
  );
}
