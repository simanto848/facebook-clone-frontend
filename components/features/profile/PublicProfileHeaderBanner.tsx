"use client";

import React from "react";
import ProfileCover from "./ProfileCover";
import ProfileAvatar from "./ProfileAvatar";
import ProfileStatsBar from "./ProfileStatsBar";
import UserProfileActionButtons from "./UserProfileActionButtons";

interface PublicProfileHeaderBannerProps {
  coverPhoto: string;
  avatarUrl: string;
  displayName: string;
  username: string;
  bio?: string;
  isOnline?: boolean | null;
  isCurrentUser: boolean;
  friendStatus: "none" | "sent" | "friends";
  isFollowing: boolean;
  actionLoading: boolean;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  onFriendAction: () => void;
  onFollowToggle: () => void;
  onMessage: () => void;
  onBlock: () => void;
  onReport: () => void;
  onShowQr: () => void;
}

export function PublicProfileHeaderBanner({
  coverPhoto,
  avatarUrl,
  displayName,
  username,
  bio,
  isOnline,
  isCurrentUser,
  friendStatus,
  isFollowing,
  actionLoading,
  postsCount,
  followersCount,
  followingCount,
  onFriendAction,
  onFollowToggle,
  onMessage,
  onBlock,
  onReport,
  onShowQr,
}: PublicProfileHeaderBannerProps) {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#1f2937] bg-[#111827] shadow-2xl">
      <ProfileCover src={coverPhoto} alt={displayName} heightClassName="h-60" />

      <div className="relative px-6 pb-6 pt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 sm:-mt-20">
          <ProfileAvatar
            src={avatarUrl}
            alt={displayName}
            size="lg"
            isOnline={isOnline}
          />
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              {displayName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">@{username}</p>
            {bio && (
              <p className="text-xs text-slate-300 max-w-md pt-1 leading-relaxed">{bio}</p>
            )}
          </div>
        </div>

        {!isCurrentUser && (
          <UserProfileActionButtons
            friendStatus={friendStatus}
            isFollowing={isFollowing}
            actionLoading={actionLoading}
            onFriendAction={onFriendAction}
            onFollowToggle={onFollowToggle}
            onMessage={onMessage}
            onBlock={onBlock}
            onReport={onReport}
            onShowQr={onShowQr}
          />
        )}
      </div>

      <ProfileStatsBar
        postsCount={postsCount}
        followersCount={followersCount}
        followingCount={followingCount}
      />
    </div>
  );
}
