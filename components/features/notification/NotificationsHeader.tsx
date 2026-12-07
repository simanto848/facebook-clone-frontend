"use client";

import React from "react";
import { Bell, CheckCheck, RefreshCw, Trash2, Volume2, VolumeX } from "lucide-react";
import { Badge, Button } from "@/components/ui";

export interface NotificationsHeaderProps {
  unreadCount: number;
  totalCount: number;
  soundEnabled: boolean;
  loading: boolean;
  markingAll: boolean;
  onToggleSound: () => void;
  onRefresh: () => void;
  onClearAllClick: () => void;
  onMarkAllAsRead: () => void;
}

export function NotificationsHeader({
  unreadCount,
  totalCount,
  soundEnabled,
  loading,
  markingAll,
  onToggleSound,
  onRefresh,
  onClearAllClick,
  onMarkAllAsRead,
}: NotificationsHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card border border-border/40 p-6 rounded-2xl shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
          <Bell className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
            {unreadCount > 0 && (
              <Badge variant="default" className="bg-primary text-primary-foreground font-semibold px-2 py-0.5 text-xs rounded-full">
                {unreadCount} New
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">Stay updated on your interactions, mentions, and updates</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleSound}
          className={`flex items-center gap-1.5 rounded-xl text-xs transition ${
            soundEnabled ? "text-primary border-primary/40 bg-primary/5" : "text-muted-foreground border-border/40"
          }`}
          title={soundEnabled ? "Mute notification sounds" : "Enable notification sounds"}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-primary" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{soundEnabled ? "Sound On" : "Muted"}</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl text-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
        {totalCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearAllClick}
            className="flex items-center gap-1.5 rounded-xl text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border-border/40"
            title="Clear all notifications"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All
          </Button>
        )}
        <Button
          variant="secondary"
          size="sm"
          onClick={onMarkAllAsRead}
          disabled={markingAll || unreadCount === 0}
          className="flex items-center gap-2 rounded-xl text-xs font-medium"
        >
          <CheckCheck className="w-4 h-4 text-primary" />
          {markingAll ? "Marking..." : "Mark all as read"}
        </Button>
      </div>
    </div>
  );
}
