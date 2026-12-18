"use client";

import React from "react";
import { Bell, BellOff, Check, Download, FileText, Trash2 } from "lucide-react";

export interface ChatOptionsPanelProps {
  isMuted: boolean;
  clearedToast: boolean;
  onToggleMute: () => void;
  onExportJson: () => void;
  onExportText: () => void;
  onClearHistoryClick: () => void;
}

export function ChatOptionsPanel({
  isMuted,
  clearedToast,
  onToggleMute,
  onExportJson,
  onExportText,
  onClearHistoryClick,
}: ChatOptionsPanelProps) {
  return (
    <div className="p-4 border-t border-[#1f2937] space-y-2 shrink-0 bg-[#0f172a]/60">
      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-1">
        Chat Options
      </h4>

      <button
        onClick={onToggleMute}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1f2937] text-xs text-slate-300 hover:text-white transition cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {isMuted ? (
            <BellOff size={15} className="text-amber-400" />
          ) : (
            <Bell size={15} className="text-slate-400" />
          )}
          <span>{isMuted ? "Unmute Notifications" : "Mute Notifications"}</span>
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full ${
            isMuted ? "bg-amber-500/20 text-amber-300" : "bg-slate-800 text-slate-400"
          }`}
        >
          {isMuted ? "Muted" : "Active"}
        </span>
      </button>

      <button
        onClick={onExportJson}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1f2937] text-xs text-slate-300 hover:text-white transition cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Download size={15} className="text-blue-400" />
          <span>Export Chat (JSON)</span>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">.json</span>
      </button>

      <button
        onClick={onExportText}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#1f2937] text-xs text-slate-300 hover:text-white transition cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <FileText size={15} className="text-emerald-400" />
          <span>Export Transcript (Text)</span>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">.txt</span>
      </button>

      {clearedToast && (
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check size={14} />
          <span>Chat history cleared successfully</span>
        </div>
      )}

      <button
        onClick={onClearHistoryClick}
        className="w-full flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-rose-500/10 text-xs text-rose-400 hover:text-rose-300 transition cursor-pointer"
      >
        <Trash2 size={15} />
        <span>Clear Chat History</span>
      </button>
    </div>
  );
}
