"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { EmptyState, Loader } from "@/components/ui";
import { MemoryCardItem, type MemoryItem } from "./MemoryCardItem";

interface MemoriesListSectionProps {
  loading: boolean;
  memories: MemoryItem[];
  searchQuery: string;
  selectedYear: string;
  activeFilter: string;
  copiedMemoryId: string | null;
  favoriteIds: Set<string>;
  sharedMap: Record<string, boolean>;
  onCopy: (memory: MemoryItem) => void;
  onToggleFavorite: (id: string) => void;
  onShare: (memory: MemoryItem) => void;
}

export function MemoriesListSection({
  loading,
  memories,
  searchQuery,
  selectedYear,
  activeFilter,
  copiedMemoryId,
  favoriteIds,
  sharedMap,
  onCopy,
  onToggleFavorite,
  onShare,
}: MemoriesListSectionProps) {
  if (loading) {
    return (
      <div className="py-16 text-center">
        <Loader label="Looking up memories..." />
      </div>
    );
  }

  if (memories.length === 0) {
    return (
      <EmptyState
        icon={<Sparkles size={36} className="text-purple-400" />}
        title="No memories in this view"
        description={
          searchQuery.trim() || selectedYear !== "all"
            ? `No memories match your filter${searchQuery ? ` for "${searchQuery}"` : ""}${selectedYear !== "all" ? ` in year ${selectedYear}` : ""}.`
            : activeFilter === "friendships"
            ? "No friendship anniversaries recorded on this day yet."
            : activeFilter === "all"
            ? "Check back tomorrow to see your past activity and timeline posts!"
            : "No memories found for this specific time period."
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      {memories.map((m) => (
        <MemoryCardItem
          key={m.id}
          memory={m}
          isCopied={copiedMemoryId === m.id}
          isFavorited={favoriteIds.has(m.id)}
          isShared={Boolean(sharedMap[m.id])}
          onCopy={onCopy}
          onToggleFavorite={onToggleFavorite}
          onShare={onShare}
        />
      ))}
    </div>
  );
}
