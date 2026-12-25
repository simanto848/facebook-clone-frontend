"use client";

import React from "react";
import { Search } from "lucide-react";
import type { PostType } from "@/store/postStore";
import ExploreQuickMatches from "./ExploreQuickMatches";
import { ExplorePostsGrid } from "./ExplorePostsGrid";

interface ExploreAllTabProps {
  searchQuery: string;
  matchedUsers: any[];
  matchedGroups: any[];
  posts: PostType[];
  postLayout: "list" | "grid";
  onViewAllPeople: () => void;
  onViewAllGroups: () => void;
}

export function ExploreAllTab({
  searchQuery,
  matchedUsers,
  matchedGroups,
  posts,
  postLayout,
  onViewAllPeople,
  onViewAllGroups,
}: ExploreAllTabProps) {
  return (
    <div className="space-y-6">
      <ExploreQuickMatches
        searchQuery={searchQuery}
        matchedUsers={matchedUsers}
        matchedGroups={matchedGroups}
        onViewAllPeople={onViewAllPeople}
        onViewAllGroups={onViewAllGroups}
      />

      <ExplorePostsGrid
        posts={posts}
        postLayout={postLayout}
        emptyIcon={<Search size={36} className="text-slate-400" />}
        emptyTitle="No matches found"
        emptyDescription="Try selecting a different topic tag or adjusting your search phrase."
      />
    </div>
  );
}
