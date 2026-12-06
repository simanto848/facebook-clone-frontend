import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe, Check, Share2, ExternalLink, ThumbsUp } from "lucide-react";
import { Card, CardContent, Badge, Avatar, Button } from "@/components/ui";

export interface BrandPageItem {
  id: string;
  name: string;
  handle?: string;
  category: string;
  description: string;
  likes: number;
  avatar: string;
  cover: string;
  website?: string;
  isLiked?: boolean;
  isOwner?: boolean;
}

export interface BrandPageCardProps {
  page: BrandPageItem;
  isLiked: boolean;
  isCopied?: boolean;
  onToggleLike: (pageId: string) => void;
  onShare: (page: BrandPageItem) => void;
}

export default function BrandPageCard({
  page,
  isLiked,
  isCopied = false,
  onToggleLike,
  onShare,
}: BrandPageCardProps) {
  return (
    <Card hover className="flex flex-col justify-between group overflow-hidden">
      <Link href={`/pages/${page.id}`} className="relative h-28 w-full overflow-hidden block">
        <Image
          src={page.cover}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          alt="cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        {page.isOwner && (
          <div className="absolute top-2 right-2">
            <Badge variant="success" size="sm">
              Admin
            </Badge>
          </div>
        )}
      </Link>

      <CardContent className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="flex gap-3 items-start">
          <Link href={`/pages/${page.id}`} className="-mt-8 z-10 block cursor-pointer">
            <Avatar
              src={page.avatar}
              name={page.name}
              size="lg"
              className="border-2 border-[#111827] shadow-md"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <Link href={`/pages/${page.id}`} className="hover:text-blue-400 transition cursor-pointer">
              <h3 className="text-sm font-bold text-white truncate hover:underline">
                {page.name}
              </h3>
            </Link>
            <p className="text-[11px] text-slate-400 font-mono truncate">
              @{page.handle || page.name.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 20)}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <Badge variant="primary" size="sm">
                {page.category}
              </Badge>
              {page.website && (
                <a
                  href={page.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition"
                  title={page.website}
                >
                  <Globe size={12} />
                </a>
              )}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {page.description}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-[#1f2937]/60">
          <span className="text-xs text-slate-400 font-semibold">
            {page.likes.toLocaleString()} likes
          </span>
          <div className="flex gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onShare(page)}
              className="text-slate-400 hover:text-white px-2"
              title="Share Page Link"
            >
              {isCopied ? (
                <Check size={13} className="text-emerald-400" />
              ) : (
                <Share2 size={13} />
              )}
            </Button>
            <Link
              href={`/pages/${page.id}`}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-[#1f2937] bg-[#0f172a] hover:bg-[#1f2937] text-slate-300 transition"
            >
              <ExternalLink size={12} /> View
            </Link>
            <Button
              variant={isLiked ? "primary" : "secondary"}
              size="sm"
              leftIcon={<ThumbsUp size={13} />}
              onClick={() => onToggleLike(page.id)}
            >
              {isLiked ? "Liked" : "Like Page"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
