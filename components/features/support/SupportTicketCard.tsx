import React from "react";
import { Clock, CheckCircle2, Tag } from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";

export interface SupportTicketItem {
  id: string;
  ticketNumber: string;
  category: string;
  subject: string;
  message: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_review" | "resolved";
  createdAt: string;
}

export interface SupportTicketCardProps {
  ticket: SupportTicketItem;
  onToggleStatus: (ticketId: string) => void;
}

export default function SupportTicketCard({
  ticket,
  onToggleStatus,
}: SupportTicketCardProps) {
  return (
    <Card hover className="border-[#1f2937] bg-[#111827]/70">
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">
              {ticket.ticketNumber}
            </span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock size={12} />
              {new Date(ticket.createdAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Priority Badge */}
            <Badge
              variant={
                ticket.priority === "urgent"
                  ? "danger"
                  : ticket.priority === "high"
                  ? "warning"
                  : ticket.priority === "medium"
                  ? "primary"
                  : "secondary"
              }
              size="sm"
              className="capitalize"
            >
              {ticket.priority} Priority
            </Badge>
            {/* Status Badge */}
            <Badge
              variant={
                ticket.status === "resolved"
                  ? "success"
                  : ticket.status === "in_review"
                  ? "warning"
                  : "primary"
              }
              size="sm"
              className="flex items-center gap-1.5"
            >
              {ticket.status === "open" && (
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              )}
              {ticket.status === "in_review" && <Clock size={10} />}
              {ticket.status === "resolved" && <CheckCircle2 size={10} />}
              <span className="capitalize">{ticket.status.replace("_", " ")}</span>
            </Badge>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">{ticket.subject}</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{ticket.message}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#1f2937]/70 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Tag size={12} className="text-slate-500" />
            <span className="capitalize">Category: {ticket.category}</span>
          </div>
          <Button
            size="sm"
            variant={ticket.status === "resolved" ? "secondary" : "ghost"}
            onClick={() => onToggleStatus(ticket.id)}
            className={
              ticket.status === "resolved"
                ? "text-slate-300 text-xs"
                : "text-emerald-400 hover:text-emerald-300 text-xs"
            }
          >
            {ticket.status === "resolved" ? "Reopen Ticket" : "Mark as Resolved"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
