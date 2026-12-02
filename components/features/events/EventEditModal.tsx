import React, { useState, useEffect } from "react";
import { Dialog, Button } from "@/components/ui";

export interface EventEditFormData {
  title: string;
  description: string;
  location: string;
  startTime: string;
  coverUrl: string;
}

export interface EventEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: EventEditFormData;
  onSave: (data: EventEditFormData) => void | Promise<void>;
  saving?: boolean;
}

export default function EventEditModal({
  isOpen,
  onClose,
  initialData,
  onSave,
  saving = false,
}: EventEditModalProps) {
  const [form, setForm] = useState<EventEditFormData>(initialData);

  useEffect(() => {
    if (isOpen) {
      setForm(initialData);
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || saving) return;
    await onSave(form);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Event Details"
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Event Title</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0f172a] border border-[#1f2937] text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Location / Venue</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0f172a] border border-[#1f2937] text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Date & Time</label>
          <input
            type="datetime-local"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0f172a] border border-[#1f2937] text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Cover Image URL</label>
          <input
            type="url"
            value={form.coverUrl}
            onChange={(e) => setForm({ ...form, coverUrl: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0f172a] border border-[#1f2937] text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0f172a] border border-[#1f2937] text-white focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1f2937]">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={!form.title.trim() || saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
