import React, { useState } from "react";
import { MessageSquare, Check, Send } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, Select, Input, Button } from "@/components/ui";

export interface SupportTicketFormData {
  category: string;
  priority: "low" | "medium" | "high" | "urgent";
  subject: string;
  message: string;
}

export interface SupportTicketFormProps {
  ticketsCount: number;
  onSubmitTicket: (data: SupportTicketFormData) => void;
  onViewTickets: () => void;
}

export default function SupportTicketForm({
  ticketsCount,
  onSubmitTicket,
  onViewTickets,
}: SupportTicketFormProps) {
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [ticketData, setTicketData] = useState<SupportTicketFormData>({
    category: "general",
    priority: "medium",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketData.subject.trim() || !ticketData.message.trim()) return;
    onSubmitTicket(ticketData);
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setTicketData({ category: "general", priority: "medium", subject: "", message: "" });
    }, 4000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <MessageSquare size={18} className="text-purple-400" />
          Submit a Request
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Category"
            value={ticketData.category}
            onChange={(e) => setTicketData({ ...ticketData, category: e.target.value })}
            options={[
              { label: "General Inquiry", value: "general" },
              { label: "Account Issues", value: "account" },
              { label: "Billing & Purchases", value: "billing" },
              { label: "Report a Bug", value: "bug" },
            ]}
          />

          <Select
            label="Priority Level"
            value={ticketData.priority}
            onChange={(e) =>
              setTicketData({
                ...ticketData,
                priority: e.target.value as SupportTicketFormData["priority"],
              })
            }
            options={[
              { label: "Low Priority", value: "low" },
              { label: "Medium Priority", value: "medium" },
              { label: "High Priority", value: "high" },
              { label: "Urgent Priority", value: "urgent" },
            ]}
          />

          <Input
            label="Subject"
            placeholder="Brief summary of the issue"
            value={ticketData.subject}
            onChange={(e) => setTicketData({ ...ticketData, subject: e.target.value })}
            required
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">Description</label>
            <textarea
              rows={4}
              value={ticketData.message}
              onChange={(e) => setTicketData({ ...ticketData, message: e.target.value })}
              placeholder="Provide details about your question or issue..."
              className="w-full bg-[#111827] border border-[#374151] rounded-xl p-3 text-xs text-white outline-none resize-none focus:border-blue-500 transition"
              required
            />
          </div>

          {ticketSubmitted && (
            <div className="flex flex-col gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <div className="flex items-center gap-2">
                <Check size={16} />
                <span>Your ticket has been sent and queued!</span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={onViewTickets}
                className="text-[11px] self-start"
              >
                View in Live Ticket Tracker ({ticketsCount})
              </Button>
            </div>
          )}

          <Button
            variant="primary"
            fullWidth
            type="submit"
            leftIcon={<Send size={14} />}
          >
            Submit Ticket
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
