"use client";

import React from "react";
import { Button, Dialog } from "@/components/ui";

export interface LeaveGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  isLeaving: boolean;
  onConfirm: () => void;
}

export function LeaveGroupModal({
  isOpen,
  onClose,
  groupName,
  isLeaving,
  onConfirm,
}: LeaveGroupModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Leave Group"
      description={`Are you sure you want to leave ${groupName}? You will lose access to member updates and community posts.`}
    >
      <div className="flex justify-end gap-3 pt-4">
        <Button variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          size="sm"
          disabled={isLeaving}
          onClick={onConfirm}
        >
          {isLeaving ? "Leaving..." : "Leave Group"}
        </Button>
      </div>
    </Dialog>
  );
}
