"use client";

import React from "react";
import { Flag } from "lucide-react";

interface PagesEmptyStateProps {
  searchQuery: string;
  activeFilter: string;
}

export function PagesEmptyState({ searchQuery, activeFilter }: PagesEmptyStateProps) {
  return (
    <div className="py-16 text-center space-y-3 rounded-2xl border border-dashed border-[#1f2937] bg-[#111827]/40 p-8">
      <Flag size={36} className="mx-auto text-slate-500" />
      <h3 className="text-sm font-bold text-white">No pages found</h3>
      <p className="text-xs text-slate-400">
        {searchQuery.trim()
          ? `No pages matched your search for "${searchQuery}".`
          : activeFilter === "liked"
          ? "You haven't liked any pages yet. Discover and like pages to see them here!"
          : activeFilter === "owned"
          ? "You don't manage any brand pages yet. Click 'Create Page' to launch your first brand!"
          : "No brand pages match the selected category filter."}
      </p>
    </div>
  );
}
