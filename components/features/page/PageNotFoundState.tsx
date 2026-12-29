"use client";

import React from "react";
import { ArrowLeft, Flag } from "lucide-react";
import { EmptyState } from "@/components/ui";

interface PageNotFoundStateProps {
  onBack: () => void;
}

export function PageNotFoundState({ onBack }: PageNotFoundStateProps) {
  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition"
      >
        <ArrowLeft size={16} /> Back
      </button>
      <EmptyState
        icon={<Flag size={36} className="text-slate-400" />}
        title="Page Not Found"
        description="This official page or brand community does not exist or has been removed."
      />
    </div>
  );
}
