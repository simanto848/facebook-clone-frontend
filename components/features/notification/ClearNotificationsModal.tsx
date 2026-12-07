"use client";

import React from "react";
import { Button, Dialog } from "@/components/ui";

export interface ClearNotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalCount: number;
  onConfirm: () => Promise<void> | void;
}

export function ClearNotificationsModal({
  isOpen,
  onClose,
  totalCount,
  onConfirm,
}: ClearNotificationsModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Clear All Notifications"
    >
      <div className="space-y-4 pt-2">
        <p className="text-xs text-slate-300 leading-relaxed">
          Are you sure you want to permanently clear all <strong>{totalCount}</strong> notifications from your inbox? This action cannot be reversed.
        </p>
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" size="sm" onClick={onConfirm}>
            Clear All Notifications
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
