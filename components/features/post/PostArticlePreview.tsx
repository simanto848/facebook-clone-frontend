"use client";

import React from "react";
import Image from "next/image";

export interface PostArticlePreviewProps {
  article: {
    title: string;
    summary: string;
    url: string;
    thumbnail?: string;
  };
}

export function PostArticlePreview({ article }: PostArticlePreviewProps) {
  return (
    <div className="border border-[#1f2937] rounded-2xl overflow-hidden bg-[#0f172a]/30 mt-3 group/article">
      {article.thumbnail && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-300 group-hover/article:scale-105"
          />
        </div>
      )}
      <div className="p-4 space-y-2">
        <h4 className="font-bold text-white text-sm hover:underline hover:cursor-pointer">
          {article.title}
        </h4>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {article.summary}
        </p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-blue-400 hover:underline inline-block mt-2"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
