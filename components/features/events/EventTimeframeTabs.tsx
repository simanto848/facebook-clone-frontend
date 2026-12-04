import React from "react";
import { Calendar, Sparkles, History } from "lucide-react";

export type EventTimeframe = "all" | "upcoming" | "past";

export interface EventTimeframeTabsProps {
  timeframe: EventTimeframe;
  onChange: (timeframe: EventTimeframe) => void;
  totalCount: number;
  upcomingCount: number;
  pastCount: number;
}

export default function EventTimeframeTabs({
  timeframe,
  onChange,
  totalCount,
  upcomingCount,
  pastCount,
}: EventTimeframeTabsProps) {
  return (
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-1.5 p-1 bg-[#111827] rounded-xl border border-[#1f2937]">
        <button
          type="button"
          onClick={() => onChange("all")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            timeframe === "all"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Calendar size={13} />
          <span>All Events</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-slate-300">
            {totalCount}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange("upcoming")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            timeframe === "upcoming"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Sparkles size={13} className="text-amber-400" />
          <span>Upcoming</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-slate-300">
            {upcomingCount}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange("past")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            timeframe === "past"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <History size={13} />
          <span>Past Events</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-slate-300">
            {pastCount}
          </span>
        </button>
      </div>

      <div className="text-[11px] text-slate-400 hidden sm:block">
        {timeframe === "upcoming" && "Showing future tech conferences & hackathons"}
        {timeframe === "past" && "Showing concluded events & historical meetups"}
        {timeframe === "all" && "All scheduled events across the tech community"}
      </div>
    </div>
  );
}
