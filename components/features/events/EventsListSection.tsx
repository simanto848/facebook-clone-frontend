"use client";

import React from "react";
import { Calendar } from "lucide-react";
import { EmptyState, Loader } from "@/components/ui";
import EventListCard, { type EventListItem } from "./EventListCard";

interface EventsListSectionProps {
  loading: boolean;
  events: EventListItem[];
  rsvps: Record<string, "going" | "interested" | null | undefined>;
  reminders: Record<string, boolean>;
  copiedEventId: string | null;
  isEventPast: (dateStr: string) => boolean;
  onRsvp: (eventId: string, status: "going" | "interested") => void;
  onToggleReminder: (eventId: string) => void;
  onAddToGoogleCalendar: (event: EventListItem) => void;
  onShare: (event: EventListItem) => void;
  onDelete: (eventId: string, e: React.MouseEvent) => void | Promise<void>;
}

export function EventsListSection({
  loading,
  events,
  rsvps,
  reminders,
  copiedEventId,
  isEventPast,
  onRsvp,
  onToggleReminder,
  onAddToGoogleCalendar,
  onShare,
  onDelete,
}: EventsListSectionProps) {
  return (
    <div className="space-y-6 pt-2">
      {loading ? (
        <div className="py-16 text-center">
          <Loader label="Loading tech events..." />
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          icon={<Calendar size={36} className="text-slate-400" />}
          title="No events found"
          description="Try selecting a different filter category or search term."
        />
      ) : (
        events.map((event) => (
          <EventListCard
            key={event.id}
            event={event}
            rsvpStatus={rsvps[event.id]}
            isPast={isEventPast(event.date)}
            hasReminder={Boolean(reminders[event.id])}
            isCopied={copiedEventId === event.id}
            onRsvp={onRsvp}
            onToggleReminder={onToggleReminder}
            onAddToGoogleCalendar={onAddToGoogleCalendar}
            onShare={onShare}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
