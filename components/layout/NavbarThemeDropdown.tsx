"use client";

import React from "react";
import { Palette } from "lucide-react";

type ThemeOption = "dark" | "light" | "cyberpunk";

interface NavbarThemeDropdownProps {
  isOpen: boolean;
  currentTheme: ThemeOption;
  onToggle: () => void;
  onSelectTheme: (theme: ThemeOption) => void;
}

export function NavbarThemeDropdown({
  isOpen,
  currentTheme,
  onToggle,
  onSelectTheme,
}: NavbarThemeDropdownProps) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
          isOpen ? "bg-blue-600 text-white" : "bg-[#1f2937] text-slate-300 hover:bg-[#2a3447]"
        }`}
        title="Change theme"
      >
        <Palette size={18} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-48 rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl p-2.5 space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
          <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Select Theme
          </p>
          <button
            onClick={() => onSelectTheme("dark")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
              currentTheme === "dark" ? "bg-[#7aa2ff]/15 text-[#7aa2ff]" : "text-slate-300 hover:bg-[#1f2937]"
            }`}
          >
            Dark Mode
            {currentTheme === "dark" && <span className="h-1.5 w-1.5 rounded-full bg-[#7aa2ff]" />}
          </button>
          <button
            onClick={() => onSelectTheme("light")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
              currentTheme === "light" ? "bg-blue-600/15 text-blue-600" : "text-slate-300 hover:bg-[#1f2937]"
            }`}
          >
            Light Mode
            {currentTheme === "light" && <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
          </button>
          <button
            onClick={() => onSelectTheme("cyberpunk")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
              currentTheme === "cyberpunk" ? "bg-[#ff007f]/15 text-[#ff007f]" : "text-slate-300 hover:bg-[#1f2937]"
            }`}
          >
            Cyberpunk
            {currentTheme === "cyberpunk" && <span className="h-1.5 w-1.5 rounded-full bg-[#ff007f]" />}
          </button>
        </div>
      )}
    </div>
  );
}
