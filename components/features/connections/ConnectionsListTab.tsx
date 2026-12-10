"use client";

import React from "react";
import { Users } from "lucide-react";
import ConnectedUserCard from "@/components/features/connections/ConnectedUserCard";
import { EmptyState } from "@/components/ui";
import type { DisplayUser } from "@/app/connections/page";

export interface ConnectionsListTabProps {
  connections: DisplayUser[];
  searchQuery: string;
  processingId: string | null;
  onMessage: (user: DisplayUser) => void;
  onUnfriend: (user: DisplayUser) => void;
  onViewMutual: (user: DisplayUser) => void;
}

export function ConnectionsListTab({
  connections,
  searchQuery,
  processingId,
  onMessage,
  onUnfriend,
  onViewMutual,
}: ConnectionsListTabProps) {
  if (connections.length === 0) {
    return (
      <EmptyState
        icon={<Users size={32} className="text-slate-400" />}
        title={searchQuery ? "No matching connections found" : "No connections yet"}
        description={
          searchQuery
            ? `No connections match "${searchQuery}". Try a different name.`
            : "Start connecting with other developers to build your network."
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {connections.map((user) => (
        <ConnectedUserCard
          key={user.id}
          user={user}
          isProcessing={processingId === user.id}
          onMessage={onMessage}
          onUnfriend={onUnfriend}
          onViewMutual={onViewMutual}
        />
      ))}
    </div>
  );
}
