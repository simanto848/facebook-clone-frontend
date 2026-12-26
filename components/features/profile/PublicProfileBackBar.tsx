"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui";

interface PublicProfileBackBarProps {
  onBack: () => void;
}

export function PublicProfileBackBar({ onBack }: PublicProfileBackBarProps) {
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={onBack}
        className="text-slate-400 hover:text-white"
      >
        Back
      </Button>
    </div>
  );
}
