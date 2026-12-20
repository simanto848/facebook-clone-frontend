"use client";

import React from "react";
import { Smile, Palette, CalendarClock } from "lucide-react";

interface ModalToolbarControlsProps {
  privacy: "PUBLIC" | "FRIENDS" | "ONLY_ME";
  onPrivacyChange: (value: "PUBLIC" | "FRIENDS" | "ONLY_ME") => void;
  feeling: { emoji: string; label: string } | null;
  showFeelingPicker: boolean;
  onToggleFeelingPicker: () => void;
  selectedBg: string;
  showBgPicker: boolean;
  onToggleBgPicker: () => void;
  scheduledDate: string;
  showSchedulePicker: boolean;
  onToggleSchedulePicker: () => void;
}

export function ModalToolbarControls({
  privacy,
  onPrivacyChange,
  feeling,
  showFeelingPicker,
  onToggleFeelingPicker,
  selectedBg,
  showBgPicker,
  onToggleBgPicker,
  scheduledDate,
  showSchedulePicker,
  onToggleSchedulePicker,
}: ModalToolbarControlsProps) {
  return (
    <div className="flex items-center gap-1.5 mt-0.5">
      <select
        value={privacy}
        onChange={(e) => onPrivacyChange(e.target.value as "PUBLIC" | "FRIENDS" | "ONLY_ME")}
        className="bg-[#0f172a] text-[10px] text-slate-300 border border-[#374151] rounded-lg px-2 py-0.5 outline-none cursor-pointer"
      >
        <option value="PUBLIC">🌐 Public</option>
        <option value="FRIENDS">👥 Friends</option>
        <option value="ONLY_ME">🔒 Only Me</option>
      </select>

      <button
        type="button"
        onClick={onToggleFeelingPicker}
        className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold transition cursor-pointer ${
          showFeelingPicker || feeling
            ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
            : "bg-[#0f172a] border-[#374151] text-slate-300 hover:text-white"
        }`}
        title="Add feeling or activity"
      >
        <Smile size={11} className="text-amber-400" />
        <span>{feeling ? `${feeling.emoji} ${feeling.label}` : "Feeling"}</span>
      </button>

      <button
        type="button"
        onClick={onToggleBgPicker}
        className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold transition cursor-pointer ${
          showBgPicker || selectedBg !== "none"
            ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
            : "bg-[#0f172a] border-[#374151] text-slate-300 hover:text-white"
        }`}
        title="Choose background gradient"
      >
        <Palette size={11} className="text-purple-400" />
        <span>Theme</span>
      </button>

      <button
        type="button"
        onClick={onToggleSchedulePicker}
        className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold transition cursor-pointer ${
          showSchedulePicker || scheduledDate
            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
            : "bg-[#0f172a] border-[#374151] text-slate-300 hover:text-white"
        }`}
        title="Schedule post for later"
      >
        <CalendarClock size={11} className="text-emerald-400" />
        <span>{scheduledDate ? "Scheduled" : "Schedule"}</span>
      </button>
    </div>
  );
}
