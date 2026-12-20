"use client";

import React from "react";
import { Users } from "lucide-react";

export function GroupsEmptyState() {
  return (
    <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[#334155] bg-[#1e293b]/30">
      <Users size={32} className="mx-auto text-slate-500 mb-2" />
      <p className="text-sm font-medium text-slate-300">No communities found</p>
      <p className="text-xs text-slate-500 mt-1">
        Try adjusting your search query or category filter
      </p>
    </div>
  );
}
