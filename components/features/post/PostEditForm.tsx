"use client";

import React from "react";

interface PostEditFormProps {
  value: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function PostEditForm({
  value,
  onChange,
  onCancel,
  onSubmit,
}: PostEditFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-20 rounded-xl border border-[#1f2937] bg-[#0f172a] p-3 text-sm text-white outline-none resize-none"
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 rounded-lg border border-[#1f2937] text-xs font-semibold text-slate-400 hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white"
        >
          Save
        </button>
      </div>
    </form>
  );
}
