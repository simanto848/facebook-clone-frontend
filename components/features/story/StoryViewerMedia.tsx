"use client";

import React from "react";
import Image from "next/image";

interface StoryViewerMediaProps {
  type: "text" | "image" | "video";
  content: string;
  isMuted: boolean;
  fitMode: "cover" | "contain";
}

export function StoryViewerMedia({
  type,
  content,
  isMuted,
  fitMode,
}: StoryViewerMediaProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {type === "text" ? (
        <div className="h-full w-full bg-linear-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center p-8 text-center">
          <p className="text-xl font-bold text-white drop-shadow-md leading-relaxed">
            {content}
          </p>
        </div>
      ) : type === "video" ? (
        <video
          src={content}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          className={`h-full w-full ${fitMode === "contain" ? "object-contain" : "object-cover"}`}
        />
      ) : (
        <Image
          src={content}
          alt="Story"
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className={fitMode === "contain" ? "object-contain" : "object-cover"}
        />
      )}
    </div>
  );
}
