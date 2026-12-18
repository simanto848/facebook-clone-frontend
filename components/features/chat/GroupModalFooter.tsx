"use client";

import React from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui";

export interface GroupModalFooterProps {
  isLeaving: boolean;
  onLeaveGroup: () => void;
  onClose: () => void;
}

export function GroupModalFooter({
  isLeaving,
  onLeaveGroup,
  onClose,
}: GroupModalFooterProps) {
  return (
    <div className="flex items-center justify-between pt-3 border-t border-[#1f2937]">
      <Button
        variant="danger"
        size="sm"
        loading={isLeaving}
        onClick={onLeaveGroup}
        className="flex items-center gap-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white border border-red-500/30 cursor-pointer"
      >
        <LogOut size={14} />
        <span>Leave Group</span>
      </Button>

      <Button variant="outline" size="sm" onClick={onClose}>
        Close
      </Button>
    </div>
  );
}
