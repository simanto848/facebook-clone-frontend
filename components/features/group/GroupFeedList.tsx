"use client";

import React from "react";
import { Users } from "lucide-react";
import PostCard from "@/components/features/post/PostCard";
import { Button, EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";

export interface GroupFeedListProps {
  posts: PostType[];
  searchQuery: string;
  sortBy: "latest" | "popular";
  onClearSearch: () => void;
  onCreatePost: () => void;
}

export function GroupFeedList({
  posts,
  searchQuery,
  sortBy,
  onClearSearch,
  onCreatePost,
}: GroupFeedListProps) {
  let displayed = [...posts];
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    displayed = displayed.filter(
      (p) =>
        p.content.toLowerCase().includes(q) ||
        p.author.name.toLowerCase().includes(q) ||
        p.author.username.toLowerCase().includes(q)
    );
  }
  if (sortBy === "latest") {
    displayed.sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  } else if (sortBy === "popular") {
    const getScore = (p: PostType) => {
      const rxSum = Object.values(p.reactions || {}).reduce(
        (acc, v) => acc + (typeof v === "number" ? v : 0),
        0
      );
      return rxSum + (p.comments?.length || 0);
    };
    displayed.sort((a, b) => getScore(b) - getScore(a));
  }

  if (displayed.length === 0) {
    return (
      <EmptyState
        icon={<Users size={36} className="text-slate-500" />}
        title={searchQuery ? "No matching posts found" : "No posts in this group yet"}
        description={
          searchQuery
            ? `No group posts match "${searchQuery}". Try clearing search filter.`
            : "Be the first to share an update, question, or design in this community."
        }
        action={
          searchQuery ? (
            <Button size="sm" variant="secondary" onClick={onClearSearch}>
              Clear Search
            </Button>
          ) : (
            <Button size="sm" onClick={onCreatePost}>
              Create First Post
            </Button>
          )
        }
      />
    );
  }

  return (
    <>
      {displayed.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}
