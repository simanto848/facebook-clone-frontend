"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import PostCard from "@/components/features/post/PostCard";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";

export interface PageTimelineSectionProps {
  posts: PostType[];
}

export function PageTimelineSection({ posts }: PageTimelineSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
        Page Timeline
      </h3>
      {posts.length === 0 ? (
        <EmptyState
          icon={<MessageSquare size={36} className="text-slate-500" />}
          title="No posts yet"
          description="Be the first to publish an official update to this page timeline."
        />
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </div>
  );
}
