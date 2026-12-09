"use client";

import React from "react";
import PostCard from "@/components/features/post/PostCard";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";

export interface ExplorePostsGridProps {
  posts: PostType[];
  postLayout: "list" | "grid";
  emptyIcon: React.ReactNode;
  emptyTitle: string;
  emptyDescription: string;
}

export function ExplorePostsGrid({
  posts,
  postLayout,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}: ExplorePostsGridProps) {
  if (posts.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div
      className={
        postLayout === "grid"
          ? "grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
          : "space-y-6"
      }
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
