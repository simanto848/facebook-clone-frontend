import React from "react";
import { Dialog, Button } from "@/components/ui";

export interface EventDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  deleting?: boolean;
}

export default function EventDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  deleting = false,
}: EventDeleteModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Event"
    >
      <div className="space-y-4 pt-2">
        <p className="text-xs text-slate-300 leading-relaxed">
          Are you sure you want to delete this event? This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete Event"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
