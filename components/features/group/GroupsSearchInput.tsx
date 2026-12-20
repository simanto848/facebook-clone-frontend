"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface GroupsSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function GroupsSearchInput({ value, onChange }: GroupsSearchInputProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
      <input
        type="text"
        placeholder="Search guilds by name, category, or description..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#1e293b]/70 border border-[#334155] rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
