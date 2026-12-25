"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { EmptyState, Loader } from "@/components/ui";
import type { PostType } from "@/store/postStore";
import { SavedGridCard } from "./SavedGridCard";
import { SavedListCard } from "./SavedListCard";

type SavedPostItem = PostType & { bookmarkId?: string; category?: string };

interface SavedPostsResultsProps {
  loading: boolean;
  posts: SavedPostItem[];
  viewMode: "grid" | "list";
  searchQuery: string;
  selectedCategory: string;
  isBatchMode: boolean;
  selectedIds: Set<string>;
  customCollections: { id: string; name: string; color?: string }[];
  onToggleSelect: (id: string) => void;
  onAssignCategory: (postId: string, category: string) => void;
  onUnbookmark: (bookmarkId: string, postId: string) => void | Promise<void>;
}

export function SavedPostsResults({
  loading,
  posts,
  viewMode,
  searchQuery,
  selectedCategory,
  isBatchMode,
  selectedIds,
  customCollections,
  onToggleSelect,
  onAssignCategory,
  onUnbookmark,
}: SavedPostsResultsProps) {
  if (loading) {
    return (
      <div className="py-16 text-center">
        <Loader label="Loading bookmarked posts..." />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon={<Bookmark size={36} className="text-yellow-400 fill-yellow-400/20" />}
        title={searchQuery ? "No matching saved posts found" : "No bookmarked posts found"}
        description={
          searchQuery
            ? `No saved items match "${searchQuery}". Try searching for another keyword or author.`
            : selectedCategory === "all"
            ? "Save posts from your main feed or community channels to access them quickly anytime."
            : `No saved posts match the "${selectedCategory}" category filter.`
        }
      />
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {posts.map((post) => (
          <SavedGridCard
            key={post.id}
            post={post}
            isBatchMode={isBatchMode}
            isSelected={selectedIds.has(post.id)}
            onToggleSelect={onToggleSelect}
            onUnbookmark={onUnbookmark}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <SavedListCard
          key={post.id}
          post={post}
          isBatchMode={isBatchMode}
          isSelected={selectedIds.has(post.id)}
          customCollections={customCollections}
          onToggleSelect={onToggleSelect}
          onAssignCategory={onAssignCategory}
          onUnbookmark={onUnbookmark}
        />
      ))}
    </div>
  );
}
