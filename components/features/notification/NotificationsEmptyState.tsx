"use client";

import React from "react";
import { Bell } from "lucide-react";
import { EmptyState } from "@/components/ui";

interface NotificationsEmptyStateProps {
  searchQuery: string;
  activeTab: string;
}

export function NotificationsEmptyState({
  searchQuery,
  activeTab,
}: NotificationsEmptyStateProps) {
  return (
    <div className="p-8">
      <EmptyState
        icon={<Bell className="w-10 h-10 text-muted-foreground" />}
        title="No notifications found"
        description={
          searchQuery
            ? "No notifications match your search query."
            : activeTab === "unread"
            ? "You are all caught up! No unread notifications."
            : "You don't have any notifications at the moment."
        }
      />
    </div>
  );
}
