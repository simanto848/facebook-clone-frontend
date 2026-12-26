"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

const SAMPLE_LINKS = [
  "https://github.com/facebook/react",
  "https://nextjs.org/docs",
  "https://tailwindcss.com",
];

export function ChatInfoLinksTab() {
  return (
    <div className="space-y-3">
      {SAMPLE_LINKS.map((link) => (
        <a
          key={link}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3 rounded-lg bg-[#1f2937]/50 border border-[#374151]/30 text-xs text-blue-400 hover:text-blue-300 hover:bg-[#1f2937] transition group cursor-pointer"
        >
          <span className="truncate mr-2">{link}</span>
          <ExternalLink size={13} className="shrink-0 text-slate-400 group-hover:text-blue-300" />
        </a>
      ))}
    </div>
  );
}
