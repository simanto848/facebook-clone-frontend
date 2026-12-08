"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, Check, Edit3, Flag, Share2, Shield, Trash2, UserPlus } from "lucide-react";
import { Avatar, Badge, Button } from "@/components/ui";

export interface GroupCoverBannerProps {
  name: string;
  cover?: string | null;
  avatar?: string | null;
  category?: string | null;
  memberCount: number;
  copied: boolean;
  isJoined: boolean;
  isJoinLoading: boolean;
  onBack: () => void;
  onShare: () => void;
  onOpenRules: () => void;
  onOpenInvite: () => void;
  onOpenEdit: () => void;
  onOpenDelete: () => void;
  onOpenReport: () => void;
  onMembershipClick: () => void;
}

export function GroupCoverBanner({
  name,
  cover,
  avatar,
  category,
  memberCount,
  copied,
  isJoined,
  isJoinLoading,
  onBack,
  onShare,
  onOpenRules,
  onOpenInvite,
  onOpenEdit,
  onOpenDelete,
  onOpenReport,
  onMembershipClick,
}: GroupCoverBannerProps) {
  return (
    <div className="relative h-52 rounded-3xl overflow-hidden border border-[#1f2937] shadow-2xl">
      <Image
        src={cover || "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800"}
        fill
        sizes="100vw"
        className="object-cover"
        alt={name}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

      <div className="absolute top-4 left-4 z-10">
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<ArrowLeft size={14} />}
          onClick={onBack}
        >
          Back
        </Button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
        <div className="flex items-center gap-4">
          <Avatar
            src={avatar || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120"}
            name={name}
            size="xl"
          />
          <div>
            <h1 className="text-2xl font-bold text-white leading-tight drop-shadow-md">{name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="primary" size="sm">{category || "Community"}</Badge>
              <span className="text-xs text-slate-300 font-semibold">{memberCount} members</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={copied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
            onClick={onShare}
            className="border border-[#1f2937] text-slate-200 hover:text-white"
          >
            {copied ? "Copied!" : "Share"}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Shield size={14} className="text-blue-400" />}
            onClick={onOpenRules}
            className="border border-[#1f2937] text-slate-200 hover:text-white"
          >
            Rules
          </Button>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<UserPlus size={14} className="text-emerald-400" />}
            onClick={onOpenInvite}
            className="border border-[#1f2937] text-slate-200 hover:text-white"
          >
            Invite
          </Button>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Edit3 size={14} className="text-blue-400" />}
            onClick={onOpenEdit}
            className="border border-[#1f2937] text-slate-200 hover:text-white"
          >
            Edit
          </Button>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Trash2 size={14} className="text-red-400" />}
            onClick={onOpenDelete}
            className="border border-[#1f2937] text-slate-200 hover:text-red-400"
          >
            Delete
          </Button>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Flag size={14} className="text-amber-400" />}
            onClick={onOpenReport}
            className="border border-[#1f2937] text-slate-200 hover:text-white"
          >
            Report
          </Button>

          <Button
            variant={isJoined ? "secondary" : "primary"}
            size="sm"
            leftIcon={isJoined ? <Check size={14} /> : <UserPlus size={14} />}
            loading={isJoinLoading}
            onClick={onMembershipClick}
            className={isJoined ? "" : "bg-blue-600 hover:bg-blue-500"}
          >
            {isJoined ? "Joined Guild" : "Join Guild"}
          </Button>
        </div>
      </div>
    </div>
  );
}
