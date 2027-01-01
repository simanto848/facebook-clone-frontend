"use client";

import React from "react";
import { X } from "lucide-react";

interface CreatePostFeelingBadgeProps {
  emoji: string;
  label: string;
  type?: "feeling" | "activity";
  onRemove: () => void;
}

export function CreatePostFeelingBadge({
  emoji,
  label,
  type,
  onRemove,
}: CreatePostFeelingBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium">
      <span>
        {type === "activity" ? `${emoji} ${label}` : `is feeling ${emoji} ${label}`}
      </span>
      <button
        type="button"
        onClick={onRemove}
        className="hover:text-white transition ml-0.5 cursor-pointer"
        title="Remove feeling"
      >
        <X size={12} />
      </button>
    </div>
  );
}
