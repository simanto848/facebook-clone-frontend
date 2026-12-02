import React from "react";
import { Dialog, Button } from "@/components/ui";

export interface DeleteGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupName?: string;
  onConfirm: () => void | Promise<void>;
  isDeleting?: boolean;
}

export default function DeleteGroupModal({
  isOpen,
  onClose,
  groupName,
  onConfirm,
  isDeleting = false,
}: DeleteGroupModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Group"
      description="Are you sure you want to permanently delete this group? All members and posts will be removed."
    >
      <div className="pt-2">
        <p className="text-xs text-slate-400">
          Deleting <strong className="text-white">{groupName}</strong> is irreversible and will remove all discussions, media, and member connections.
        </p>
        <div className="flex justify-end gap-2 mt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            loading={isDeleting}
            onClick={onConfirm}
          >
            Delete Group
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
