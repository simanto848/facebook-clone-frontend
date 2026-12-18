"use client";

import React from "react";
import { Loader2, UploadCloud } from "lucide-react";

export interface ModalMediaDropzoneProps {
  getRootProps: () => any;
  getInputProps: () => any;
  isDragActive: boolean;
  compressing: boolean;
}

export function ModalMediaDropzone({
  getRootProps,
  getInputProps,
  isDragActive,
  compressing,
}: ModalMediaDropzoneProps) {
  return (
    <>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition ${
          isDragActive
            ? "border-blue-500 bg-blue-500/10 text-blue-400"
            : "border-[#374151] bg-[#0f172a]/50 text-slate-400 hover:border-slate-500 hover:bg-[#0f172a]"
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud size={32} className="mx-auto text-blue-400 mb-2" />
        <p className="text-xs font-semibold text-white">
          {isDragActive ? "Drop images or videos here..." : "Drag & drop photos or videos, or click to browse"}
        </p>
        <p className="text-[10px] text-slate-500 mt-1">
          Supports PNG, JPG, WebP, MP4 (Max 50MB per file)
        </p>
      </div>

      {compressing && (
        <div className="flex items-center gap-2 text-xs text-blue-400 bg-blue-500/10 p-3 rounded-xl border border-blue-500/20">
          <Loader2 size={16} className="animate-spin" />
          <span>Compressing and optimizing images...</span>
        </div>
      )}
    </>
  );
}
