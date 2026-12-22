"use client";

import React from "react";

interface EventRsvpToastProps {
  message: string;
  type: "success" | "info";
  onDismiss: () => void;
}

export function EventRsvpToast({ message, type, onDismiss }: EventRsvpToastProps) {
  return (
    <div
      className={`flex items-center justify-between p-3.5 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-200 ${
        type === "success"
          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
          : "bg-blue-500/10 border-blue-500/30 text-blue-300"
      }`}
    >
      <span className="text-xs font-semibold">{message}</span>
      <button
        onClick={onDismiss}
        className="text-xs text-slate-400 hover:text-white p-1"
      >
        Dismiss
      </button>
    </div>
  );
}
