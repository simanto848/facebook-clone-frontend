"use client";

import React from "react";
import Link from "next/link";
import { Pin, X, Plus, RotateCcw } from "lucide-react";
import { LeftSidebarShortcutForm } from "./LeftSidebarShortcutForm";

export interface ShortcutItem {
  id: string;
  name: string;
  href: string;
  emoji: string;
}

interface LeftSidebarShortcutsSectionProps {
  shortcuts: ShortcutItem[];
  isEditing: boolean;
  isAdding: boolean;
  newEmoji: string;
  newName: string;
  newHref: string;
  onToggleEdit: () => void;
  onStartAdding: () => void;
  onCancelAdding: () => void;
  onRemoveShortcut: (id: string) => void;
  onResetShortcuts: () => void;
  onNewEmojiChange: (val: string) => void;
  onNewNameChange: (val: string) => void;
  onNewHrefChange: (val: string) => void;
  onApplyPreset: (preset: { name: string; href: string; emoji: string }) => void;
  onSubmitNewShortcut: (e: React.FormEvent) => void;
}

export function LeftSidebarShortcutsSection({
  shortcuts,
  isEditing,
  isAdding,
  newEmoji,
  newName,
  newHref,
  onToggleEdit,
  onStartAdding,
  onCancelAdding,
  onRemoveShortcut,
  onResetShortcuts,
  onNewEmojiChange,
  onNewNameChange,
  onNewHrefChange,
  onApplyPreset,
  onSubmitNewShortcut,
}: LeftSidebarShortcutsSectionProps) {
  if (shortcuts.length === 0) return null;

  return (
    <div className="mt-6 pt-5 border-t border-[#1f2937]/80 space-y-2">
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-400">
        <div className="flex items-center gap-1.5">
          <Pin size={12} className="text-blue-400 rotate-45" />
          <span className="uppercase tracking-wider text-[11px] font-bold">Your Shortcuts</span>
        </div>
        <button
          type="button"
          onClick={onToggleEdit}
          className="text-[10px] text-blue-400 hover:text-blue-300 font-medium transition cursor-pointer"
        >
          {isEditing ? "Done" : "Edit"}
        </button>
      </div>

      <div className="space-y-0.5">
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.id}
            className="group flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:bg-[#1f2937] hover:text-white transition text-xs"
          >
            <Link href={shortcut.href} className="flex items-center gap-2.5 flex-1 min-w-0">
              <span className="text-sm shrink-0">{shortcut.emoji}</span>
              <span className="truncate font-medium">{shortcut.name}</span>
            </Link>

            {isEditing && (
              <button
                type="button"
                onClick={() => onRemoveShortcut(shortcut.id)}
                className="text-slate-500 hover:text-rose-400 p-1 shrink-0 transition"
                title="Remove shortcut"
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}

        {isEditing && (
          <div className="pt-2 space-y-2">
            {!isAdding ? (
              <button
                type="button"
                onClick={onStartAdding}
                className="flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-xl border border-dashed border-blue-500/40 text-blue-400 hover:bg-blue-500/10 text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={13} />
                <span>Add Shortcut</span>
              </button>
            ) : (
              <LeftSidebarShortcutForm
                emoji={newEmoji}
                name={newName}
                href={newHref}
                onEmojiChange={onNewEmojiChange}
                onNameChange={onNewNameChange}
                onHrefChange={onNewHrefChange}
                onApplyPreset={onApplyPreset}
                onCancel={onCancelAdding}
                onSubmit={onSubmitNewShortcut}
              />
            )}

            <button
              type="button"
              onClick={onResetShortcuts}
              className="inline-flex items-center justify-center gap-1 w-full text-center text-[10px] text-slate-500 hover:text-slate-300 pt-1 transition cursor-pointer"
            >
              <RotateCcw size={10} />
              <span>Reset to Defaults</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
