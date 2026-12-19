"use client";

import React from "react";
import Link from "next/link";
import { Calendar, ChevronDown, ChevronUp } from "lucide-react";

export interface UpcomingEventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
}

interface RightSidebarEventsCardProps {
  events: UpcomingEventItem[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function RightSidebarEventsCard({
  events,
  isCollapsed,
  onToggleCollapse,
}: RightSidebarEventsCardProps) {
  return (
    <div className="mt-6 rounded-2xl border border-[#232d42] bg-linear-to-br from-[#141625] to-[#111827] p-5 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between text-[#8ea2d5]">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex items-center gap-2 text-purple-300 hover:text-white transition cursor-pointer"
        >
          <Calendar size={14} className="text-purple-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider">
            Upcoming Events
          </h2>
          {isCollapsed ? (
            <ChevronDown size={14} className="text-slate-400" />
          ) : (
            <ChevronUp size={14} className="text-slate-400" />
          )}
        </button>
        <Link href="/events" className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold transition">
          See All
        </Link>
      </div>

      {!isCollapsed ? (
        <>
          <div className="my-3 h-px bg-[#232d42]" />

          <div className="space-y-2.5">
            {events.map((event) => (
              <Link
                key={event.id}
                href="/events"
                className="block p-2.5 rounded-xl bg-[#0f172a]/60 hover:bg-[#1f2937]/70 border border-[#1f2937]/80 transition group"
              >
                <h3 className="text-xs font-bold text-slate-200 group-hover:text-white truncate transition">
                  {event.title}
                </h3>
                <p className="text-[10px] text-purple-400 font-medium mt-1">
                  {event.date}
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                  <span className="truncate">{event.location}</span>
                  <span className="shrink-0">{event.attendees} going</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <div
          onClick={onToggleCollapse}
          className="mt-2.5 flex items-center justify-between text-xs text-slate-400 cursor-pointer hover:text-white transition"
        >
          <span className="text-[11px] text-slate-500">{events.length} events scheduled</span>
          <span className="text-[10px] text-purple-400 font-semibold">Expand</span>
        </div>
      )}
    </div>
  );
}
