"use client";

import React from "react";
import type { NotificationItem } from "@/app/notifications/page";
import { NotificationRowItem } from "./NotificationRowItem";
import { NotificationsEmptyState } from "./NotificationsEmptyState";

interface NotificationsListSectionProps {
  notifications: NotificationItem[];
  searchQuery: string;
  activeTab: string;
  requestStatus: Record<string, "accepted" | "declined">;
  onAcceptRequest: (item: NotificationItem, e: React.MouseEvent) => void;
  onDeclineRequest: (item: NotificationItem, e: React.MouseEvent) => void;
  onMarkSingleAsRead: (id: string, e: React.MouseEvent) => void;
  onDeleteNotification: (id: string, e: React.MouseEvent) => void;
}

export function NotificationsListSection({
  notifications,
  searchQuery,
  activeTab,
  requestStatus,
  onAcceptRequest,
  onDeclineRequest,
  onMarkSingleAsRead,
  onDeleteNotification,
}: NotificationsListSectionProps) {
  return (
    <div className="bg-card border border-border/40 rounded-2xl shadow-sm divide-y divide-border/30 overflow-hidden">
      {notifications.length === 0 ? (
        <NotificationsEmptyState searchQuery={searchQuery} activeTab={activeTab} />
      ) : (
        notifications.map((item) => (
          <NotificationRowItem
            key={item.id}
            item={item}
            requestStatus={requestStatus[item.id]}
            onAcceptRequest={onAcceptRequest}
            onDeclineRequest={onDeclineRequest}
            onMarkSingleAsRead={onMarkSingleAsRead}
            onDeleteNotification={onDeleteNotification}
          />
        ))
      )}
    </div>
  );
}
