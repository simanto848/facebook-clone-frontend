"use client";

import React from "react";
import {
  Bell,
  CheckCircle2,
  Heart,
  MessageSquare,
  Trash2,
  UserPlus,
} from "lucide-react";
import { Avatar } from "@/components/ui";
import type { NotificationItem } from "@/app/notifications/page";

export interface NotificationRowItemProps {
  item: NotificationItem;
  requestStatus?: "accepted" | "declined";
  onAcceptRequest: (item: NotificationItem, e: React.MouseEvent) => void;
  onDeclineRequest: (item: NotificationItem, e: React.MouseEvent) => void;
  onMarkSingleAsRead: (id: string, e: React.MouseEvent) => void;
  onDeleteNotification: (id: string, e: React.MouseEvent) => void;
}

function getNotificationIcon(type?: string) {
  switch (type) {
    case "like":
      return <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />;
    case "comment":
      return <MessageSquare className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />;
    case "follow":
    case "friend_request":
      return <UserPlus className="w-3.5 h-3.5 text-emerald-500" />;
    case "mention":
      return <Bell className="w-3.5 h-3.5 text-purple-500 fill-purple-500" />;
    case "system":
      return <Bell className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />;
    default:
      return <Bell className="w-3.5 h-3.5 text-primary fill-primary" />;
  }
}

export function NotificationRowItem({
  item,
  requestStatus,
  onAcceptRequest,
  onDeclineRequest,
  onMarkSingleAsRead,
  onDeleteNotification,
}: NotificationRowItemProps) {
  return (
    <div
      className={`flex items-start justify-between gap-4 p-4 transition-colors hover:bg-muted/40 cursor-pointer ${
        item.unread ? "bg-primary/5" : ""
      }`}
    >
      <div className="flex items-start gap-3.5 flex-1 min-w-0">
        <div className="relative flex-shrink-0">
          <Avatar
            src={item.avatar}
            alt={item.sender}
            className="w-10 h-10 ring-2 ring-background rounded-full"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-card shadow-sm border border-border/40 flex items-center justify-center">
            {getNotificationIcon(item.type)}
          </div>
        </div>

        <div className="flex-1 min-w-0 pr-2">
          <p className="text-sm text-foreground leading-snug">
            <span className="font-semibold hover:underline mr-1">{item.sender}</span>
            <span className="text-muted-foreground">{item.text}</span>
          </p>
          <span className="text-xs text-muted-foreground/80 mt-1 block">
            {item.time}
          </span>

          {/* Inline Friend Request Actions */}
          {item.type === "friend_request" && (
            <div className="mt-2.5 flex items-center gap-2">
              {requestStatus === "accepted" ? (
                <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                  <CheckCircle2 size={13} />
                  Friends
                </span>
              ) : requestStatus === "declined" ? (
                <span className="text-xs text-slate-400 italic">Request removed</span>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={(e) => onAcceptRequest(item, e)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition shadow-xs cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={(e) => onDeclineRequest(item, e)}
                    className="px-3 py-1 bg-[#242526] hover:bg-[#3a3b3c] text-slate-300 rounded-lg text-xs font-medium transition cursor-pointer"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0 pt-1">
        {item.unread && (
          <button
            onClick={(e) => onMarkSingleAsRead(item.id, e)}
            title="Mark as read"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={(e) => onDeleteNotification(item.id, e)}
          title="Delete notification"
          className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
