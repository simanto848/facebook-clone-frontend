"use client";

import React from "react";
import { X } from "lucide-react";

const SHORTCUT_PRESETS = [
  { name: "Memories", href: "/memories", emoji: "📅" },
  { name: "Events", href: "/events", emoji: "🎟️" },
  { name: "Explore", href: "/explore", emoji: "🧭" },
  { name: "Settings", href: "/settings", emoji: "⚙️" },
];

interface LeftSidebarShortcutFormProps {
  emoji: string;
  name: string;
  href: string;
  onEmojiChange: (val: string) => void;
  onNameChange: (val: string) => void;
  onHrefChange: (val: string) => void;
  onApplyPreset: (preset: { name: string; href: string; emoji: string }) => void;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function LeftSidebarShortcutForm({
  emoji,
  name,
  href,
  onEmojiChange,
  onNameChange,
  onHrefChange,
  onApplyPreset,
  onCancel,
  onSubmit,
}: LeftSidebarShortcutFormProps) {
  return (
    <form onSubmit={onSubmit} className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
        <span>New Shortcut</span>
        <button type="button" onClick={onCancel} className="hover:text-white">
          <X size={12} />
        </button>
      </div>

      {/* Quick presets */}
      <div className="flex flex-wrap gap-1">
        {SHORTCUT_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => onApplyPreset(p)}
            className="px-1.5 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-300 hover:text-white hover:bg-slate-700 transition"
          >
            {p.emoji} {p.name}
          </button>
        ))}
      </div>

      <div className="flex gap-1.5">
        <input
          type="text"
          placeholder="Emoji"
          value={emoji}
          onChange={(e) => onEmojiChange(e.target.value)}
          className="w-12 px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-center text-white outline-none focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Shortcut Name"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          className="flex-1 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          required
        />
      </div>

      <input
        type="text"
        placeholder="Path (e.g. /events or /reels)"
        value={href}
        onChange={(e) => onHrefChange(e.target.value)}
        className="w-full px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
        required
      />

      <div className="flex justify-end gap-1.5 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-2.5 py-1 rounded-lg text-[10px] text-slate-400 hover:text-white bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-2.5 py-1 rounded-lg text-[10px] font-semibold text-white bg-blue-600 hover:bg-blue-500"
        >
          Save
        </button>
      </div>
    </form>
  );
}
