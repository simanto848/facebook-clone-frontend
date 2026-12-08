"use client";

import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

export interface EventMetaHighlightsProps {
  startDateFormatted: string;
  startTimeFormatted?: string | null;
  location?: string | null;
  attendeesCount: number;
}

export function EventMetaHighlights({
  startDateFormatted,
  startTimeFormatted,
  location,
  attendeesCount,
}: EventMetaHighlightsProps) {
  const items = [
    {
      icon: Calendar,
      iconClasses: "bg-blue-600/10 text-blue-400",
      title: startDateFormatted,
      subtitle: startTimeFormatted ? `${startTimeFormatted} onwards` : null,
    },
    {
      icon: MapPin,
      iconClasses: "bg-purple-600/10 text-purple-400",
      title: location || "Online Event",
      subtitle: "Physical & Virtual Access",
    },
    {
      icon: Users,
      iconClasses: "bg-emerald-600/10 text-emerald-400",
      title: `${attendeesCount.toLocaleString()} Attending`,
      subtitle: "Developers, Creators & Speakers",
    },
    {
      icon: Clock,
      iconClasses: "bg-amber-600/10 text-amber-400",
      title: "Status",
      subtitle: "Registration Active",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-y border-[#1f2937]">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="flex items-start gap-3 text-xs text-slate-300">
            <div className={`p-2 rounded-xl shrink-0 ${item.iconClasses}`}>
              <Icon size={18} />
            </div>
            <div>
              <p className="font-semibold text-white">{item.title}</p>
              {item.subtitle && <p className="text-slate-400 mt-0.5">{item.subtitle}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
