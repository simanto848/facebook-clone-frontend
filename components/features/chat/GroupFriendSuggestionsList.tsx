"use client";

import React from "react";
import { Avatar, Button } from "@/components/ui";
import type { FriendUser } from "@/services/friendshipService";

export interface GroupFriendSuggestionsListProps {
  loading: boolean;
  availableFriends: FriendUser[];
  addingId: string | null;
  onAdd: (friend: { id: string; name: string; avatar: string }) => void;
}

export function GroupFriendSuggestionsList({
  loading,
  availableFriends,
  addingId,
  onAdd,
}: GroupFriendSuggestionsListProps) {
  if (loading) {
    return <div className="text-center py-2 text-xs text-slate-400">Loading friends...</div>;
  }

  if (availableFriends.length === 0) return null;

  return (
    <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
      <span className="text-[10px] text-slate-400 font-semibold uppercase">From Friends</span>
      {availableFriends.map((friend) => (
        <div
          key={friend.id}
          className="flex items-center justify-between p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition"
        >
          <div className="flex items-center gap-2">
            <Avatar
              src={friend.avatar || friend.profilePicture || friend.avatarUrl}
              name={friend.name || friend.username || "Friend"}
              size="xs"
            />
            <span className="text-xs text-white">{friend.name || friend.username}</span>
          </div>
          <Button
            size="sm"
            loading={addingId === friend.id}
            onClick={() =>
              onAdd({
                id: friend.id,
                name: friend.name || friend.username || "Friend",
                avatar: friend.avatar || friend.profilePicture || friend.avatarUrl || "",
              })
            }
            className="h-6 px-2 text-[11px] bg-blue-600 hover:bg-blue-500"
          >
            Add
          </Button>
        </div>
      ))}
    </div>
  );
}
