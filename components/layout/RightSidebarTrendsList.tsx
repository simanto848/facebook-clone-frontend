"use client";

import React from "react";
import Link from "next/link";

export interface TrendItem {
  category: string;
  title: string;
  posts: string;
}

interface RightSidebarTrendsListProps {
  trends: TrendItem[];
}

export function RightSidebarTrendsList({ trends }: RightSidebarTrendsListProps) {
  return (
    <div className="space-y-4">
      {trends.map((trend) => {
        const cleanTag = trend.title.replace(/^#/, "");
        return (
          <Link
            key={trend.title}
            href={`/hashtag/${encodeURIComponent(cleanTag)}`}
            className="block group cursor-pointer transition hover:translate-x-0.5"
          >
            <p className="text-xs font-semibold text-slate-500 group-hover:text-blue-400 transition">
              {trend.category}
            </p>

            <h3 className="mt-0.5 text-sm font-bold text-slate-200 group-hover:text-white transition">
              {trend.title}
            </h3>

            <span className="text-xs text-slate-500">{trend.posts}</span>
          </Link>
        );
      })}
    </div>
  );
}
