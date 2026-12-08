"use client";

import React from "react";
import {
  ArrowLeft,
  Bell,
  BellRing,
  Check,
  Download,
  ExternalLink,
  Pencil,
  Share2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui";

export interface EventTopActionBarProps {
  hasEvent: boolean;
  reminderSet: boolean;
  copied: boolean;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onExportIcs: () => void;
  onAddToGoogleCalendar: () => void;
  onToggleReminder: () => void;
  onShare: () => void;
}

export function EventTopActionBar({
  hasEvent,
  reminderSet,
  copied,
  onBack,
  onEdit,
  onDelete,
  onExportIcs,
  onAddToGoogleCalendar,
  onToggleReminder,
  onShare,
}: EventTopActionBarProps) {
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={onBack}
        className="text-slate-400 hover:text-white"
      >
        Back to Events
      </Button>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Pencil size={14} />}
          onClick={onEdit}
          disabled={!hasEvent}
          className="border border-[#1f2937] text-slate-300 hover:text-white"
        >
          Edit Event
        </Button>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Trash2 size={14} />}
          onClick={onDelete}
          disabled={!hasEvent}
          className="border border-[#1f2937] text-slate-300 hover:text-rose-400 hover:border-rose-500/40"
        >
          Delete Event
        </Button>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Download size={14} />}
          onClick={onExportIcs}
          disabled={!hasEvent}
          className="border border-[#1f2937] text-slate-300 hover:text-white"
        >
          Export .ics
        </Button>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<ExternalLink size={14} />}
          onClick={onAddToGoogleCalendar}
          disabled={!hasEvent}
          className="border border-[#1f2937] text-slate-300 hover:text-white"
        >
          Google Calendar
        </Button>
        <Button
          variant={reminderSet ? "success" : "secondary"}
          size="sm"
          leftIcon={reminderSet ? <BellRing size={14} className="text-emerald-400 animate-pulse" /> : <Bell size={14} />}
          onClick={onToggleReminder}
          disabled={!hasEvent}
          className={reminderSet ? "border border-emerald-500/50 bg-emerald-950/30 text-emerald-300" : "border border-[#1f2937] text-slate-300 hover:text-white"}
        >
          {reminderSet ? "Reminder Set" : "Remind Me"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={copied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
          onClick={onShare}
        >
          {copied ? "Link Copied!" : "Share Event"}
        </Button>
      </div>
    </div>
  );
}
