import React, { useState, useEffect } from "react";
import { UserPlus, Link as LinkIcon, Check, Copy, Search, X, Plus } from "lucide-react";
import { Dialog, Avatar, Button, Loader } from "@/components/ui";

export interface InviteFriendItem {
  id: string;
  name: string;
  username?: string;
  avatar?: string;
}

export interface InviteFriendsModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupId: string;
  groupName?: string;
  friends: InviteFriendItem[];
  invitedIds: string[];
  loadingFriends?: boolean;
  onToggleInvite: (friendId: string) => void;
}

export default function InviteFriendsModal({
  isOpen,
  onClose,
  groupId,
  groupName,
  friends,
  invitedIds,
  loadingFriends = false,
  onToggleInvite,
}: InviteFriendsModalProps) {
  const [inviteSearch, setInviteSearch] = useState("");
  const [copiedInviteLink, setCopiedInviteLink] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setInviteSearch("");
      setCopiedInviteLink(false);
    }
  }, [isOpen]);

  const inviteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/groups/${groupId}`
      : `/groups/${groupId}`;

  const filteredFriends = friends.filter(
    (f) =>
      !inviteSearch.trim() ||
      f.name.toLowerCase().includes(inviteSearch.toLowerCase()) ||
      f.username?.toLowerCase().includes(inviteSearch.toLowerCase())
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-white font-bold">
          <UserPlus className="text-emerald-400" size={18} />
          <span>Invite Friends to {groupName || "Group"}</span>
        </div>
      }
      description="Select connections from your network to invite them to this community."
      size="md"
    >
      <div className="space-y-3 pt-2 text-xs">
        {/* Shareable Invite Link Bar */}
        <div className="p-3 rounded-xl bg-[#0f172a] border border-[#1f2937] space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <LinkIcon size={12} className="text-blue-400" /> Shareable Invite Link
            </span>
            {copiedInviteLink && (
              <span className="text-[10px] text-emerald-400 font-medium">
                Copied to clipboard!
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={inviteUrl}
              className="flex-1 bg-[#111827] border border-[#374151]/60 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono select-all outline-none"
            />
            <Button
              variant={copiedInviteLink ? "success" : "secondary"}
              size="sm"
              leftIcon={copiedInviteLink ? <Check size={13} /> : <Copy size={13} />}
              onClick={() => {
                if (typeof window !== "undefined") {
                  navigator.clipboard.writeText(inviteUrl);
                  setCopiedInviteLink(true);
                  setTimeout(() => setCopiedInviteLink(false), 2500);
                }
              }}
              className="shrink-0"
            >
              {copiedInviteLink ? "Copied" : "Copy Link"}
            </Button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search friends by name..."
            value={inviteSearch}
            onChange={(e) => setInviteSearch(e.target.value)}
            className="w-full pl-9 pr-7 py-2 rounded-xl bg-[#0f172a] border border-[#1f2937] text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition"
          />
          {inviteSearch && (
            <button
              type="button"
              onClick={() => setInviteSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X size={12} />
            </button>
          )}
        </div>

        {loadingFriends ? (
          <div className="py-8 text-center">
            <Loader label="Loading your connections..." />
          </div>
        ) : (
          <div className="max-h-60 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filteredFriends.map((friend) => {
              const isInvited = invitedIds.includes(friend.id);
              return (
                <div
                  key={friend.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#0f172a] border border-[#1f2937]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar src={friend.avatar} name={friend.name} size="sm" />
                    <div className="min-w-0">
                      <h4 className="font-bold text-white text-xs truncate">{friend.name}</h4>
                      <p className="text-[10px] text-slate-400 truncate">
                        @{friend.username || "user"}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant={isInvited ? "secondary" : "primary"}
                    size="sm"
                    onClick={() => onToggleInvite(friend.id)}
                    leftIcon={
                      isInvited ? (
                        <Check size={12} className="text-emerald-400" />
                      ) : (
                        <Plus size={12} />
                      )
                    }
                    className={
                      isInvited
                        ? "border border-[#1f2937] text-emerald-400"
                        : "bg-emerald-600 hover:bg-emerald-500"
                    }
                  >
                    {isInvited ? "Invited" : "Invite"}
                  </Button>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-[#1f2937]">
          <span className="text-[11px] text-slate-400">
            {invitedIds.length} friend{invitedIds.length !== 1 ? "s" : ""} invited
          </span>
          <Button variant="primary" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
