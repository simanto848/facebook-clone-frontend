"use client";

import React from "react";
import { X } from "lucide-react";

export interface BgThemeOption {
  id: string;
  label: string;
  class: string;
}

interface ModalBgThemePickerProps {
  themes: BgThemeOption[];
  selectedBg: string;
  onSelectBg: (id: string) => void;
  onClose: () => void;
}

export function ModalBgThemePicker({
  themes,
  selectedBg,
  onSelectBg,
  onClose,
}: ModalBgThemePickerProps) {
  return (
    <div className="p-2.5 rounded-xl border border-slate-700 bg-slate-900/90 shadow-xl space-y-1.5 animate-in fade-in duration-150">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        <span>Select post background theme</span>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X size={12} />
        </button>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelectBg(theme.id)}
            className={`w-8 h-8 rounded-lg ${theme.class} shrink-0 transition-transform cursor-pointer ${
              selectedBg === theme.id
                ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-slate-950"
                : "opacity-80 hover:opacity-100"
            }`}
            title={theme.label}
          />
        ))}
      </div>
    </div>
  );
}
