import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Users,
  Ticket,
  Check,
  History,
  Bell,
  BellRing,
  ExternalLink,
  Share2,
  Trash2,
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";

export interface EventListItem {
  id: string;
  title: string;
  cover: string;
  date: string;
  location: string;
  category: string;
  attendees: number;
  description: string;
}

export interface EventListCardProps {
  event: EventListItem;
  rsvpStatus?: "going" | "interested" | null;
  isPast?: boolean;
  hasReminder?: boolean;
  isCopied?: boolean;
  onRsvp: (eventId: string, status: "going" | "interested") => void;
  onToggleReminder: (eventId: string) => void;
  onAddToGoogleCalendar: (event: EventListItem) => void;
  onShare: (event: EventListItem) => void;
  onDelete: (eventId: string, e: React.MouseEvent) => void;
}

export default function EventListCard({
  event,
  rsvpStatus,
  isPast = false,
  hasReminder = false,
  isCopied = false,
  onRsvp,
  onToggleReminder,
  onAddToGoogleCalendar,
  onShare,
  onDelete,
}: EventListCardProps) {
  return (
    <Card hover className="flex flex-col md:flex-row group overflow-hidden">
      {/* Event Banner */}
      <Link
        href={`/events/${event.id}`}
        className="relative h-48 md:h-auto md:w-56 overflow-hidden shrink-0 block"
      >
        <Image
          src={event.cover}
          fill
          sizes="(max-width: 768px) 100vw, 224px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          alt={event.title}
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge variant="glass">{event.category}</Badge>
          {isPast && (
            <Badge
              variant="glass"
              className="bg-slate-900/90 text-amber-300 border-amber-500/40 text-[10px] flex items-center gap-1"
            >
              <History size={10} />
              <span>Past</span>
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {hasReminder && (
            <Badge
              variant="warning"
              size="sm"
              className="bg-amber-500/90 text-black font-semibold flex items-center gap-1 shadow-sm backdrop-blur-sm"
            >
              <BellRing size={10} className="animate-pulse" />
              <span>Remind</span>
            </Badge>
          )}
          {rsvpStatus && (
            <Badge variant={rsvpStatus === "going" ? "success" : "primary"} size="sm">
              {rsvpStatus === "going" ? "Going" : "Interested"}
            </Badge>
          )}
        </div>
      </Link>

      {/* Event Details */}
      <CardContent className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link href={`/events/${event.id}`}>
            <h3 className="font-bold text-base text-white hover:text-blue-400 transition cursor-pointer">
              {event.title}
            </h3>
          </Link>
          <div className="flex flex-col gap-1 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-blue-400 shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="text-blue-400 shrink-0" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={13} className="text-blue-400 shrink-0" />
              <span>{event.attendees.toLocaleString()} attending</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{event.description}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#1f2937]/60">
          {isPast ? (
            <div className="flex-1 flex items-center justify-between text-xs py-1.5 px-3 rounded-xl bg-[#0f172a] border border-[#1f2937]">
              <span className="flex items-center gap-1.5 text-slate-400">
                <History size={13} className="text-amber-400" />
                <span>Event Concluded</span>
              </span>
              <Link
                href={`/events/${event.id}`}
                className="text-blue-400 hover:text-blue-300 text-xs font-semibold"
              >
                View Recap →
              </Link>
            </div>
          ) : (
            <>
              <Button
                variant={rsvpStatus === "going" ? "success" : "primary"}
                size="sm"
                className="flex-1"
                leftIcon={rsvpStatus === "going" ? <Check size={14} /> : <Ticket size={14} />}
                onClick={() => onRsvp(event.id, "going")}
              >
                {rsvpStatus === "going" ? "Going" : "RSVP Going"}
              </Button>
              <Button
                variant={rsvpStatus === "interested" ? "secondary" : "ghost"}
                size="sm"
                className="flex-1"
                leftIcon={rsvpStatus === "interested" ? <Check size={14} /> : undefined}
                onClick={() => onRsvp(event.id, "interested")}
              >
                {rsvpStatus === "interested" ? "Interested" : "Mark Interested"}
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            className={`px-2.5 transition ${
              hasReminder
                ? "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
                : "text-slate-400 hover:text-white"
            }`}
            onClick={() => onToggleReminder(event.id)}
            title={
              hasReminder
                ? "Reminder active (click to remove)"
                : "Set event notification reminder"
            }
          >
            {hasReminder ? (
              <BellRing size={14} className="text-amber-400" />
            ) : (
              <Bell size={14} />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="px-2.5 text-slate-400 hover:text-blue-400"
            onClick={() => onAddToGoogleCalendar(event)}
            title="Add to Google Calendar"
          >
            <Calendar size={14} />
          </Button>
          <Link
            href={`/events/${event.id}`}
            className="inline-flex items-center gap-1 text-xs px-2.5 py-2 rounded-xl border border-[#1f2937] bg-[#0f172a] hover:bg-[#1f2937] text-slate-300 transition"
            title="View Event Details"
          >
            <ExternalLink size={13} />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="px-2.5 text-slate-400 hover:text-white"
            onClick={() => onShare(event)}
            title="Share event link"
          >
            {isCopied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="px-2.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
            onClick={(e) => onDelete(event.id, e)}
            title="Delete event"
          >
            <Trash2 size={14} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
