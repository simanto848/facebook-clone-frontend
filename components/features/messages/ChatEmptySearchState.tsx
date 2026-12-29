"use client";

import React from "react";

interface ChatEmptySearchStateProps {
  query: string;
}

export function ChatEmptySearchState({ query }: ChatEmptySearchStateProps) {
  return (
    <div className="py-12 text-center text-xs text-slate-400">
      No messages found matching &quot;{query}&quot;
    </div>
  );
}
