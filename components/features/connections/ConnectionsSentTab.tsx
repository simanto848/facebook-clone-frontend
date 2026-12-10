"use client";

import React from "react";
import { Users } from "lucide-react";
import SentRequestCard from "@/components/features/connections/SentRequestCard";
import { EmptyState } from "@/components/ui";
import type { DisplayUser } from "@/app/connections/page";

export interface ConnectionsSentTabProps {
  sentRequests: DisplayUser[];
  searchQuery: string;
  processingId: string | null;
  onCancelRequest: (user: DisplayUser | any) => void | Promise<void>;
}

export function ConnectionsSentTab({
  sentRequests,
  searchQuery,
  processingId,
  onCancelRequest,
}: ConnectionsSentTabProps) {
  if (sentRequests.length === 0) {
    return (
      <EmptyState
        icon={<Users size={32} className="text-slate-400" />}
        title={searchQuery ? "No matching sent requests" : "No sent requests"}
        description={
          searchQuery
            ? `No sent requests match "${searchQuery}".`
            : "You have no outgoing pending connection invites."
        }
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-slate-300">
          Outgoing Invites ({sentRequests.length})
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sentRequests.map((user) => (
          <SentRequestCard
            key={user.id}
            user={user}
            isProcessing={processingId === user.id}
            onCancelRequest={onCancelRequest}
          />
        ))}
      </div>
    </div>
  );
}
