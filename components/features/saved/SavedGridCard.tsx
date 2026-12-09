"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, BookmarkX, CheckSquare, Square } from "lucide-react";
import type { PostType } from "@/store/postStore";

export type SavedPostItem = PostType & { bookmarkId?: string; category?: string };

export interface SavedGridCardProps {
  post: SavedPostItem;
  isBatchMode: boolean;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onUnbookmark: (bookmarkId: string, postId: string) => void;
}

export function SavedGridCard({
  post,
  isBatchMode,
  isSelected,
  onToggleSelect,
  onUnbookmark,
}: SavedGridCardProps) {
  return (
    <div
      onClick={isBatchMode ? () => onToggleSelect(post.id) : undefined}
      className={`rounded-2xl border bg-[#111827] overflow-hidden flex flex-col justify-between group hover:border-slate-700 transition ${
        isBatchMode ? "cursor-pointer" : ""
      } ${
        isSelected ? "border-blue-500 ring-2 ring-blue-500/30" : "border-[#1f2937]"
      }`}
    >
      <div className="relative aspect-video bg-slate-900 overflow-hidden">
        {isBatchMode && (
          <div className="absolute top-2 left-2 z-10 p-1.5 rounded-lg bg-black/70 backdrop-blur-xs text-white">
            {isSelected ? (
              <CheckSquare size={16} className="text-blue-400" />
            ) : (
              <Square size={16} className="text-slate-300" />
            )}
          </div>
        )}
        {post.images && post.images.length > 0 ? (
          <img
            src={post.images[0]}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : post.article?.thumbnail ? (
          <img
            src={post.article.thumbnail}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-slate-900 to-[#1e293b] p-4 text-center">
            <Bookmark className="text-yellow-400/40 mb-1" size={26} />
            <p className="text-xs text-slate-400 line-clamp-2 px-2">
              {post.content || "Saved Post"}
            </p>
          </div>
        )}
        <div className="absolute top-2 right-2 flex items-center gap-1.5">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-white border border-white/10 uppercase">
            {post.category || "discussions"}
          </span>
          {!isBatchMode && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onUnbookmark(post.bookmarkId || "", post.id);
              }}
              className="p-1 rounded-md bg-black/70 hover:bg-rose-600 text-white transition cursor-pointer"
              title="Remove bookmark"
            >
              <BookmarkX size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
            <span className="text-xs font-bold text-white truncate">{post.author.name}</span>
            <span className="text-[10px] text-slate-500">• {post.createdAt}</span>
          </div>
          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
            {post.article?.title || post.content || "Saved item"}
          </p>
        </div>

        <div className="pt-2 border-t border-[#1f2937]/70 flex items-center justify-between text-[11px] text-slate-400">
          <Link
            href={`/post/${post.id}`}
            className="text-blue-400 hover:text-blue-300 font-semibold"
            onClick={(e) => isBatchMode && e.preventDefault()}
          >
            View Post →
          </Link>
          <span className="capitalize text-slate-500">{post.type}</span>
        </div>
      </div>
    </div>
  );
}
