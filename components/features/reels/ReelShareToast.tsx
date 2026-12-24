"use client";

import React from "react";

interface ReelShareToastProps {
  message: string;
}

export function ReelShareToast({ message }: ReelShareToastProps) {
  return (
    <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-full bg-emerald-600/90 text-white text-xs font-bold shadow-lg animate-in fade-in">
      {message}
    </div>
  );
}
