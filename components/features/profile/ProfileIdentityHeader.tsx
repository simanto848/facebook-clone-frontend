"use client";

import React from "react";
import { Globe, MapPin, Pencil, QrCode } from "lucide-react";
import ShareProfileButton from "@/components/features/profile/ShareProfileButton";
import { Button } from "@/components/ui";

export interface ProfileIdentityHeaderProps {
  displayName: string;
  username: string;
  location?: string | null;
  website?: string | null;
  shareUrl?: string;
  onShowQr: () => void;
  onEditProfile: () => void;
}

export function ProfileIdentityHeader({
  displayName,
  username,
  location,
  website,
  shareUrl,
  onShowQr,
  onEditProfile,
}: ProfileIdentityHeaderProps) {
  return (
    <div className="px-12 pt-20 pb-4 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white">{displayName}</h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span>@{username}</span>
          {location && (
            <span className="flex items-center gap-1">
              <MapPin size={13} className="text-blue-400" />
              {location}
            </span>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-blue-400 hover:underline"
            >
              <Globe size={13} />
              {website.replace(/^https?:\/\//, "")}
            </a>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <ShareProfileButton
          url={shareUrl}
          variant="secondary"
          className="rounded-full bg-[#1f2937] px-4 py-2 text-xs font-bold text-slate-200 hover:text-white hover:bg-[#2e3b4e] transition border border-slate-700 cursor-pointer shadow-none"
          label="Share Profile"
          copiedLabel="Link Copied!"
        />

        <Button
          variant="secondary"
          size="sm"
          leftIcon={<QrCode size={14} />}
          onClick={onShowQr}
          className="rounded-full bg-[#1f2937] px-4 py-2 text-xs font-bold text-slate-200 hover:text-white hover:bg-[#2e3b4e] transition border border-slate-700 cursor-pointer shadow-none"
          title="Display Profile QR Code"
        >
          QR Code
        </Button>

        <button
          onClick={onEditProfile}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-600/10 cursor-pointer"
        >
          <Pencil size={14} />
          Edit Profile
        </button>
      </div>
    </div>
  );
}
