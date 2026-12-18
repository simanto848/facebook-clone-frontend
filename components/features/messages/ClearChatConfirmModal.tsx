"use client";

import React from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Button, Dialog } from "@/components/ui";

export interface ClearChatConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationName: string;
  onConfirm: () => void;
}

export function ClearChatConfirmModal({
  isOpen,
  onClose,
  conversationName,
  onConfirm,
}: ClearChatConfirmModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Clear Conversation History"
      description={`Are you sure you want to permanently clear all messages with ${conversationName}?`}
    >
      <div className="space-y-4 pt-2">
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
          <AlertTriangle size={18} className="text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-rose-200">Irreversible Action</p>
            <p className="mt-1 text-slate-300 leading-relaxed">
              All sent and received text, voice notes, attachments, and reactions in this conversation thread will be permanently erased.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#1f2937]">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<Trash2 size={14} />}
            onClick={onConfirm}
          >
            Confirm & Clear Messages
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
