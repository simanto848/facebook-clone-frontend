"use client";

import React from "react";
import { Bell, BellRing, Calendar, Check, Download, Share2, Star } from "lucide-react";
import { Button } from "@/components/ui";

export interface EventRsvpActionBarProps {
  rsvpStatus: string | null;
  reminderSet: boolean;
  copied: boolean;
  onRsvp: (status: "going" | "interested" | "declined") => void;
  onToggleReminder: () => void;
  onAddToGoogleCalendar: () => void;
  onExportIcs: () => void;
  onShare: () => void;
}

export function EventRsvpActionBar({
  rsvpStatus,
  reminderSet,
  copied,
  onRsvp,
  onToggleReminder,
  onAddToGoogleCalendar,
  onExportIcs,
  onShare,
}: EventRsvpActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <Button
        variant={rsvpStatus === "going" ? "success" : "primary"}
        size="md"
        leftIcon={<Check size={16} />}
        onClick={() => onRsvp("going")}
        className="flex-1 sm:flex-none"
      >
        {rsvpStatus === "going" ? "Going" : "RSVP Going"}
      </Button>
      <Button
        variant={rsvpStatus === "interested" ? "secondary" : "ghost"}
        size="md"
        leftIcon={<Star size={16} />}
        onClick={() => onRsvp("interested")}
        className="flex-1 sm:flex-none"
      >
        {rsvpStatus === "interested" ? "Interested" : "Mark Interested"}
      </Button>
      <Button
        variant={rsvpStatus === "declined" ? "danger" : "ghost"}
        size="md"
        onClick={() => onRsvp("declined")}
        className="flex-1 sm:flex-none text-slate-400"
      >
        Can&apos;t Go
      </Button>
      <Button
        variant={reminderSet ? "secondary" : "ghost"}
        size="md"
        leftIcon={reminderSet ? <BellRing size={16} className="text-amber-400" /> : <Bell size={16} />}
        onClick={onToggleReminder}
        className="flex-1 sm:flex-none border border-slate-700/60 text-slate-300 hover:text-white"
      >
        {reminderSet ? "Reminder On" : "Remind Me"}
      </Button>
      <Button
        variant="secondary"
        size="md"
        leftIcon={<Calendar size={16} className="text-blue-400" />}
        onClick={onAddToGoogleCalendar}
        className="flex-1 sm:flex-none border border-slate-700/60 text-slate-300 hover:text-white"
        title="Add event to Google Calendar"
      >
        Add to Google Cal
      </Button>
      <Button
        variant="secondary"
        size="md"
        leftIcon={<Download size={16} className="text-purple-400" />}
        onClick={onExportIcs}
        className="flex-1 sm:flex-none border border-slate-700/60 text-slate-300 hover:text-white"
        title="Download iCalendar file (.ics)"
      >
        Download .ICS
      </Button>
      <Button
        variant="secondary"
        size="md"
        leftIcon={copied ? <Check size={16} className="text-emerald-400" /> : <Share2 size={16} className="text-slate-300" />}
        onClick={onShare}
        className="flex-1 sm:flex-none border border-slate-700/60 text-slate-300 hover:text-white"
        title="Copy event link"
      >
        {copied ? "Link Copied!" : "Share Link"}
      </Button>
    </div>
  );
}
