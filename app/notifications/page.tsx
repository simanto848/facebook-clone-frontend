"use client";

import React, { useState, useEffect } from "react";
import { 
  Bell, 
  CheckCircle2
} from "lucide-react";
import { EmptyState } from "@/components/ui";
import { ClearNotificationsModal } from "@/components/features/notification/ClearNotificationsModal";
import { NotificationsHeader } from "@/components/features/notification/NotificationsHeader";
import { NotificationsFilterBar } from "@/components/features/notification/NotificationsFilterBar";
import { NotificationRowItem } from "@/components/features/notification/NotificationRowItem";
import { notificationService } from "@/services/notificationService";
import { friendshipService } from "@/services/friendshipService";

export interface NotificationItem {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  unread: boolean;
  type?: "like" | "comment" | "follow" | "mention" | "system" | "friend_request";
  actorId?: string;
}

const fallbackNotifications: NotificationItem[] = [
  {
    id: "n1",
    sender: "David Kim",
    avatar: "https://images.unsplash.com/photo-1780764895105-ea3037466236?w=100",
    text: "liked your post: \"Neon nights in the city.\"",
    time: "5m ago",
    unread: true,
    type: "like",
  },
  {
    id: "n2",
    sender: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1780570589435-059359e813cc?w=100",
    text: "commented: \"Wow, this looks incredible! What camera...\"",
    time: "1h ago",
    unread: true,
    type: "comment",
  },
  {
    id: "n3",
    sender: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    text: "sent you a friend connection request.",
    time: "3h ago",
    unread: true,
    type: "friend_request",
  },
  {
    id: "n4",
    sender: "Marcus Vance",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "started following your profile updates.",
    time: "4h ago",
    unread: false,
    type: "follow",
  },
  {
    id: "n5",
    sender: "Alex Thorne",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
    text: "mentioned you in a comment on Tech Meetup 2026.",
    time: "1d ago",
    unread: false,
    type: "mention",
  },
  {
    id: "n6",
    sender: "System Security",
    avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100",
    text: "Your account security settings were reviewed successfully.",
    time: "2d ago",
    unread: false,
    type: "system",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(fallbackNotifications);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [readBanner, setReadBanner] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [requestStatus, setRequestStatus] = useState<Record<string, "accepted" | "declined">>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem("notification_sound_enabled");
      if (stored !== null) {
        setSoundEnabled(stored === "true");
      }
    } catch {
      // ignore
    }
  }, []);

  const playNotificationSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // ignore
    }
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {
      localStorage.setItem("notification_sound_enabled", String(next));
    } catch {
      // ignore
    }
    if (next) {
      playNotificationSound();
      setReadBanner("Notification audio chime enabled (test sound played)");
      setTimeout(() => setReadBanner(null), 3000);
    } else {
      setReadBanner("Notification audio muted");
      setTimeout(() => setReadBanner(null), 3000);
    }
  };

  const fetchNotifications = async (customTab?: string) => {
    setLoading(true);
    try {
      const tab = typeof customTab === "string" ? customTab : activeTab;
      const unreadOnly = tab === "unread";
      const res = await notificationService.getNotifications(1, 50, unreadOnly);
      const items = res?.data || res || [];
      if (Array.isArray(items) && items.length > 0) {
        const parsed: NotificationItem[] = items.map((n: any) => ({
          id: n.id || n._id,
          sender: n.actor?.displayName || n.actor?.username || n.sender?.name || (n.sender?.firstName ? `${n.sender.firstName} ${n.sender.lastName || ""}`.trim() : "Community Member"),
          avatar: n.actor?.avatarUrl || n.sender?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
          text: n.message || n.text || (n.type === "FRIEND_REQUEST" ? "sent you a friend connection request." : "New notification activity"),
          time: n.createdAt ? new Date(n.createdAt).toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "Recently",
          unread: !n.isRead,
          type: (n.type?.toLowerCase() as any) || "system",
          actorId: n.actorId || n.actor?.id || n.senderId || n.sender?.id,
        }));
        setNotifications(parsed);
        if (soundEnabled && parsed.some((n) => n.unread)) {
          playNotificationSound();
        }
      }
    } catch {
      // Fallback notifications preserved
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications(activeTab);
  }, [activeTab]);

  const handleMarkAllAsRead = async () => {
    setMarkingAll(true);
    try {
      await notificationService.markAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
      setReadBanner("All notifications have been marked as read.");
      setTimeout(() => setReadBanner(null), 3000);
    } catch {
      setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
      setReadBanner("All notifications have been marked as read.");
      setTimeout(() => setReadBanner(null), 3000);
    } finally {
      setMarkingAll(false);
    }
  };

  const handleMarkSingleAsRead = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await notificationService.markAsRead([id]);
    } catch {
      // Optimistic update anyway
    }
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const handleDeleteNotification = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await notificationService.deleteNotification(id);
    } catch {
      // Continue optimistic remove
    }
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAcceptRequest = async (item: NotificationItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setRequestStatus((prev) => ({ ...prev, [item.id]: "accepted" }));
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false, text: "is now your friend." } : n))
    );
    if (item.actorId) {
      try {
        await friendshipService.acceptFriendRequest(item.actorId);
      } catch (err) {
        console.warn("Backend accept friend request from notification failed:", err);
      }
    }
    setReadBanner("Friend request confirmed!");
    setTimeout(() => setReadBanner(null), 3000);
  };

  const handleDeclineRequest = async (item: NotificationItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setRequestStatus((prev) => ({ ...prev, [item.id]: "declined" }));
    if (item.actorId) {
      try {
        await friendshipService.declineFriendRequest(item.actorId);
      } catch (err) {
        console.warn("Backend decline friend request from notification failed:", err);
      }
    }
    setReadBanner("Friend request declined.");
    setTimeout(() => setReadBanner(null), 3000);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const readCount = notifications.length - unreadCount;

  const handleClearReadNotifications = () => {
    setNotifications((prev) => prev.filter((n) => n.unread));
    setReadBanner("Cleared all read notifications from view.");
    setTimeout(() => setReadBanner(null), 3000);
  };

  const primaryTabs = [
    { id: "all", label: `All (${notifications.length})` },
    { id: "unread", label: `Unread (${unreadCount})` },
  ];

  const typeFilterPills = [
    { id: "all", label: "All Types" },
    { id: "like", label: `Likes (${notifications.filter((n) => n.type === "like").length})` },
    { id: "comment", label: `Comments (${notifications.filter((n) => n.type === "comment").length})` },
    { id: "mention", label: `Mentions (${notifications.filter((n) => n.type === "mention").length})` },
    { id: "friend_request", label: `Requests (${notifications.filter((n) => n.type === "friend_request" || n.type === "follow").length})` },
    { id: "system", label: `System (${notifications.filter((n) => n.type === "system").length})` },
  ];

  const filteredNotifications = notifications.filter((item) => {
    if (activeTab === "unread" && !item.unread) return false;
    if (typeFilter !== "all") {
      if (typeFilter === "friend_request") {
        if (item.type !== "friend_request" && item.type !== "follow") return false;
      } else if (item.type !== typeFilter) {
        return false;
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.sender.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 md:px-6 space-y-6">
      {/* Header */}
      <NotificationsHeader
        unreadCount={unreadCount}
        totalCount={notifications.length}
        soundEnabled={soundEnabled}
        loading={loading}
        markingAll={markingAll}
        onToggleSound={handleToggleSound}
        onRefresh={() => fetchNotifications()}
        onClearAllClick={() => setShowClearConfirm(true)}
        onMarkAllAsRead={handleMarkAllAsRead}
      />

      {readBanner && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
          <span>{readBanner}</span>
        </div>
      )}

      {/* Controls & Filters */}
      <NotificationsFilterBar
        primaryTabs={primaryTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilterPills={typeFilterPills}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
      />

      {/* Notifications List */}
      <div className="bg-card border border-border/40 rounded-2xl shadow-sm divide-y divide-border/30 overflow-hidden">
        {filteredNotifications.length === 0 ? (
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
        ) : (
          filteredNotifications.map((item) => (
            <NotificationRowItem
              key={item.id}
              item={item}
              requestStatus={requestStatus[item.id]}
              onAcceptRequest={handleAcceptRequest}
              onDeclineRequest={handleDeclineRequest}
              onMarkSingleAsRead={handleMarkSingleAsRead}
              onDeleteNotification={handleDeleteNotification}
            />
          ))
        )}
      </div>

      {/* Clear All Confirmation Dialog */}
      <ClearNotificationsModal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        totalCount={notifications.length}
        onConfirm={async () => {
          const toDelete = [...notifications];
          setNotifications([]);
          setShowClearConfirm(false);
          setReadBanner("All notifications have been cleared.");
          setTimeout(() => setReadBanner(null), 3000);
          try {
            await Promise.allSettled(
              toDelete.map((n) => notificationService.deleteNotification(n.id))
            );
          } catch (err) {
            console.warn("Backend clear all notifications error:", err);
          }
        }}
      />
    </div>
  );
}
