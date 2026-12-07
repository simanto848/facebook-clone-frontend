"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, MessageSquare, Search, Users, X } from "lucide-react";
import { Avatar, Badge, Button, EmptyState, Loader } from "@/components/ui";

export interface GroupMembersTabProps {
  groupName: string;
  memberCount: number;
  members: any[];
  isLoading: boolean;
  authUser?: {
    avatar?: string;
    displayName?: string;
    username?: string;
  } | null;
  onOpenChat: (target: { id: string; name: string; avatar: string }) => void;
}

export function GroupMembersTab({
  groupName,
  memberCount,
  members,
  isLoading,
  authUser,
  onOpenChat,
}: GroupMembersTabProps) {
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [memberRoleFilter, setMemberRoleFilter] = useState<"all" | "admins" | "members">("all");

  const filteredMembers = members.filter((m: any, idx: number) => {
    const isAdmin = m.role === "ADMIN" || m.role === "OWNER" || idx === 0;
    const isMod = m.role === "MODERATOR";
    if (memberRoleFilter === "admins" && !isAdmin && !isMod) return false;
    if (memberRoleFilter === "members" && (isAdmin || isMod)) return false;

    if (!memberSearchQuery.trim()) return true;
    const q = memberSearchQuery.toLowerCase();
    const u = m.user || m;
    const name = `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.name || u.displayName || u.username || "";
    const username = u.username || "";
    const role = (m.role || (idx === 0 ? "admin" : "member")).toLowerCase();
    return name.toLowerCase().includes(q) || username.toLowerCase().includes(q) || role.includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm text-white">Community Members</h3>
          <p className="text-xs text-slate-400">People who joined {groupName}</p>
        </div>
        <Badge variant="primary" size="sm">{memberCount} Total</Badge>
      </div>

      {/* Member Search Bar */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search members by name, username, or role..."
          value={memberSearchQuery}
          onChange={(e) => setMemberSearchQuery(e.target.value)}
          className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#111827] border border-[#1f2937] text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition shadow-inner"
        />
        {memberSearchQuery && (
          <button
            type="button"
            onClick={() => setMemberSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Role Filter Chips */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMemberRoleFilter("all")}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
            memberRoleFilter === "all"
              ? "bg-blue-600 text-white"
              : "bg-[#111827] text-slate-300 border border-[#1f2937] hover:text-white"
          }`}
        >
          All Members
        </button>
        <button
          type="button"
          onClick={() => setMemberRoleFilter("admins")}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1 ${
            memberRoleFilter === "admins"
              ? "bg-amber-600 text-white"
              : "bg-[#111827] text-slate-300 border border-[#1f2937] hover:text-white"
          }`}
        >
          <Crown size={12} />
          Admins & Mods
        </button>
        <button
          type="button"
          onClick={() => setMemberRoleFilter("members")}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
            memberRoleFilter === "members"
              ? "bg-blue-600 text-white"
              : "bg-[#111827] text-slate-300 border border-[#1f2937] hover:text-white"
          }`}
        >
          Members Only
        </button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center">
          <Loader label="Loading members..." />
        </div>
      ) : members.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src={authUser?.avatar} name={authUser?.displayName || "Admin"} size="md" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">{authUser?.displayName || "Group Admin"}</span>
                  <Badge variant="warning" size="sm" className="text-[10px] px-1.5 py-0 flex items-center gap-1">
                    <Crown size={10} /> Admin
                  </Badge>
                </div>
                <span className="text-[11px] text-slate-400">@{authUser?.username || "creator"}</span>
              </div>
            </div>
          </div>
        </div>
      ) : filteredMembers.length === 0 ? (
        <EmptyState
          icon={<Users size={32} className="text-slate-500" />}
          title="No matching members"
          description={`No group members match "${memberSearchQuery}". Try a different name.`}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredMembers.map((m: any, idx: number) => {
            const u = m.user || m;
            const name = `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.name || u.username || "Member";
            const isAdmin = m.role === "ADMIN" || m.role === "OWNER" || idx === 0;
            const isMod = m.role === "MODERATOR";

            return (
              <div key={m.id || idx} className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] flex items-center justify-between transition-all hover:border-slate-700">
                <Link href={`/profile/${u.id || ""}`} className="flex items-center gap-3 flex-1 min-w-0">
                  <Avatar src={u.avatar || u.profilePicture} name={name} size="md" />
                  <div className="truncate">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white hover:text-blue-400 truncate transition-colors">
                        {name}
                      </span>
                      {isAdmin && (
                        <Badge variant="warning" size="sm" className="text-[9px] px-1.5 py-0 shrink-0 flex items-center gap-1">
                          <Crown size={9} /> Admin
                        </Badge>
                      )}
                      {isMod && (
                        <Badge variant="secondary" size="sm" className="text-[9px] px-1.5 py-0 shrink-0">
                          Mod
                        </Badge>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 block truncate">@{u.username || "member"}</span>
                  </div>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onOpenChat({ id: u.id || `user-${idx}`, name, avatar: u.avatar || "" })}
                  className="text-blue-400 hover:bg-blue-600/10 text-xs shrink-0 ml-2"
                >
                  <MessageSquare size={13} />
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
