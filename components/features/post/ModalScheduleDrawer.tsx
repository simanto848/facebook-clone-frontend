"use client";

import React from "react";
import { X } from "lucide-react";

interface ModalScheduleDrawerProps {
  scheduledDate: string;
  onDateChange: (value: string) => void;
  onClose: () => void;
}

export function ModalScheduleDrawer({
  scheduledDate,
  onDateChange,
  onClose,
}: ModalScheduleDrawerProps) {
  return (
    <div className="p-3 rounded-xl border border-slate-700 bg-slate-900/90 shadow-xl space-y-2 animate-in fade-in duration-150">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        <span>Schedule for later publication</span>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X size={12} />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="datetime-local"
          value={scheduledDate}
          min={new Date().toISOString().slice(0, 16)}
          onChange={(e) => onDateChange(e.target.value)}
          className="w-full text-xs bg-[#0f172a] border border-[#374151] rounded-lg px-3 py-1.5 text-white outline-none focus:border-emerald-500"
        />
        {scheduledDate && (
          <button
            type="button"
            onClick={() => onDateChange("")}
            className="px-2 py-1.5 text-[11px] text-red-400 hover:text-red-300 bg-red-500/10 rounded-lg shrink-0 transition"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
        <span className="text-[10px] text-slate-400">Quick presets:</span>
        <button
          type="button"
          onClick={() => {
            const d = new Date(Date.now() + 60 * 60 * 1000);
            onDateChange(d.toISOString().slice(0, 16));
          }}
          className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded text-slate-200 transition"
        >
          In 1 hour
        </button>
        <button
          type="button"
          onClick={() => {
            const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
            d.setHours(9, 0, 0, 0);
            onDateChange(d.toISOString().slice(0, 16));
          }}
          className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded text-slate-200 transition"
        >
          Tomorrow 9:00 AM
        </button>
      </div>
    </div>
  );
}
