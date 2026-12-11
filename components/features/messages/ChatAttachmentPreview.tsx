"use client";

import React from "react";
import { Paperclip, X } from "lucide-react";

export interface ChatAttachmentPreviewProps {
  attachment: {
    url: string;
    type: "image" | "video" | "file";
  };
  onRemove: () => void;
}

export function ChatAttachmentPreview({ attachment, onRemove }: ChatAttachmentPreviewProps) {
  return (
    <div className="mb-3 flex items-center justify-between p-2 rounded-xl bg-[#1f2937] border border-blue-500/30">
      <div className="flex items-center gap-3 min-w-0">
        {attachment.type === "image" ? (
          <img src={attachment.url} className="h-10 w-10 object-cover rounded-lg" alt="" />
        ) : attachment.type === "video" ? (
          <video src={attachment.url} className="h-10 w-10 object-cover rounded-lg bg-black" />
        ) : (
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
            <Paperclip size={18} />
          </div>
        )}
        <span className="text-xs text-slate-300 font-medium truncate">
          Ready to send attachment
        </span>
      </div>
      <button
        onClick={onRemove}
        className="p-1 rounded-full text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
      >
        <X size={16} />
      </button>
    </div>
  );
}
