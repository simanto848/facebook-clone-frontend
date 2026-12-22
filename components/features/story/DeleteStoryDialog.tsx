"use client";

import React from "react";
import { Dialog, Button } from "@/components/ui";

interface DeleteStoryDialogProps {
  isOpen: boolean;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteStoryDialog({
  isOpen,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteStoryDialogProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Delete Story?">
      <div className="space-y-4">
        <p className="text-sm text-slate-300">
          Are you sure you want to delete this story? It will disappear immediately from your friends&apos; story feeds.
        </p>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            loading={isDeleting}
            onClick={onConfirm}
          >
            Delete
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
