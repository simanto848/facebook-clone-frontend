"use client";

import React from "react";
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";

interface StoryTypographyControlsProps {
  fontStyle: "sans" | "serif" | "mono";
  onFontStyleChange: (style: "sans" | "serif" | "mono") => void;
  textAlign: "left" | "center" | "right";
  onTextAlignChange: (align: "left" | "center" | "right") => void;
}

export function StoryTypographyControls({
  fontStyle,
  onFontStyleChange,
  textAlign,
  onTextAlignChange,
}: StoryTypographyControlsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 pt-1">
      {/* Font Style */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold text-slate-400 block">Font Style</label>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
          {(
            [
              { id: "sans", label: "Sans" },
              { id: "serif", label: "Serif" },
              { id: "mono", label: "Mono" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onFontStyleChange(f.id)}
              className={`flex-1 py-1 rounded text-xs transition cursor-pointer ${
                fontStyle === f.id
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Text Alignment */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold text-slate-400 block">Alignment</label>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
          {(
            [
              { id: "left", icon: AlignLeft },
              { id: "center", icon: AlignCenter },
              { id: "right", icon: AlignRight },
            ] as const
          ).map((al) => {
            const Icon = al.icon;
            return (
              <button
                key={al.id}
                type="button"
                onClick={() => onTextAlignChange(al.id)}
                className={`flex-1 py-1 rounded flex items-center justify-center transition cursor-pointer ${
                  textAlign === al.id
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Icon size={13} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
