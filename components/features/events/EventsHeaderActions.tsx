"use client";

import React from "react";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui";

export interface EventsHeaderActionsProps {
  onExportIcs: () => void;
  onCreateEvent: () => void;
}

export function EventsHeaderActions({
  onExportIcs,
  onCreateEvent,
}: EventsHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        leftIcon={<Download size={14} />}
        onClick={onExportIcs}
        title="Export events calendar (.ics)"
      >
        Export .ics
      </Button>
      <Button
        leftIcon={<Plus size={16} />}
        onClick={onCreateEvent}
        className="bg-blue-600 hover:bg-blue-700"
      >
        Create Event
      </Button>
    </div>
  );
}
