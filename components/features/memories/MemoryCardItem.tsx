"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Check, Copy, Heart, Share2, Star } from "lucide-react";
import { Avatar, Badge, Button, Card, CardContent } from "@/components/ui";

export interface MemoryItem {
  id: string;
  type: "post" | "friendship";
  yearsAgo: number;
  dateStr: string;
  content: string;
  mediaUrl?: string;
  authorName?: string;
  authorAvatar?: string;
  friendName?: string;
  friendAvatar?: string;
}

export interface MemoryCardItemProps {
  memory: MemoryItem;
  isCopied: boolean;
  isFavorited: boolean;
  isShared: boolean;
  onCopy: (memory: MemoryItem, e: React.MouseEvent) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onShare: (memory: MemoryItem) => void;
}

export function MemoryCardItem({
  memory: m,
  isCopied,
  isFavorited,
  isShared,
  onCopy,
  onToggleFavorite,
  onShare,
}: MemoryCardItemProps) {
  return (
    <Card hover>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#1f2937]/60 pb-3">
          <div className="flex items-center gap-2">
            <Calendar size={15} className="text-purple-400" />
            <span className="text-xs font-bold text-purple-400">
              {m.yearsAgo} Year{m.yearsAgo > 1 ? "s" : ""} Ago Today
            </span>
            <span className="text-xs text-slate-500">• {m.dateStr}</span>
            {m.type === "friendship" && (
              <Badge variant="success" size="sm" className="hidden sm:inline-flex gap-1 items-center">
                <Heart size={10} className="fill-emerald-400" /> Friendship
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => onCopy(m, e)}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                isCopied
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                  : "bg-slate-800/80 border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-700"
              }`}
              title={isCopied ? "Memory text copied!" : "Copy memory text"}
            >
              {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            </button>
            <button
              type="button"
              onClick={(e) => onToggleFavorite(m.id, e)}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                isFavorited
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-400 hover:bg-amber-500/30"
                  : "bg-slate-800/80 border-slate-700/60 text-slate-400 hover:text-amber-300 hover:bg-slate-700"
              }`}
              title={isFavorited ? "Unstar memory" : "Star memory as favorite"}
            >
              <Star size={14} className={isFavorited ? "fill-amber-400" : ""} />
            </button>
            <Button
              variant={isShared ? "success" : "secondary"}
              size="sm"
              leftIcon={isShared ? <Check size={13} /> : <Share2 size={13} />}
              onClick={() => onShare(m)}
            >
              {isShared ? "Shared to Feed!" : "Share Memory"}
            </Button>
          </div>
        </div>

        {m.type === "friendship" ? (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
            {m.friendAvatar && (
              <Avatar src={m.friendAvatar} name={m.friendName || "Friend"} size="md" />
            )}
            <div>
              <p className="text-sm font-semibold text-white">{m.content}</p>
              <p className="text-xs text-purple-300">
                Celebrating {m.yearsAgo} year{m.yearsAgo > 1 ? "s" : ""} of connection
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {m.authorAvatar && (
              <div className="flex items-center gap-2.5">
                <Avatar src={m.authorAvatar} name={m.authorName || "You"} size="sm" />
                <div>
                  <h4 className="text-xs font-bold text-white">{m.authorName}</h4>
                  <span className="text-[10px] text-slate-400">{m.dateStr}</span>
                </div>
              </div>
            )}
            <p className="text-sm text-slate-200 leading-relaxed">{m.content}</p>
          </div>
        )}

        {m.mediaUrl && (
          <div className="relative h-64 rounded-xl overflow-hidden border border-[#1f2937] shadow-md">
            <Image src={m.mediaUrl} fill sizes="100vw" className="object-cover" alt="Memory media" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
