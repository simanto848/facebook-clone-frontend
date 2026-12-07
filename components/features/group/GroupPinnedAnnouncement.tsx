"use client";

import React from "react";
import { Pencil, Pin, X } from "lucide-react";

export interface GroupAnnouncementData {
  id: string;
  title: string;
  content: string;
  authorName: string;
  date: string;
}

export interface GroupPinnedAnnouncementProps {
  announcement: GroupAnnouncementData | null;
  isEditing: boolean;
  announcementText: string;
  onAnnouncementTextChange: (text: string) => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSave: (e: React.FormEvent) => void;
  onUnpin: () => void;
  onCreateNew: () => void;
}

export function GroupPinnedAnnouncement({
  announcement,
  isEditing,
  announcementText,
  onAnnouncementTextChange,
  onStartEdit,
  onCancelEdit,
  onSave,
  onUnpin,
  onCreateNew,
}: GroupPinnedAnnouncementProps) {
  if (!announcement) {
    return (
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onCreateNew}
          className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition cursor-pointer"
        >
          <Pin size={12} className="rotate-45" />
          <span>Pin an announcement</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900 border border-blue-500/30 space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400">
            <Pin size={14} className="rotate-45" />
          </span>
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            {announcement.title}
          </span>
          <span className="text-[10px] text-blue-400 font-medium">• {announcement.date}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onStartEdit}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            title="Edit Announcement"
          >
            <Pencil size={13} />
          </button>
          <button
            type="button"
            onClick={onUnpin}
            className="p-1 rounded-md text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
            title="Unpin Announcement"
          >
            <X size={13} />
          </button>
        </div>
      </div>
      {isEditing ? (
        <form onSubmit={onSave} className="space-y-2 pt-1">
          <textarea
            value={announcementText}
            onChange={(e) => onAnnouncementTextChange(e.target.value)}
            className="w-full h-18 rounded-xl bg-slate-900/90 border border-blue-500/40 p-2 text-xs text-white outline-none resize-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-2.5 py-1 rounded-lg text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
            >
              Save Announcement
            </button>
          </div>
        </form>
      ) : (
        <p className="text-xs text-slate-300 leading-relaxed">
          {announcement.content}
        </p>
      )}
    </div>
  );
}
