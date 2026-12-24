"use client";

import React from "react";
import Image from "next/image";

interface ChatTypingIndicatorProps {
  avatar: string;
}

export function ChatTypingIndicator({ avatar }: ChatTypingIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-8 overflow-hidden rounded-full shrink-0">
        <Image src={avatar} alt="" fill sizes="32px" className="object-cover" />
      </div>
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1f2937] text-slate-400 rounded-2xl rounded-bl-none text-xs w-fit">
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
      </div>
    </div>
  );
}
