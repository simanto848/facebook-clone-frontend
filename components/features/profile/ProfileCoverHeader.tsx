"use client";

import React from "react";
import ProfileCover from "./ProfileCover";
import ProfileAvatar from "./ProfileAvatar";

interface ProfileCoverHeaderProps {
  coverPhoto: string;
  avatarUrl: string;
  displayName: string;
  onEditCover: () => void;
  onEditAvatar: () => void;
}

export function ProfileCoverHeader({
  coverPhoto,
  avatarUrl,
  displayName,
  onEditCover,
  onEditAvatar,
}: ProfileCoverHeaderProps) {
  return (
    <div className="relative">
      <ProfileCover
        src={coverPhoto}
        alt="Cover"
        heightClassName="h-72"
        onEditCover={onEditCover}
      />

      <div className="absolute left-12 -bottom-16">
        <ProfileAvatar
          src={avatarUrl}
          alt={displayName}
          size="xl"
          onEditAvatar={onEditAvatar}
        />
      </div>
    </div>
  );
}
