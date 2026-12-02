import React, { useState, useEffect } from "react";
import { Dialog, Button } from "@/components/ui";

export interface CreateGroupPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupName?: string;
  onSubmit: (content: string) => void | Promise<void>;
  isPosting?: boolean;
  error?: string | null;
}

export default function CreateGroupPostModal({
  isOpen,
  onClose,
  groupName,
  onSubmit,
  isPosting = false,
  error = null,
}: CreateGroupPostModalProps) {
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setContent("");
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isPosting) return;
    await onSubmit(content);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={`Post to ${groupName || "Group"}`}
      description="Share an update or question with the members of this group."
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Your Message
          </label>
          <textarea
            rows={4}
            placeholder="What would you like to discuss with this group?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-[#1e293b] border border-[#334155] rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition resize-none"
            required
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={isPosting}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isPosting ? "Publishing..." : "Post to Group"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
