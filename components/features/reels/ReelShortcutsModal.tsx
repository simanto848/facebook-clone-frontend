import React from "react";
import { Dialog, Button } from "@/components/ui";

export interface ShortcutItem {
  keys: string[];
  desc: string;
}

const DEFAULT_SHORTCUTS: ShortcutItem[] = [
  { keys: ["↓", "J"], desc: "Next reel" },
  { keys: ["↑", "K"], desc: "Previous reel" },
  { keys: ["Space"], desc: "Play / Pause video" },
  { keys: ["M"], desc: "Mute / Unmute audio" },
  { keys: ["L"], desc: "Like / React to reel" },
  { keys: ["S"], desc: "Save / Bookmark reel" },
  { keys: ["C"], desc: "Open / Close comments" },
  { keys: ["?"], desc: "Show keyboard cheatsheet" },
];

export interface ReelShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  shortcuts?: ShortcutItem[];
}

export default function ReelShortcutsModal({
  isOpen,
  onClose,
  shortcuts = DEFAULT_SHORTCUTS,
}: ReelShortcutsModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Reels Keyboard Shortcuts"
      size="sm"
    >
      <div className="space-y-3 pt-1">
        <p className="text-xs text-slate-400">
          Navigate and interact with reels faster using your keyboard:
        </p>
        <div className="space-y-2 text-xs divide-y divide-[#1f2937]">
          {shortcuts.map((shortcut, i) => (
            <div key={i} className="flex items-center justify-between pt-2">
              <span className="text-slate-300 font-medium">{shortcut.desc}</span>
              <div className="flex items-center gap-1">
                {shortcut.keys.map((k) => (
                  <kbd
                    key={k}
                    className="px-2 py-0.5 rounded-md bg-[#1f2937] border border-[#374151] text-xs font-mono font-bold text-slate-200 shadow-xs"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="pt-3 border-t border-[#1f2937] flex justify-end">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Got it
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
