"use client";

import React from "react";
import { Hash, Loader2 } from "lucide-react";
import PostCard from "@/components/features/post/PostCard";
import HashtagPostGridCard from "@/components/features/hashtag/HashtagPostGridCard";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";

export interface HashtagPostsFeedProps {
  tag: string;
  loading: boolean;
  posts: PostType[];
  mediaFilter: "all" | "media" | "text";
  viewMode: "feed" | "grid";
  onSelectPreviewPost: (post: PostType) => void;
}

export function HashtagPostsFeed({
  tag,
  loading,
  posts,
  mediaFilter,
  viewMode,
  onSelectPreviewPost,
}: HashtagPostsFeedProps) {
  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400">
        <Loader2 size={32} className="animate-spin text-blue-500" />
        <span className="text-xs">Loading posts tagged with #{tag}...</span>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon={<Hash size={36} className="text-slate-400" />}
        title={
          mediaFilter !== "all"
            ? `No ${mediaFilter} posts found for #${tag}`
            : `No posts found for #${tag}`
        }
        description="Be the first developer to publish a post with this hashtag!"
      />
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {posts.map((post) => (
          <HashtagPostGridCard
            key={post.id}
            post={post}
            onSelect={onSelectPreviewPost}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
