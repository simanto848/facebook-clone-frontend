"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import type { PostType } from "@/store/postStore";
import ExplorePostsFilterBar from "./ExplorePostsFilterBar";
import { ExplorePostsGrid } from "./ExplorePostsGrid";

interface ExplorePostsTabProps {
  searchQuery: string;
  posts: PostType[];
  formatFilter: "all" | "media" | "text";
  onFormatChange: (val: "all" | "media" | "text") => void;
  timeframeFilter: "all" | "today" | "week" | "month";
  onTimeframeChange: (val: "all" | "today" | "week" | "month") => void;
  minEngagement: number;
  onMinEngagementChange: (val: number) => void;
  postSort: "newest" | "popular";
  onSortChange: (val: "newest" | "popular") => void;
  postLayout: "list" | "grid";
  onLayoutChange: (val: "list" | "grid") => void;
}

export function ExplorePostsTab({
  searchQuery,
  posts,
  formatFilter,
  onFormatChange,
  timeframeFilter,
  onTimeframeChange,
  minEngagement,
  onMinEngagementChange,
  postSort,
  onSortChange,
  postLayout,
  onLayoutChange,
}: ExplorePostsTabProps) {
  return (
    <div className="space-y-4">
      <ExplorePostsFilterBar
        formatFilter={formatFilter}
        onFormatChange={onFormatChange}
        timeframeFilter={timeframeFilter}
        onTimeframeChange={onTimeframeChange}
        minEngagement={minEngagement}
        onMinEngagementChange={onMinEngagementChange}
        postSort={postSort}
        onSortChange={onSortChange}
        postLayout={postLayout}
        onLayoutChange={onLayoutChange}
      />

      <ExplorePostsGrid
        posts={posts}
        postLayout={postLayout}
        emptyIcon={<MessageSquare size={36} className="text-slate-400" />}
        emptyTitle="No posts found"
        emptyDescription={
          searchQuery
            ? `No posts matched your search for "${searchQuery}".`
            : "No posts found in this topic."
        }
      />
    </div>
  );
}
