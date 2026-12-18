"use client";

import React from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { MediaPreview } from "@/lib/mediaUpload";

export interface ModalMediaPreviewGridProps {
  previews: MediaPreview[];
  onRemove: (id: string) => void;
}

export function ModalMediaPreviewGrid({ previews, onRemove }: ModalMediaPreviewGridProps) {
  if (previews.length === 0) return null;

  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-semibold text-slate-400">
        Media Preview ({previews.length})
      </p>
      <div className="grid grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
        {previews.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-xl overflow-hidden border border-[#374151] bg-slate-900 aspect-square"
          >
            {item.type === "video" ? (
              <video src={item.previewUrl} className="h-full w-full object-cover" />
            ) : (
              <Image
                src={item.previewUrl}
                fill
                sizes="100px"
                className="object-cover"
                alt="Upload preview"
              />
            )}

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600 transition"
            >
              <X size={14} />
            </button>

            <div className="absolute bottom-1 left-1 bg-black/60 px-1.5 py-0.5 rounded text-[9px] text-slate-300 font-mono">
              {item.compressedFile ? `${(item.compressedFile.size / 1024).toFixed(0)}KB` : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
