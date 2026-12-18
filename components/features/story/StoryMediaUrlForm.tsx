"use client";

import React from "react";
import { Input } from "@/components/ui";

const PRESET_IMAGES = [
  { label: "Night City", url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800" },
  { label: "Workspace", url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800" },
  { label: "Cyberpunk", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800" },
];

export interface StoryMediaUrlFormProps {
  storyType: "image" | "video";
  mediaUrl: string;
  onMediaUrlChange: (url: string) => void;
  caption: string;
  onCaptionChange: (caption: string) => void;
}

export function StoryMediaUrlForm({
  storyType,
  mediaUrl,
  onMediaUrlChange,
  caption,
  onCaptionChange,
}: StoryMediaUrlFormProps) {
  return (
    <div className="space-y-3">
      <Input
        label={storyType === "image" ? "Image URL *" : "Video URL *"}
        placeholder="https://images.unsplash.com/..."
        value={mediaUrl}
        onChange={(e) => onMediaUrlChange(e.target.value)}
        required
      />

      {/* Preset Image Suggestions */}
      {storyType === "image" && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-semibold text-slate-400 uppercase">
            Quick Presets:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_IMAGES.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onMediaUrlChange(preset.url)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] border border-slate-700 transition"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Media Thumbnail Preview */}
      {mediaUrl.trim() && (
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Media Preview
          </span>
          <div className="relative h-28 w-full rounded-xl overflow-hidden bg-black border border-slate-700">
            {storyType === "video" ? (
              <video src={mediaUrl} className="h-full w-full object-cover" />
            ) : (
              <img
                src={mediaUrl}
                alt="Preview"
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            )}
          </div>
        </div>
      )}

      <Input
        label="Caption (Optional)"
        placeholder="Add a short caption..."
        value={caption}
        onChange={(e) => onCaptionChange(e.target.value)}
      />
    </div>
  );
}
