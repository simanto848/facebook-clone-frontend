"use client";

import React from "react";
import { Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

export interface GroupAboutTabProps {
  description?: string | null;
  privacy?: string | null;
  category?: string | null;
  memberCount: number;
}

export function GroupAboutTab({
  description,
  privacy,
  category,
  memberCount,
}: GroupAboutTabProps) {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <div>
          <h3 className="font-bold text-sm text-white flex items-center gap-2 mb-2">
            <Shield size={16} className="text-blue-400" />
            About this Group
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {description || "Welcome to our group community! Share code snippets, designs, and developer discussions."}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1f2937]/80 text-xs">
          <div>
            <p className="text-slate-400 text-[11px]">Privacy</p>
            <p className="text-white font-medium capitalize">{privacy?.toLowerCase() || "Public"}</p>
          </div>
          <div>
            <p className="text-slate-400 text-[11px]">Category</p>
            <p className="text-white font-medium">{category || "Community"}</p>
          </div>
          <div>
            <p className="text-slate-400 text-[11px]">Total Members</p>
            <p className="text-white font-medium">{memberCount}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
