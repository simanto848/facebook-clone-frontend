"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export function MemoriesHeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/40 via-indigo-950/20 to-[#111827] p-5 shadow-lg">
      <div className="flex items-start gap-3.5">
        <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
          <Sparkles size={20} />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white">Your Personal Time Machine</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Rediscover photos, code releases, status updates, and friends you connected with on this exact day in past years.
          </p>
        </div>
      </div>
    </div>
  );
}
