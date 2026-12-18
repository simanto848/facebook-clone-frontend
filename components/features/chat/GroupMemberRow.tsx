"use client";

import React from "react";
import { Loader2, Shield, UserMinus } from "lucide-react";
import { Avatar, Badge } from "@/components/ui";

export interface GroupMemberItem {
  id: string;
  name: string;
  avatar: string;
  role: "ADMIN" | "MEMBER";
}

export interface GroupMemberRowProps {
  member: GroupMemberItem;
  isSelf: boolean;
  isCurrentUserAdmin: boolean;
  isUpdatingRole: boolean;
  onToggleRole: (memberId: string, currentRole: "ADMIN" | "MEMBER") => void;
  onRemove: (memberId: string) => void;
}

export function GroupMemberRow({
  member,
  isSelf,
  isCurrentUserAdmin,
  isUpdatingRole,
  onToggleRole,
  onRemove,
}: GroupMemberRowProps) {
  return (
    <div className="flex items-center justify-between p-3 rounded-2xl bg-[#1f2937]/50 border border-[#1f2937] hover:border-slate-700 transition">
      <div className="flex items-center gap-3">
        <Avatar src={member.avatar} name={member.name} size="sm" />
        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold text-white">{member.name}</p>
            {isSelf && <span className="text-[10px] text-blue-400 font-semibold">(You)</span>}
          </div>
          <span className="text-[10px] text-slate-400">Joined Group</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isCurrentUserAdmin && !isSelf ? (
          <button
            type="button"
            disabled={isUpdatingRole}
            onClick={() => onToggleRole(member.id, member.role)}
            className="cursor-pointer transition hover:opacity-80 disabled:opacity-50"
            title={`Click to ${member.role === "ADMIN" ? "demote to Member" : "promote to Admin"}`}
          >
            {member.role === "ADMIN" ? (
              <Badge
                variant="primary"
                className="flex items-center gap-1 bg-blue-600/20 text-blue-400 border border-blue-500/30"
              >
                {isUpdatingRole ? <Loader2 size={10} className="animate-spin" /> : <Shield size={10} />}
                <span>Admin</span>
              </Badge>
            ) : (
              <Badge variant="secondary" className="flex items-center gap-1 hover:bg-slate-700">
                {isUpdatingRole && <Loader2 size={10} className="animate-spin" />}
                <span>Member</span>
              </Badge>
            )}
          </button>
        ) : member.role === "ADMIN" ? (
          <Badge
            variant="primary"
            className="flex items-center gap-1 bg-blue-600/20 text-blue-400 border border-blue-500/30"
          >
            <Shield size={10} />
            <span>Admin</span>
          </Badge>
        ) : (
          <Badge variant="secondary">Member</Badge>
        )}
        {isCurrentUserAdmin && !isSelf && (
          <button
            type="button"
            onClick={() => onRemove(member.id)}
            className="p-1 text-slate-400 hover:text-rose-400 hover:bg-white/5 rounded-lg transition"
            title="Remove member"
          >
            <UserMinus size={13} />
          </button>
        )}
      </div>
    </div>
  );
}
