import React from "react";
import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { Avatar } from "@/components/ui";
import { PostType } from "@/store/postStore";

export interface HashtagPostGridCardProps {
  post: PostType;
  onSelect: (post: PostType) => void;
}

export default function HashtagPostGridCard({
  post,
  onSelect,
}: HashtagPostGridCardProps) {
  const mediaUrl =
    (post.images && post.images.length > 0 && post.images[0]) ||
    (post.type === "image" && post.images?.[0]) ||
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600";

  const totalLikes =
    (post.reactions?.like || 0) +
    (post.reactions?.love || 0) +
    (post.reactions?.haha || 0) +
    (post.reactions?.wow || 0);

  const commentsCount = Array.isArray(post.comments) ? post.comments.length : 0;

  return (
    <div
      onClick={() => onSelect(post)}
      className="group relative aspect-square rounded-2xl overflow-hidden border border-[#1f2937] bg-[#111827] cursor-pointer"
    >
      <Image
        src={mediaUrl}
        alt="Post media"
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
      {/* Hover stats overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
        <div className="flex items-center gap-1.5">
          <Avatar src={post.author.avatar} name={post.author.name} size="xs" />
          <span className="text-[11px] font-semibold text-white truncate">
            {post.author.name}
          </span>
        </div>
        <p className="text-[11px] text-slate-200 line-clamp-2 leading-relaxed">
          {post.content}
        </p>
        <div className="flex items-center justify-between text-xs text-white pt-1 border-t border-white/10">
          <span className="flex items-center gap-1">
            <Heart size={12} className="fill-red-500 text-red-500" />
            <span>{totalLikes}</span>
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle size={12} className="text-blue-400" />
            <span>{commentsCount}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
