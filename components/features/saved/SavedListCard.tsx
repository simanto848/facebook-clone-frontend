"use client";

import React from "react";
import { BookmarkX, CheckSquare, Square, Tag } from "lucide-react";
import PostCard from "@/components/features/post/PostCard";
import type { SavedPostItem } from "@/components/features/saved/SavedGridCard";

export interface SavedListCardProps {
  post: SavedPostItem;
  isBatchMode: boolean;
  isSelected: boolean;
  customCollections: { id: string; name: string; color?: string }[];
  onToggleSelect: (id: string) => void;
  onAssignCategory: (postId: string, category: string) => void;
  onUnbookmark: (bookmarkId: string, postId: string) => void;
}

export function SavedListCard({
  post,
  isBatchMode,
  isSelected,
  customCollections,
  onToggleSelect,
  onAssignCategory,
  onUnbookmark,
}: SavedListCardProps) {
  return (
    <div className="relative group">
      {isBatchMode && (
        <div
          onClick={() => onToggleSelect(post.id)}
          className="absolute top-4 left-4 z-20 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 shadow-md backdrop-blur-xs cursor-pointer hover:border-blue-500 transition"
        >
          {isSelected ? (
            <CheckSquare size={16} className="text-blue-400" />
          ) : (
            <Square size={16} className="text-slate-400" />
          )}
          <span className="text-xs font-medium text-slate-200">
            {isSelected ? "Selected" : "Select"}
          </span>
        </div>
      )}
      <div className="absolute top-4 right-14 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
        <div className="relative flex items-center">
          <Tag size={12} className="absolute left-2 text-slate-400 pointer-events-none" />
          <select
            value={post.category || "discussions"}
            onChange={(e) => onAssignCategory(post.id, e.target.value)}
            className="bg-slate-800/90 text-slate-200 text-[11px] font-medium rounded-lg pl-6 pr-2 py-1 border border-slate-700 outline-none hover:border-slate-500 transition cursor-pointer shadow-md"
            title="Assign category tag"
          >
            <option value="discussions">Discussions</option>
            <option value="media">Media</option>
            <option value="articles">Articles</option>
            {customCollections.map((c) => (
              <option key={c.id} value={c.id}>
                📁 {c.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onUnbookmark(post.bookmarkId || "", post.id)}
          className="px-2.5 py-1 text-[11px] font-medium bg-rose-600/90 hover:bg-rose-600 text-white rounded-lg shadow-md backdrop-blur-xs flex items-center gap-1 transition cursor-pointer"
          title="Remove from saved bookmarks"
        >
          <BookmarkX size={13} />
          Remove
        </button>
      </div>
      <PostCard post={post} />
    </div>
  );
}
