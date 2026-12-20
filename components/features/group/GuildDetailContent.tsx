"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui";
import PostCard from "@/components/features/post/PostCard";
import type { PostType } from "@/store/postStore";

interface GuildDetailContentProps {
  description: string;
  posts: PostType[];
}

export function GuildDetailContent({ description, posts }: GuildDetailContentProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-1">
          <span className="font-bold text-white block text-sm">About Guild</span>
          <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
