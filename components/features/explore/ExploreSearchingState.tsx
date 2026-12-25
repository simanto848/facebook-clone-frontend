"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface ExploreSearchingStateProps {
  query: string;
}

export function ExploreSearchingState({ query }: ExploreSearchingStateProps) {
  return (
    <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
      <Loader2 size={32} className="animate-spin text-blue-500" />
      <span className="text-xs">Searching community for &ldquo;{query}&rdquo;...</span>
    </div>
  );
}
