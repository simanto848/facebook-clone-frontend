import React from "react";
import { Music } from "lucide-react";

export interface ReelCaptionOverlayProps {
  author: {
    name: string;
    handle: string;
    avatar: string;
  };
  authorId?: string;
  caption: string;
  musicTitle: string;
  isFollowing?: boolean;
  onFollowAuthor: (authorId: string) => void;
}

export default function ReelCaptionOverlay({
  author,
  authorId,
  caption,
  musicTitle,
  isFollowing = false,
  onFollowAuthor,
}: ReelCaptionOverlayProps) {
  return (
    <div className="absolute bottom-4 left-4 right-16 z-20 space-y-2">
      <div className="flex items-center gap-2.5">
        <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/30">
          <img src={author.avatar} alt="" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-bold text-white leading-tight">{author.name}</p>
          <p className="text-[10px] text-slate-300">@{author.handle}</p>
        </div>
        {authorId && (
          <button
            type="button"
            onClick={() => onFollowAuthor(authorId)}
            className={`ml-2 px-3 py-1 rounded-full text-[10px] font-bold transition cursor-pointer ${
              isFollowing
                ? "bg-slate-700 text-slate-300 hover:bg-slate-600"
                : "bg-blue-600 text-white hover:bg-blue-500"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        )}
      </div>

      <p className="text-xs text-white leading-snug line-clamp-2 drop-shadow-md">
        {caption}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
        <Music size={12} className="animate-bounce" />
        <span className="truncate">{musicTitle}</span>
      </div>
    </div>
  );
}
