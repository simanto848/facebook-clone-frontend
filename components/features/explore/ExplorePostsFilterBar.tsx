import React from "react";
import { Clock, Flame, ArrowUpDown, List, LayoutGrid } from "lucide-react";

export type ExploreFormatFilter = "all" | "media" | "text";
export type ExploreTimeframeFilter = "all" | "today" | "week" | "month";
export type ExplorePostSort = "newest" | "popular";
export type ExplorePostLayout = "list" | "grid";

export interface ExplorePostsFilterBarProps {
  formatFilter: ExploreFormatFilter;
  onFormatChange: (fmt: ExploreFormatFilter) => void;
  timeframeFilter: ExploreTimeframeFilter;
  onTimeframeChange: (tf: ExploreTimeframeFilter) => void;
  minEngagement: number;
  onMinEngagementChange: (min: number) => void;
  postSort: ExplorePostSort;
  onSortChange: (sort: ExplorePostSort) => void;
  postLayout: ExplorePostLayout;
  onLayoutChange: (layout: ExplorePostLayout) => void;
}

export default function ExplorePostsFilterBar({
  formatFilter,
  onFormatChange,
  timeframeFilter,
  onTimeframeChange,
  minEngagement,
  onMinEngagementChange,
  postSort,
  onSortChange,
  postLayout,
  onLayoutChange,
}: ExplorePostsFilterBarProps) {
  return (
    <div className="flex flex-col gap-2 p-2.5 rounded-xl bg-[#111827] border border-[#1f2937] text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-slate-500 font-medium">Type:</span>
          {(["all", "media", "text"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => onFormatChange(fmt)}
              className={`px-2.5 py-1 rounded-lg capitalize font-medium transition cursor-pointer ${
                formatFilter === fmt
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {fmt === "all"
                ? "All Posts"
                : fmt === "media"
                ? "Photos & Videos"
                : "Text Only"}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Timeframe */}
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-slate-400" />
            <span className="text-[11px] text-slate-500 font-medium">Time:</span>
            <select
              value={timeframeFilter}
              onChange={(e) => onTimeframeChange(e.target.value as ExploreTimeframeFilter)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 outline-none cursor-pointer"
            >
              <option value="all">Anytime</option>
              <option value="today">Past 24 Hours</option>
              <option value="week">Past Week</option>
              <option value="month">Past Month</option>
            </select>
          </div>

          {/* Min Likes / Engagement */}
          <div className="flex items-center gap-1">
            <Flame
              size={12}
              className={minEngagement > 0 ? "text-amber-400" : "text-slate-400"}
            />
            <span className="text-[11px] text-slate-500 font-medium">Min Likes:</span>
            <select
              value={minEngagement}
              onChange={(e) => onMinEngagementChange(Number(e.target.value))}
              className={`border text-xs rounded-lg px-2 py-1 outline-none cursor-pointer transition ${
                minEngagement > 0
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300 font-medium"
                  : "bg-slate-800 border-slate-700 text-slate-200"
              }`}
            >
              <option value={0}>Any</option>
              <option value={5}>5+ Likes</option>
              <option value={10}>10+ Likes</option>
              <option value={25}>25+ Likes</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1">
            <ArrowUpDown size={12} className="text-slate-400" />
            <span className="text-[11px] text-slate-500 font-medium">Sort:</span>
            <select
              value={postSort}
              onChange={(e) => onSortChange(e.target.value as ExplorePostSort)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 outline-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          {/* Layout Toggle */}
          <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60">
            <button
              type="button"
              onClick={() => onLayoutChange("list")}
              className={`p-1 rounded-md transition cursor-pointer ${
                postLayout === "list"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="List View"
            >
              <List size={13} />
            </button>
            <button
              type="button"
              onClick={() => onLayoutChange("grid")}
              className={`p-1 rounded-md transition cursor-pointer ${
                postLayout === "grid"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="Grid View"
            >
              <LayoutGrid size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
