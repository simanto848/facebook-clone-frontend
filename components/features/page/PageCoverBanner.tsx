"use client";

import React from "react";
import Image from "next/image";
import { Check, Edit3, Flag, Globe, Share2, ThumbsUp, Trash2 } from "lucide-react";
import { Badge, Button } from "@/components/ui";

export interface PageCoverBannerProps {
  name: string;
  cover?: string | null;
  avatar?: string | null;
  category?: string | null;
  description?: string | null;
  website?: string | null;
  likesCount: number;
  isLiked: boolean;
  likeLoading: boolean;
  copied: boolean;
  onShare: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onReport: () => void;
  onToggleLike: () => void;
}

export function PageCoverBanner({
  name,
  cover,
  avatar,
  category,
  description,
  website,
  likesCount,
  isLiked,
  likeLoading,
  copied,
  onShare,
  onEdit,
  onDelete,
  onReport,
  onToggleLike,
}: PageCoverBannerProps) {
  return (
    <div className="rounded-3xl border border-[#1f2937] bg-[#111827] overflow-hidden shadow-xl">
      {/* Cover Photo */}
      <div className="relative h-56 w-full bg-slate-800">
        <Image
          src={cover || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200"}
          alt={name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#111827] via-transparent to-black/30" />
      </div>

      {/* Profile Header Details */}
      <div className="p-6 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-14 mb-4">
          <div className="flex items-end gap-4">
            <div className="relative h-24 w-24 rounded-2xl overflow-hidden border-4 border-[#111827] bg-[#0f172a] shrink-0 shadow-lg">
              <Image
                src={avatar || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200"}
                alt={name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="mb-1">
              <h1 className="text-2xl font-black text-white">{name}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge variant="primary">{category || "Official Brand"}</Badge>
                <span className="text-xs text-slate-400">
                  {likesCount.toLocaleString()} followers
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="md"
              leftIcon={copied ? <Check size={16} className="text-emerald-400" /> : <Share2 size={16} />}
              onClick={onShare}
              className="border border-[#1f2937] text-slate-200 hover:text-white"
            >
              {copied ? "Copied!" : "Share"}
            </Button>

            <Button
              variant="secondary"
              size="md"
              leftIcon={<Edit3 size={15} className="text-blue-400" />}
              onClick={onEdit}
              className="border border-[#1f2937] text-slate-200 hover:text-white"
            >
              Edit
            </Button>

            <Button
              variant="secondary"
              size="md"
              leftIcon={<Trash2 size={15} className="text-red-400" />}
              onClick={onDelete}
              className="border border-[#1f2937] text-slate-200 hover:text-red-400"
            >
              Delete
            </Button>

            <Button
              variant="secondary"
              size="md"
              leftIcon={<Flag size={16} className="text-amber-400" />}
              onClick={onReport}
              className="border border-[#1f2937] text-slate-200 hover:text-white"
            >
              Report
            </Button>

            <Button
              variant={isLiked ? "secondary" : "primary"}
              size="md"
              leftIcon={<ThumbsUp size={16} className={isLiked ? "text-blue-400 fill-blue-400" : ""} />}
              loading={likeLoading}
              onClick={onToggleLike}
              className="flex-1 sm:flex-none"
            >
              {isLiked ? "Following Page" : "Follow Page"}
            </Button>
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0f172a] border border-[#1f2937] hover:border-slate-600 text-xs font-semibold text-slate-200 transition"
              >
                <Globe size={14} />
                <span>Website</span>
              </a>
            )}
          </div>
        </div>

        {description && (
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl mt-3">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
