"use client";

import React from "react";
import { Users } from "lucide-react";
import ConnectionSuggestionCard from "@/components/features/connections/ConnectionSuggestionCard";
import { EmptyState } from "@/components/ui";
import type { DisplayUser } from "@/app/connections/page";

export interface ConnectionsSuggestionsTabProps {
  suggestions: DisplayUser[];
  sentRequestIds: string[];
  searchQuery: string;
  processingId: string | null;
  onToggleRequest: (user: DisplayUser) => void | Promise<void>;
  onMessage: (user: DisplayUser) => void;
  onViewMutual: (user: DisplayUser) => void;
}

export function ConnectionsSuggestionsTab({
  suggestions,
  sentRequestIds,
  searchQuery,
  processingId,
  onToggleRequest,
  onMessage,
  onViewMutual,
}: ConnectionsSuggestionsTabProps) {
  if (suggestions.length === 0) {
    return (
      <EmptyState
        icon={<Users size={32} className="text-slate-400" />}
        title={searchQuery ? "No matching suggestions found" : "No new suggestions"}
        description={
          searchQuery
            ? `No suggestions match "${searchQuery}". Try a different query.`
            : "Check back later for new recommended connections."
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {suggestions.map((user) => (
        <ConnectionSuggestionCard
          key={user.id}
          user={user}
          isSent={sentRequestIds.includes(user.id)}
          isProcessing={processingId === user.id}
          onToggleRequest={onToggleRequest}
          onMessage={onMessage}
          onViewMutual={onViewMutual}
        />
      ))}
    </div>
  );
}
