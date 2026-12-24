"use client";

import React from "react";
import { Reply, Pencil, Trash2 } from "lucide-react";

interface ChatMessageActionsProps {
  isHovered: boolean;
  isMe: boolean;
  isDeleted?: boolean;
  onReply: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ChatMessageActions({
  isHovered,
  isMe,
  isDeleted,
  onReply,
  onEdit,
  onDelete,
}: ChatMessageActionsProps) {
  if (!isHovered || isDeleted) return null;

  return (
    <>
      <button
        type="button"
        onClick={onReply}
        className="p-0.5 text-slate-400 hover:text-blue-400 transition cursor-pointer"
        title="Reply to message"
      >
        <Reply size={12} />
      </button>

      {isMe && (
        <div className="flex items-center gap-1 ml-1">
          <button
            onClick={onEdit}
            className="p-0.5 text-slate-400 hover:text-blue-400 transition cursor-pointer"
            title="Edit message"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={onDelete}
            className="p-0.5 text-slate-400 hover:text-red-400 transition cursor-pointer"
            title="Delete message"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </>
  );
}
