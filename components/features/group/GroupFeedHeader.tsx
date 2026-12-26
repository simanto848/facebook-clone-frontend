"use client";

import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui";

interface GroupFeedHeaderProps {
  onCreatePost: () => void;
}

export function GroupFeedHeader({ onCreatePost }: GroupFeedHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <h3 className="font-bold text-sm text-white">Group Feed</h3>
      <Button
        variant="primary"
        size="sm"
        leftIcon={<Plus size={14} />}
        onClick={onCreatePost}
      >
        New Post
      </Button>
    </div>
  );
}
