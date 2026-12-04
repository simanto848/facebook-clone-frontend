import React, { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";

export interface ReelActionSidebarProps {
  reelId: string;
  likes: number;
  comments: number;
  shares: number;
  hasLiked?: boolean;
  userReaction?: string;
  isSaved?: boolean;
  authorAvatar?: string;
  onToggleLike: (reelId: string) => void;
  onSelectReaction: (reelId: string, type: "LIKE" | "LOVE" | "HAHA" | "WOW") => void;
  onOpenComments: () => void;
  onShare: (reelId: string) => void;
  onToggleSave: (reelId: string) => void;
}

export default function ReelActionSidebar({
  reelId,
  likes,
  comments,
  shares,
  hasLiked,
  userReaction,
  isSaved,
  authorAvatar,
  onToggleLike,
  onSelectReaction,
  onOpenComments,
  onShare,
  onToggleSave,
}: ReelActionSidebarProps) {
  const [showReactionPicker, setShowReactionPicker] = useState(false);

  return (
    <div className="absolute right-4 bottom-16 z-20 flex flex-col items-center gap-5">
      {/* Like / Reaction Button */}
      <div className="relative flex flex-col items-center gap-1">
        {showReactionPicker && (
          <div className="absolute right-0 bottom-full mb-3 flex items-center gap-1.5 p-2 rounded-full bg-black/85 backdrop-blur-md border border-white/20 shadow-2xl z-30 animate-in fade-in zoom-in-95">
            {(
              [
                { type: "LIKE", emoji: "👍" },
                { type: "LOVE", emoji: "❤️" },
                { type: "HAHA", emoji: "😂" },
                { type: "WOW", emoji: "🔥" },
              ] as const
            ).map((r) => (
              <button
                key={r.type}
                type="button"
                onClick={() => {
                  onSelectReaction(reelId, r.type);
                  setShowReactionPicker(false);
                }}
                className="text-lg hover:scale-130 transition-transform cursor-pointer p-1"
              >
                {r.emoji}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggleLike(reelId)}
          onContextMenu={(e) => {
            e.preventDefault();
            setShowReactionPicker((prev) => !prev);
          }}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition cursor-pointer shadow-lg ${
            hasLiked
              ? "bg-red-600/30 text-red-500 border border-red-500/50 scale-110"
              : "bg-black/50 text-white hover:bg-black/70"
          }`}
          title="Like or long-press for reactions"
        >
          {userReaction === "LOVE" ? (
            <span className="text-xl">❤️</span>
          ) : userReaction === "HAHA" ? (
            <span className="text-xl">😂</span>
          ) : userReaction === "WOW" ? (
            <span className="text-xl">🔥</span>
          ) : (
            <Heart size={22} className={hasLiked ? "fill-current" : ""} />
          )}
        </button>
        <span className="text-[11px] font-bold drop-shadow-md">{likes}</span>
      </div>

      {/* Comments Button */}
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={onOpenComments}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition cursor-pointer shadow-lg"
          title="View and add comments"
        >
          <MessageCircle size={22} />
        </button>
        <span className="text-[11px] font-bold drop-shadow-md">{comments}</span>
      </div>

      {/* Share Button */}
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => onShare(reelId)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition cursor-pointer shadow-lg"
          title="Share reel"
        >
          <Share2 size={22} />
        </button>
        <span className="text-[11px] font-bold drop-shadow-md">{shares}</span>
      </div>

      {/* Bookmark / Save Button */}
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => onToggleSave(reelId)}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition cursor-pointer shadow-lg ${
            isSaved
              ? "bg-amber-500 text-slate-900 border border-amber-400 scale-105"
              : "bg-black/50 text-white hover:bg-black/70"
          }`}
          title={isSaved ? "Saved to bookmarks" : "Save reel"}
        >
          <Bookmark size={22} className={isSaved ? "fill-current" : ""} />
        </button>
        <span className="text-[10px] font-bold drop-shadow-md">
          {isSaved ? "Saved" : "Save"}
        </span>
      </div>

      {/* Audio Spinner */}
      {authorAvatar && (
        <div className="h-10 w-10 rounded-full border-2 border-white/60 overflow-hidden animate-spin [animation-duration:6s] shadow-lg">
          <img src={authorAvatar} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );
}
