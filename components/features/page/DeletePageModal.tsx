import React from "react";
import { Dialog, Button } from "@/components/ui";

export interface DeletePageModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageName?: string;
  onConfirm: () => void | Promise<void>;
  isDeleting?: boolean;
}

export default function DeletePageModal({
  isOpen,
  onClose,
  pageName,
  onConfirm,
  isDeleting = false,
}: DeletePageModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Page"
      description="Are you sure you want to permanently delete this page? This action cannot be undone."
    >
      <div className="pt-2">
        <p className="text-xs text-slate-400">
          Deleting <strong className="text-white">{pageName}</strong> will remove all published page posts, follower connections, and analytics.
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
            Delete Page
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
