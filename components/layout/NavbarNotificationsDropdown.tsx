"use client";

import React from "react";
import Image from "next/image";
import { Bell, CheckCheck, Trash2 } from "lucide-react";

export interface NavbarNotificationItem {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  unread: boolean;
  targetId?: string;
  targetType?: string;
}

export interface NavbarNotificationsDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  notifications: NavbarNotificationItem[];
  unreadCount: number;
  onMarkAllRead: () => void;
  onNotificationClick: (notif: NavbarNotificationItem) => void;
  onDeleteNotification: (id: string, wasUnread: boolean) => void;
  onViewAll: () => void;
}

export function NavbarNotificationsDropdown({
  isOpen,
  onToggle,
  notifications,
  unreadCount,
  onMarkAllRead,
  onNotificationClick,
  onDeleteNotification,
  onViewAll,
}: NavbarNotificationsDropdownProps) {
  const badgeCount = Math.max(unreadCount, notifications.filter((n) => n.unread).length);

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
          isOpen ? "bg-blue-600 text-white" : "bg-[#1f2937] text-slate-300 hover:bg-[#2a3447]"
        }`}
      >
        <Bell size={18} />
        {badgeCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-80 rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between border-b border-[#1f2937] p-4 bg-[#111827]/80">
            <p className="font-bold text-white text-sm">Notifications</p>
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-500 font-semibold transition"
            >
              <CheckCheck size={12} />
              Mark all read
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[#1f2937] custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">No notifications yet</div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => onNotificationClick(notif)}
                  className={`flex items-start gap-3 p-3.5 hover:bg-[#1f2937]/50 transition cursor-pointer group/notif ${
                    notif.unread ? "bg-blue-500/5" : ""
                  }`}
                >
                  <div className="relative h-9 w-9 rounded-full overflow-hidden shrink-0 border border-[#1f2937]">
                    <Image src={notif.avatar} fill className="object-cover" alt={notif.sender} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-xs text-slate-200 leading-normal">
                      <span className="font-bold text-white mr-1">{notif.sender}</span>
                      {notif.text}
                    </p>
                    <span className="text-[10px] text-slate-500 font-medium block">{notif.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {notif.unread && (
                      <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0 self-center mr-1" />
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNotification(notif.id, notif.unread);
                      }}
                      className="opacity-0 group-hover/notif:opacity-100 p-1 text-slate-500 hover:text-rose-400 hover:bg-white/5 rounded-md transition"
                      title="Delete notification"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-[#1f2937] bg-[#1f2937]/20 p-2.5 text-center">
            <button
              onClick={onViewAll}
              className="text-xs font-semibold text-slate-400 hover:text-white transition"
            >
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
