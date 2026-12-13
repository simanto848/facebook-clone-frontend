"use client";

import React from "react";
import { Plus, X } from "lucide-react";

const FILTER_PRESETS = [
  { id: "normal", label: "Normal" },
  { id: "noir", label: "Noir" },
  { id: "vintage", label: "Vintage" },
  { id: "vivid", label: "Vivid" },
  { id: "warm", label: "Warm" },
  { id: "cool", label: "Cool" },
];

const FILTER_CSS: Record<string, string> = {
  normal: "none",
  noir: "grayscale(100%) contrast(120%)",
  vintage: "sepia(70%) contrast(90%) brightness(95%)",
  vivid: "saturate(160%) contrast(115%)",
  warm: "sepia(35%) saturate(135%) brightness(105%)",
  cool: "hue-rotate(180deg) saturate(120%)",
};

export interface CreatePostImageGalleryProps {
  images: string[];
  imageUrlInput: string;
  onImageUrlInputChange: (val: string) => void;
  imageError: string | null;
  imageFilter: string;
  onImageFilterChange: (filter: string) => void;
  onAddImage: () => void;
  onRemoveImage: (index: number) => void;
  onOpenUploadModal: () => void;
}

export function CreatePostImageGallery({
  images,
  imageUrlInput,
  onImageUrlInputChange,
  imageError,
  imageFilter,
  onImageFilterChange,
  onAddImage,
  onRemoveImage,
  onOpenUploadModal,
}: CreatePostImageGalleryProps) {
  return (
    <div className="rounded-xl border border-[#1f2937] bg-[#0f172a]/50 p-4 space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-slate-300">
          Images Gallery ({images.length}/10)
        </span>
        <button
          type="button"
          onClick={onOpenUploadModal}
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 cursor-pointer"
        >
          <Plus size={12} /> Upload Media
        </button>
      </div>

      {/* Paste Image URL field */}
      <div className="flex gap-2">
        <input
          type="url"
          placeholder="Paste image link (https://...)"
          value={imageUrlInput}
          onChange={(e) => onImageUrlInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAddImage();
            }
          }}
          className="flex-1 rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
        />
        <button
          type="button"
          onClick={onAddImage}
          disabled={!imageUrlInput.trim()}
          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-semibold text-white transition cursor-pointer"
        >
          Add
        </button>
      </div>

      {imageError && (
        <p className="text-[11px] text-rose-400 font-medium">{imageError}</p>
      )}

      {/* Attached Images Grid */}
      {images.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mr-1">
              Filter:
            </span>
            {FILTER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onImageFilterChange(preset.id)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  imageFilter === preset.id
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-[#111827] text-slate-400 border border-[#1f2937] hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-lg overflow-hidden border border-slate-700 group bg-slate-900"
              >
                <img
                  src={img}
                  alt=""
                  style={{ filter: FILTER_CSS[imageFilter] || "none" }}
                  className="h-full w-full object-cover transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => onRemoveImage(idx)}
                  className="absolute top-1 right-1 p-1 rounded-full bg-black/75 hover:bg-rose-600 text-white transition cursor-pointer shadow-md"
                  title="Remove image"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
