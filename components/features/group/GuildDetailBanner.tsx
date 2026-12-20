"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Avatar, Badge, Button } from "@/components/ui";

export interface Guild {
  id: string;
  name: string;
  avatar: string;
  cover: string;
  members: string;
  category: string;
  description: string;
}

interface GuildDetailBannerProps {
  guild: Guild;
  isJoined: boolean;
  onBack: () => void;
  onToggleJoin: (guildId: string) => void;
}

export function GuildDetailBanner({
  guild,
  isJoined,
  onBack,
  onToggleJoin,
}: GuildDetailBannerProps) {
  return (
    <div className="relative h-48 rounded-2xl overflow-hidden border border-[#1f2937] shadow-xl">
      <Image src={guild.cover} fill sizes="100vw" className="object-cover" alt={guild.name} />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute top-4 left-4 z-10">
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<ArrowLeft size={14} />}
          onClick={onBack}
        >
          Back to Browse
        </Button>
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={guild.avatar} name={guild.name} size="xl" />
          <div>
            <h2 className="text-xl font-bold text-white leading-tight">{guild.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="primary" size="sm">{guild.members} members</Badge>
              <Badge variant="outline" size="sm">{guild.category}</Badge>
            </div>
          </div>
        </div>
        <Button
          variant={isJoined ? "secondary" : "primary"}
          size="sm"
          onClick={() => onToggleJoin(guild.id)}
        >
          {isJoined ? "Joined" : "Join Guild"}
        </Button>
      </div>
    </div>
  );
}
