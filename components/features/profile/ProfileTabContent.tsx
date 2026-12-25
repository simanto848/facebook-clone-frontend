"use client";

import React from "react";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";
import MediaGrid from "./MediaGrid";
import PostGridCard from "@/components/features/post/PostGridCard";
import PostCard from "@/components/features/post/PostCard";

interface ProfileTabContentProps {
  activeTab: string;
  posts: PostType[];
  mediaPosts: PostType[];
  searchQuery: string;
  postLayout: "feed" | "grid";
}

export function ProfileTabContent({
  activeTab,
  posts,
  mediaPosts,
  searchQuery,
  postLayout,
}: ProfileTabContentProps) {
  const list = searchQuery.trim()
    ? posts.filter((p) => p.content?.toLowerCase().includes(searchQuery.toLowerCase()))
    : posts;

  if (list.length === 0) {
    return (
      <EmptyState
        title={searchQuery ? `No posts matching "${searchQuery}"` : "No items found in this section"}
        description={
          searchQuery
            ? "Try searching for a different keyword or clear the search query."
            : "Items you post or interact with will display here."
        }
      />
    );
  }

  if (activeTab === "media") {
    return <MediaGrid posts={mediaPosts} />;
  }

  if (postLayout === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {list.map((post) => (
          <PostGridCard key={post.id} post={post} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {list.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
