"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface PostAuthorInfoProps {
  username: string;
  name: string;
  avatar: string;
  isShared?: boolean;
  metaBar: React.ReactNode;
}

export function PostAuthorInfo({
  username,
  name,
  avatar,
  isShared,
  metaBar,
}: PostAuthorInfoProps) {
  const profileHref = username === "alex" ? "/profile" : `/profile/${username}`;

  return (
    <div className="flex items-center gap-3">
      <Link
        href={profileHref}
        className="relative h-11 w-11 overflow-hidden rounded-full border border-[#1f2937] hover:opacity-85 transition shrink-0"
      >
        <Image src={avatar} alt={name} fill sizes="44px" className="object-cover" />
      </Link>

      <div>
        <div className="flex items-center gap-2">
          <Link
            href={profileHref}
            className="font-semibold text-white text-sm hover:underline hover:cursor-pointer"
          >
            {name}
          </Link>
          {isShared && (
            <span className="text-xs text-slate-500 font-medium">shared a post</span>
          )}
        </div>

        {metaBar}
      </div>
    </div>
  );
}
