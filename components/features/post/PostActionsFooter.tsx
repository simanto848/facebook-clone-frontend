"use client";

import React, { useState } from "react";
import { Heart, MessageSquare, Send, Share2 } from "lucide-react";
import { Button } from "@/components/ui";
import ReactionPicker from "./ReactionPicker";
import SaveButton from "./SaveButton";

export interface PostActionsFooterProps {
  postId: string;
  userReaction?: string;
  userReactionObj?: {
    emoji: string;
    label: string;
    color: string;
  } | null;
  isSaved: boolean;
  onReactionSelect: (reaction: string) => void;
  onToggleComments: () => void;
  onToggleSave: () => void;
  onOpenShare: () => void;
  onOpenSend: () => void;
}

export function PostActionsFooter({
  postId,
  userReaction,
  userReactionObj,
  isSaved,
  onReactionSelect,
  onToggleComments,
  onToggleSave,
  onOpenShare,
  onOpenSend,
}: PostActionsFooterProps) {
  const [showReactionPicker, setShowReactionPicker] = useState(false);

  return (
    <div className="relative flex items-center justify-between border-t border-[#1f2937] p-3 text-slate-400">
      {/* Like Button with Reaction Picker hover */}
      <div
        className="relative flex-1 flex justify-center"
        onMouseEnter={() => setShowReactionPicker(true)}
        onMouseLeave={() => setShowReactionPicker(false)}
      >
        <button
          onClick={() => onReactionSelect(userReaction || "like")}
          className={`
            flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-medium transition
            ${userReactionObj ? `${userReactionObj.color} bg-slate-800/30 font-semibold` : "hover:bg-[#1f2937] hover:text-white"}
          `}
        >
          {userReactionObj ? (
            <span>{userReactionObj.emoji}</span>
          ) : (
            <Heart size={18} />
          )}
          <span>{userReactionObj ? userReactionObj.label : "Like"}</span>
        </button>

        {showReactionPicker && (
          <ReactionPicker
            onSelect={(reaction) => onReactionSelect(reaction)}
            onClose={() => setShowReactionPicker(false)}
          />
        )}
      </div>

      {/* Comment Action Toggle */}
      <div className="flex-1 flex justify-center">
        <Button
          variant="ghost"
          fullWidth
          leftIcon={<MessageSquare size={18} />}
          onClick={onToggleComments}
        >
          Comment
        </Button>
      </div>

      {/* Save/Bookmark Action Button */}
      <div className="flex-1 flex justify-center">
        <SaveButton
          isSaved={isSaved}
          onClick={onToggleSave}
          showText={true}
          postId={postId}
        />
      </div>

      {/* Share Modal Action Trigger */}
      <div className="flex-1 flex justify-center">
        <Button
          variant="ghost"
          fullWidth
          leftIcon={<Share2 size={18} />}
          onClick={onOpenShare}
        >
          Share
        </Button>
      </div>

      {/* Send Action */}
      <div className="flex-1 flex justify-center">
        <Button
          variant="ghost"
          fullWidth
          leftIcon={<Send size={18} />}
          onClick={onOpenSend}
        >
          Send
        </Button>
      </div>
    </div>
  );
}
