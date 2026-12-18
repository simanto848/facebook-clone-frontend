"use client";

import React from "react";

export function StoryUploadProgress() {
  return (
    <div className="space-y-1.5 p-3 rounded-xl bg-blue-600/10 border border-blue-500/20">
      <div className="flex justify-between text-xs font-semibold text-blue-400">
        <span>Publishing story to friends...</span>
        <span>Uploading...</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full bg-blue-500 animate-pulse rounded-full w-4/5 transition-all duration-500" />
      </div>
    </div>
  );
}
