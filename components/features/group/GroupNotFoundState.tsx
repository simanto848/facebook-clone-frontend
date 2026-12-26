"use client";

import React from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui";

interface GroupNotFoundStateProps {
  onReturn: () => void;
}

export function GroupNotFoundState({ onReturn }: GroupNotFoundStateProps) {
  return (
    <div className="py-20 text-center space-y-3">
      <Users size={40} className="mx-auto text-slate-500" />
      <h3 className="text-lg font-bold text-white">Group Not Found</h3>
      <Button variant="secondary" onClick={onReturn}>
        Return to Groups Hub
      </Button>
    </div>
  );
}
