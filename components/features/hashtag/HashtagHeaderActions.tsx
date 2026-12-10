"use client";

import React from "react";
import { Bell, Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui";

export interface HashtagHeaderActionsProps {
  copiedLink: boolean;
  following: boolean;
  onShare: () => void;
  onToggleFollow: () => void;
}

export function HashtagHeaderActions({
  copiedLink,
  following,
  onShare,
  onToggleFollow,
}: HashtagHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        leftIcon={copiedLink ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
        onClick={onShare}
      >
        {copiedLink ? "Copied Link" : "Share Topic"}
      </Button>
      <Button
        variant={following ? "secondary" : "primary"}
        size="sm"
        leftIcon={following ? <Check size={14} className="text-emerald-400" /> : <Bell size={14} />}
        onClick={onToggleFollow}
      >
        {following ? "Following Topic" : "Follow Topic"}
      </Button>
    </div>
  );
}
