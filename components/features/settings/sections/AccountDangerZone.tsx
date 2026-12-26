"use client";

import React from "react";
import { Trash2, PauseCircle } from "lucide-react";
import { Button } from "@/components/ui";

interface AccountDangerZoneProps {
  onDeactivateClick: () => void;
  onDeleteClick: () => void;
}

export function AccountDangerZone({
  onDeactivateClick,
  onDeleteClick,
}: AccountDangerZoneProps) {
  return (
    <div className="mt-8 pt-6 border-t border-[#1f2937] space-y-3">
      <h4 className="text-sm font-bold text-white flex items-center gap-2">
        <Trash2 size={16} className="text-rose-400" />
        Account Ownership & Control
      </h4>

      {/* Deactivation Option */}
      <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400">
            <PauseCircle size={15} />
            <span className="text-xs font-bold text-white">Deactivate Account (Temporary)</span>
          </div>
          <p className="text-xs text-slate-400">
            Hide your profile and timeline temporarily. You can reactivate and restore your account anytime by signing back in.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          type="button"
          onClick={onDeactivateClick}
          className="shrink-0 border-amber-500/30 text-amber-300 hover:bg-amber-500/10"
        >
          Deactivate
        </Button>
      </div>

      {/* Deletion Option */}
      <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-400">
            <Trash2 size={15} />
            <span className="text-xs font-bold text-white">Delete Account (Permanent)</span>
          </div>
          <p className="text-xs text-slate-400">
            Permanently erase your account, posts, friendships, media, and all profile data.
          </p>
        </div>

        <Button
          variant="danger"
          size="sm"
          type="button"
          onClick={onDeleteClick}
          className="shrink-0"
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
}
