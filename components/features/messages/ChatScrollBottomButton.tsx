"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

interface ChatScrollBottomButtonProps {
  onClick: () => void;
}

export function ChatScrollBottomButton({ onClick }: ChatScrollBottomButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute bottom-24 right-6 z-30 p-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer border border-blue-400/40 animate-in fade-in slide-in-from-bottom-2"
      title="Scroll to latest messages"
    >
      <ChevronDown size={18} />
    </button>
  );
}
