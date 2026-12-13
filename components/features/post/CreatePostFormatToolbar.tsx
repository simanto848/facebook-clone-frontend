"use client";

import React from "react";
import { Bold, Code, Italic, Link2, Quote } from "lucide-react";

export interface CreatePostFormatToolbarProps {
  onApplyFormat: (prefix: string, suffix: string, placeholder: string) => void;
}

const FORMAT_BUTTONS = [
  { icon: Bold, prefix: "**", suffix: "**", placeholder: "bold text", title: "Bold (**text**)" },
  { icon: Italic, prefix: "*", suffix: "*", placeholder: "italic text", title: "Italic (*text*)" },
  { icon: Code, prefix: "`", suffix: "`", placeholder: "code", title: "Inline Code (`code`)" },
  { icon: Quote, prefix: "> ", suffix: "", placeholder: "quoted text", title: "Blockquote (> text)" },
  { icon: Link2, prefix: "[", suffix: "](https://)", placeholder: "link title", title: "Insert Link ([title](url))" },
];

export function CreatePostFormatToolbar({ onApplyFormat }: CreatePostFormatToolbarProps) {
  return (
    <div className="flex items-center gap-1 py-1 px-2 rounded-lg bg-[#0f172a] border border-[#1f2937]/70">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mr-1">
        Format:
      </span>
      {FORMAT_BUTTONS.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.title}
            type="button"
            onClick={() => onApplyFormat(btn.prefix, btn.suffix, btn.placeholder)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            title={btn.title}
          >
            <Icon size={13} />
          </button>
        );
      })}
    </div>
  );
}
