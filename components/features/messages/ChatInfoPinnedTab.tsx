"use client";

import React from "react";
import { Trash2, Check, Copy } from "lucide-react";

interface ChatInfoPinnedTabProps {
  pinnedNotes: string[];
  newPinText: string;
  copiedPinnedIndex: number | null;
  onNewPinTextChange: (value: string) => void;
  onAddPin: (e: React.FormEvent) => void;
  onRemovePin: (index: number) => void;
  onCopyPinned: (text: string, index: number) => void;
}

export function ChatInfoPinnedTab({
  pinnedNotes,
  newPinText,
  copiedPinnedIndex,
  onNewPinTextChange,
  onAddPin,
  onRemovePin,
  onCopyPinned,
}: ChatInfoPinnedTabProps) {
  return (
    <div className="space-y-3">
      <form onSubmit={onAddPin} className="flex gap-2">
        <input
          type="text"
          placeholder="Pin a note or link..."
          value={newPinText}
          onChange={(e) => onNewPinTextChange(e.target.value)}
          className="flex-1 bg-[#1f2937]/70 border border-[#374151]/50 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={!newPinText.trim()}
          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-semibold text-white transition cursor-pointer"
        >
          Pin
        </button>
      </form>
      {pinnedNotes.length === 0 ? (
        <p className="text-xs text-slate-500 text-center py-4">No pinned messages yet.</p>
      ) : (
        pinnedNotes.map((pinnedText, idx) => (
          <div
            key={idx}
            className="rounded-lg bg-[#1f2937]/50 border border-[#374151]/30 p-3 text-xs text-slate-300 leading-relaxed space-y-2 group"
          >
            <p>{pinnedText}</p>
            <div className="flex items-center justify-between pt-1 border-t border-[#374151]/30">
              <button
                type="button"
                onClick={() => onRemovePin(idx)}
                className="text-slate-500 hover:text-red-400 p-0.5 transition cursor-pointer"
                title="Unpin message"
              >
                <Trash2 size={12} />
              </button>
              <button
                type="button"
                onClick={() => onCopyPinned(pinnedText, idx)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
              >
                {copiedPinnedIndex === idx ? (
                  <>
                    <Check size={12} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
