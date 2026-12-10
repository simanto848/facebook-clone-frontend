"use client";

import React from "react";
import Link from "next/link";
import { Flame, Hash } from "lucide-react";

export interface TrendingTopicsBarProps {
  currentTag: string;
  topics: any[];
}

export function TrendingTopicsBar({ currentTag, topics }: TrendingTopicsBarProps) {
  if (topics.length === 0) return null;

  return (
    <div className="space-y-2 p-3.5 rounded-2xl border border-[#1f2937] bg-[#111827]/50 backdrop-blur-sm">
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
        <Flame size={14} className="text-amber-400" />
        <span>Trending Topics</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic: any) => {
          const topicName = (topic.name || topic.tag || topic).replace(/^#/, "");
          const isCurrent = topicName.toLowerCase() === currentTag.toLowerCase();
          return (
            <Link
              key={topicName}
              href={`/hashtag/${encodeURIComponent(topicName)}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                isCurrent
                  ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/20"
                  : "bg-[#0f172a] border-[#1f2937] text-slate-300 hover:border-slate-600 hover:text-white"
              }`}
            >
              <Hash size={12} className={isCurrent ? "text-white" : "text-blue-400"} />
              <span>{topicName}</span>
              {topic.count && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isCurrent ? "bg-white/20 text-white" : "bg-[#1f2937] text-slate-400"
                  }`}
                >
                  {topic.count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
