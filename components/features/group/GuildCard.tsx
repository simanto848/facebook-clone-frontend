import React from "react";
import Link from "next/link";
import { Check, Share2 } from "lucide-react";
import { Card, CardContent, Avatar, Badge, Button } from "@/components/ui";

export interface GuildItem {
  id: string;
  name: string;
  avatar: string;
  cover?: string;
  members: string;
  category: string;
  description: string;
}

export interface GuildCardProps {
  guild: GuildItem;
  isJoined?: boolean;
  isOwner?: boolean;
  isCopied?: boolean;
  onToggleJoin: (guildId: string) => void;
  onCopyInviteLink: (guildId: string, e: React.MouseEvent) => void;
}

export default function GuildCard({
  guild,
  isJoined = false,
  isOwner = false,
  isCopied = false,
  onToggleJoin,
  onCopyInviteLink,
}: GuildCardProps) {
  return (
    <Card hover className="flex flex-col justify-between">
      <CardContent className="space-y-3">
        <div className="flex items-start gap-3">
          <Link href={`/groups/${guild.id}`}>
            <Avatar
              src={guild.avatar}
              name={guild.name}
              size="lg"
              className="hover:opacity-85 transition"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <Link href={`/groups/${guild.id}`}>
              <h4 className="font-bold text-white text-sm leading-tight truncate hover:text-blue-400 hover:underline transition">
                {guild.name}
              </h4>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" size="sm">
                {guild.category}
              </Badge>
              <span className="text-xs text-slate-400">{guild.members} members</span>
              {isOwner && (
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                  Admin
                </span>
              )}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {guild.description}
        </p>
      </CardContent>

      <div className="px-5 py-3 border-t border-[#1f2937]/60 flex items-center gap-2">
        <Button
          variant={isJoined ? "secondary" : "primary"}
          fullWidth
          size="sm"
          onClick={() => onToggleJoin(guild.id)}
        >
          {isJoined ? "Joined" : "Join Guild"}
        </Button>
        <button
          type="button"
          onClick={(e) => onCopyInviteLink(guild.id, e)}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer border border-slate-700/50 shrink-0"
          title={isCopied ? "Invite link copied!" : "Copy group invite link"}
        >
          {isCopied ? (
            <Check size={14} className="text-emerald-400" />
          ) : (
            <Share2 size={14} />
          )}
        </button>
        <Link href={`/groups/${guild.id}`}>
          <Button variant="ghost" size="sm">
            Visit
          </Button>
        </Link>
      </div>
    </Card>
  );
}
