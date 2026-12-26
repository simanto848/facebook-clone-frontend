"use client";

import React from "react";
import { Dialog, Input, Button } from "@/components/ui";

const DEACTIVATE_REASONS = [
  "This is temporary. I'll be back.",
  "I spend too much time using the app.",
  "I have privacy or distraction concerns.",
  "Other reason",
];

interface DeactivateAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  username?: string;
  reason: string;
  onReasonChange: (reason: string) => void;
  challengeText: string;
  onChallengeTextChange: (value: string) => void;
  error: string | null;
  deactivating: boolean;
  onConfirm: () => void;
}

export function DeactivateAccountModal({
  isOpen,
  onClose,
  username,
  reason,
  onReasonChange,
  challengeText,
  onChallengeTextChange,
  error,
  deactivating,
  onConfirm,
}: DeactivateAccountModalProps) {
  const isChallengeMatched =
    challengeText.trim().toLowerCase() === (username || "").toLowerCase();

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Deactivate Account"
      description="Your profile will be hidden and your posts will be archived until you log back in."
      size="md"
    >
      <div className="space-y-4 pt-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Why are you taking a break?</label>
          <div className="space-y-1.5">
            {DEACTIVATE_REASONS.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-[#0f172a] border border-[#1f2937] text-xs text-slate-300 cursor-pointer hover:border-slate-600 transition"
              >
                <input
                  type="radio"
                  name="deactivate_reason"
                  checked={reason === item}
                  onChange={() => onReasonChange(item)}
                  className="accent-amber-500"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-2.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Type your username{" "}
            <span className="text-white font-mono font-bold">{username || "your username"}</span>{" "}
            to confirm
          </label>
          <Input
            value={challengeText}
            onChange={(e) => onChallengeTextChange(e.target.value)}
            placeholder={username || "username"}
            className="bg-[#111827] border-[#1f2937]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1f2937]">
          <Button
            variant="secondary"
            type="button"
            onClick={onClose}
            disabled={deactivating}
          >
            Cancel
          </Button>
          <Button
            variant="secondary"
            type="button"
            loading={deactivating}
            disabled={!isChallengeMatched}
            onClick={onConfirm}
            className="bg-amber-600 hover:bg-amber-500 text-white border-none"
          >
            Deactivate Account
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
