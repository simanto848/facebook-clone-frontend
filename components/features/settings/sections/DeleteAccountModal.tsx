"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button, Dialog, Input } from "@/components/ui";

export interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  confirmationText: string;
  onConfirmationTextChange: (val: string) => void;
  errorMsg: string | null;
  deleting: boolean;
  onConfirm: () => void;
}

export function DeleteAccountModal({
  isOpen,
  onClose,
  confirmationText,
  onConfirmationTextChange,
  errorMsg,
  deleting,
  onConfirm,
}: DeleteAccountModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Account Permanently"
      description="This action cannot be undone. All your timeline posts, bookmarks, friendships, and messages will be permanently erased."
      size="md"
    >
      <div className="space-y-4 pt-2">
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2.5">
          <AlertTriangle size={18} className="shrink-0 text-rose-400 mt-0.5" />
          <p>
            Please be aware that your account will be immediately wiped from the database. Type{" "}
            <strong className="text-white">DELETE</strong> below to confirm.
          </p>
        </div>

        {errorMsg && (
          <div className="p-2.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Type DELETE to confirm</label>
          <Input
            value={confirmationText}
            onChange={(e) => onConfirmationTextChange(e.target.value)}
            placeholder="DELETE"
            className="bg-[#111827] border-[#1f2937]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1f2937]">
          <Button
            variant="secondary"
            type="button"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            type="button"
            loading={deleting}
            disabled={confirmationText.trim() !== "DELETE"}
            onClick={onConfirm}
          >
            Confirm Permanent Deletion
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
