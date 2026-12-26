"use client";

import React from "react";
import { Grid } from "lucide-react";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";
import TimelineFilterBar from "./TimelineFilterBar";
import PostCard from "@/components/features/post/PostCard";

interface PublicProfilePostsTabProps {
  displayName: string;
  totalPostsCount: number;
  mediaPostsCount: number;
  filteredPosts: PostType[];
  postFormatFilter: "all" | "media" | "text";
  onFormatFilterChange: (filter: "all" | "media" | "text") => void;
}

export function PublicProfilePostsTab({
  displayName,
  totalPostsCount,
  mediaPostsCount,
  filteredPosts,
  postFormatFilter,
  onFormatFilterChange,
}: PublicProfilePostsTabProps) {
  return (
    <div className="space-y-4">
      {totalPostsCount > 0 && (
        <TimelineFilterBar
          activeFilter={postFormatFilter}
          onChange={onFormatFilterChange}
          totalCount={totalPostsCount}
          mediaCount={mediaPostsCount}
        />
      )}

      {filteredPosts.length === 0 ? (
        <EmptyState
          icon={<Grid size={36} className="text-slate-500" />}
          title={
            postFormatFilter !== "all"
              ? `No ${postFormatFilter} posts found`
              : "No posts yet"
          }
          description={
            postFormatFilter !== "all"
              ? `There are no ${postFormatFilter} format posts on this timeline.`
              : `${displayName} has not published any posts to their timeline.`
          }
        />
      ) : (
        filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </div>
  );
}
