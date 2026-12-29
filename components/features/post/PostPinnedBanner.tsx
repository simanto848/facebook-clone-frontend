"use client";

import React from "react";

export function PostPinnedBanner() {
  return (
    <div className="bg-blue-600/10 px-5 py-2 flex items-center gap-2 border-b border-blue-500/15">
      <span className="text-[10px] font-bold tracking-wider uppercase text-blue-400">
        Pinned Post
      </span>
    </div>
  );
}
