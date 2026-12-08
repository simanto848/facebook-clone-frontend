"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

export interface EventAboutCardProps {
  description?: string | null;
}

export function EventAboutCard({ description }: EventAboutCardProps) {
  return (
    <Card className="border-[#1f2937] bg-[#111827]/80">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles size={18} className="text-blue-400" />
          About This Event
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {description || "No specific description has been provided for this event yet."}
        </p>
      </CardContent>
    </Card>
  );
}
