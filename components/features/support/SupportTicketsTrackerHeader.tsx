"use client";

import React from "react";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui";

interface SupportTicketsTrackerHeaderProps {
  onNewRequest: () => void;
}

export default function SupportTicketsTrackerHeader({
  onNewRequest,
}: SupportTicketsTrackerHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#111827] border border-[#1f2937]">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <MessageSquare size={16} className="text-blue-400" />
          Live Support Tickets & Incident Status
        </h3>
        <p className="text-xs text-slate-400">
          Track your submitted inquiries, ticket response priorities, and engineering status.
        </p>
      </div>
      <Button
        variant="primary"
        size="sm"
        onClick={onNewRequest}
        leftIcon={<Send size={13} />}
        className="shrink-0 text-xs"
      >
        New Request
      </Button>
    </div>
  );
}
