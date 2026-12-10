"use client";

import React from "react";
import { Check, Users } from "lucide-react";
import ConnectionRequestCard from "@/components/features/connections/ConnectionRequestCard";
import { EmptyState } from "@/components/ui";
import type { DisplayUser } from "@/app/connections/page";

export interface ConnectionsRequestsTabProps {
  requests: DisplayUser[];
  searchQuery: string;
  processingId: string | null;
  acceptingAll: boolean;
  onAcceptAll: () => void;
  onAccept: (user: DisplayUser) => void;
  onDecline: (userId: string) => void | Promise<void>;
  onMessage: (user: DisplayUser) => void;
  onViewMutual: (user: DisplayUser) => void;
}

export function ConnectionsRequestsTab({
  requests,
  searchQuery,
  processingId,
  acceptingAll,
  onAcceptAll,
  onAccept,
  onDecline,
  onMessage,
  onViewMutual,
}: ConnectionsRequestsTabProps) {
  if (requests.length === 0) {
    return (
      <EmptyState
        icon={<Users size={32} className="text-slate-400" />}
        title={searchQuery ? "No matching requests found" : "No pending requests"}
        description={
          searchQuery
            ? `No requests match "${searchQuery}". Try a different name or role.`
            : "When developers send you connection requests, they will show up here."
        }
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-slate-300">
          Pending Requests ({requests.length})
        </span>
        <button
          type="button"
          onClick={onAcceptAll}
          disabled={acceptingAll}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition cursor-pointer shadow-md shadow-blue-600/20 disabled:opacity-50"
        >
          <Check size={14} />
          <span>{acceptingAll ? "Accepting All..." : `Accept All (${requests.length})`}</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {requests.map((user) => (
          <ConnectionRequestCard
            key={user.id}
            user={user}
            isProcessing={processingId === user.id}
            onAccept={onAccept}
            onDecline={onDecline}
            onMessage={onMessage}
            onViewMutual={onViewMutual}
          />
        ))}
      </div>
    </div>
  );
}
