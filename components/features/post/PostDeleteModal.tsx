"use client";

import React from "react";
import { Button, Dialog } from "@/components/ui";

export interface PostDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
}

export function PostDeleteModal({ isOpen, onClose, onConfirm }: PostDeleteModalProps) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Delete Post?">
      <div className="space-y-4">
        <p className="text-sm text-slate-300">
          Are you sure you want to delete this post? This action cannot be undone and will permanently remove it from your timeline.
        </p>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" size="sm" onClick={onConfirm}>
            Delete
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
