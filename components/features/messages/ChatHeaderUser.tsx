"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

interface ChatHeaderUserProps {
  name: string;
  avatar: string;
  online?: boolean;
  isTyping: boolean;
  onBack: () => void;
}

export function ChatHeaderUser({
  name,
  avatar,
  online,
  isTyping,
  onBack,
}: ChatHeaderUserProps) {
  return (
    <div className="flex items-center gap-3 md:gap-4">
      {/* Mobile Back Button */}
      <button
        onClick={onBack}
        className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f2937] text-slate-400 hover:text-white transition"
      >
        <ArrowLeft size={20} />
      </button>

      {/* Avatar */}
      <div className="relative h-11 w-11 overflow-hidden rounded-full">
        <Image src={avatar} alt={name} fill sizes="44px" className="object-cover" />

        {online && (
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#111827] bg-green-500" />
        )}
      </div>

      {/* User Info */}
      <div>
        <h2 className="font-semibold text-white text-sm md:text-base">{name}</h2>
        <p className="text-xs text-green-400">
          {isTyping ? "Typing..." : online ? "Active now" : "Offline"}
        </p>
      </div>
    </div>
  );
}
