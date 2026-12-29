"use client";

import React from "react";
import { EyeOff } from "lucide-react";
import { Button } from "@/components/ui";

interface PostHiddenBannerProps {
  onUndo: () => void;
}

export function PostHiddenBanner({ onUndo }: PostHiddenBannerProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#1f2937] bg-[#111827]/60 p-4 text-slate-300 transition-all">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-800 text-slate-400">
          <EyeOff size={18} />
        </div>
        <div>
          <p className="text-sm font-medium text-white">Post hidden</p>
          <p className="text-xs text-slate-400">This post will not appear in your feed.</p>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={onUndo}
        className="text-xs border-slate-700 hover:bg-slate-800 text-blue-400"
      >
        Undo
      </Button>
    </div>
  );
}
