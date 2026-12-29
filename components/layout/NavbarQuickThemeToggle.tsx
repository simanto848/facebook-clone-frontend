"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";

interface NavbarQuickThemeToggleProps {
  currentTheme: "dark" | "light" | "cyberpunk";
  onToggle: () => void;
}

export function NavbarQuickThemeToggle({
  currentTheme,
  onToggle,
}: NavbarQuickThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2937] text-slate-300 hover:bg-[#2a3447] transition cursor-pointer"
      title={currentTheme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
    >
      {currentTheme === "light" ? (
        <Moon size={18} className="text-blue-400" />
      ) : (
        <Sun size={18} className="text-amber-400" />
      )}
    </button>
  );
}
