"use client";

import React from "react";
import { Clock } from "lucide-react";

export interface EventCountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

export interface EventCountdownBannerProps {
  countdown: EventCountdownState;
}

export function EventCountdownBanner({ countdown }: EventCountdownBannerProps) {
  const units = [
    { label: "Days", value: countdown.days, highlight: false },
    { label: "Hours", value: countdown.hours, highlight: false },
    { label: "Mins", value: countdown.minutes, highlight: false },
    { label: "Secs", value: countdown.seconds, highlight: true },
  ];

  return (
    <div className="p-4 rounded-2xl bg-[#0f172a] border border-[#1f2937] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
        <Clock size={16} className="text-blue-400" />
        <span>{countdown.ended ? "Event Concluded / Live Now" : "Event Starts In:"}</span>
      </div>
      {!countdown.ended && (
        <div className="flex items-center gap-2 text-center">
          {units.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              {idx > 0 && <span className="text-slate-500 font-bold">:</span>}
              <div className="bg-[#1e293b] border border-[#334155]/50 px-2.5 py-1.5 rounded-xl min-w-12">
                <span
                  className={`text-sm font-bold block ${
                    unit.highlight ? "text-blue-400 font-mono" : "text-white"
                  }`}
                >
                  {unit.value}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  {unit.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
