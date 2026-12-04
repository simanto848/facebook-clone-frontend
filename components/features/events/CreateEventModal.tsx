import React, { useState, useEffect } from "react";
import { Dialog, Input, Button } from "@/components/ui";

export interface CreateEventFormData {
  title: string;
  description: string;
  category: string;
  location: string;
  startDate: string;
  endDate: string;
  isOnline: boolean;
  coverImage: string;
}

const EMPTY_FORM: CreateEventFormData = {
  title: "",
  description: "",
  category: "Conference",
  location: "",
  startDate: "",
  endDate: "",
  isOnline: false,
  coverImage: "",
};

export interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateEventFormData) => Promise<void>;
  isSubmitting?: boolean;
  serverError?: string | null;
}

export default function CreateEventModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  serverError = null,
}: CreateEventModalProps) {
  const [formData, setFormData] = useState<CreateEventFormData>(EMPTY_FORM);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setFormData(EMPTY_FORM);
      setLocalError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setLocalError("Event title is required");
      return;
    }
    if (
      formData.startDate &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      setLocalError("End date cannot be earlier than start date");
      return;
    }
    setLocalError(null);
    await onSubmit(formData);
  };

  const displayError = localError || serverError;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Host a New Tech Event"
      description="Fill in the event details to publish to the community."
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        {displayError && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
            {displayError}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Event Title *</label>
          <Input
            required
            placeholder="e.g., Global Rust & WebAssembly Summit 2026"
            value={formData.title}
            onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
              className="w-full bg-[#1e293b] border border-[#334155] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition"
            >
              <option value="Conference">Conference</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Meetup">Meetup</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>

          <div className="space-y-1.5 flex items-center pt-5">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-300">
              <input
                type="checkbox"
                checked={formData.isOnline}
                onChange={(e) => setFormData((p) => ({ ...p, isOnline: e.target.checked }))}
                className="rounded border-[#334155] bg-[#1e293b] text-blue-600 focus:ring-blue-500"
              />
              <span>Virtual / Online Event (Zoom/YouTube)</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Start Date &amp; Time</label>
            <Input
              type="datetime-local"
              value={formData.startDate}
              onChange={(e) => setFormData((p) => ({ ...p, startDate: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              End Date &amp; Time (Optional)
            </label>
            <Input
              type="datetime-local"
              value={formData.endDate}
              onChange={(e) => setFormData((p) => ({ ...p, endDate: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            {formData.isOnline
              ? "Online Platform / Meeting Link (Optional)"
              : "Physical Location / Venue"}
          </label>
          <Input
            placeholder={
              formData.isOnline
                ? "e.g., Zoom / Discord Live / YouTube Stream"
                : "e.g., San Francisco, CA or Tokyo Shibuya"
            }
            value={formData.location}
            onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Cover Image URL</label>
          <Input
            placeholder="https://images.unsplash.com/..."
            value={formData.coverImage}
            onChange={(e) => setFormData((p) => ({ ...p, coverImage: e.target.value }))}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Description</label>
          <textarea
            rows={3}
            placeholder="Describe agenda, keynote speakers, and what attendees will learn..."
            value={formData.description}
            onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
            className="w-full bg-[#1e293b] border border-[#334155] rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition resize-none"
          />
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#1f2937]">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="sm"
            loading={isSubmitting}
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Publishing..." : "Publish Event"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
