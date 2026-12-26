"use client";

import React from "react";
import { Image as ImageIcon } from "lucide-react";
import { EmptyState } from "@/components/ui";
import type { PostType } from "@/store/postStore";
import MediaGrid from "./MediaGrid";

interface PublicProfileMediaTabProps {
  displayName: string;
  mediaPosts: PostType[];
}

export function PublicProfileMediaTab({
  displayName,
  mediaPosts,
}: PublicProfileMediaTabProps) {
  return (
    <div>
      {mediaPosts.length === 0 ? (
        <EmptyState
          icon={<ImageIcon size={36} className="text-slate-500" />}
          title="No media posts"
          description={`${displayName} has not shared any photos or videos.`}
        />
      ) : (
        <MediaGrid posts={mediaPosts} />
      )}
    </div>
  );
}
