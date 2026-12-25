"use client";

import React from "react";
import { CheckSquare, Download, Check, FileSpreadsheet, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui";

interface SavedHeaderActionsProps {
  savedCount: number;
  isBatchMode: boolean;
  copiedExport: boolean;
  onToggleBatchMode: () => void;
  onExportJson: () => void;
  onExportCsv: () => void;
  onClearAll: () => void;
}

export function SavedHeaderActions({
  savedCount,
  isBatchMode,
  copiedExport,
  onToggleBatchMode,
  onExportJson,
  onExportCsv,
  onClearAll,
}: SavedHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="warning">{savedCount} Saved</Badge>
      {savedCount > 0 && (
        <>
          <button
            type="button"
            onClick={onToggleBatchMode}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
              isBatchMode
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
            }`}
            title="Toggle batch selection"
          >
            <CheckSquare size={13} />
            <span>{isBatchMode ? "Exit Select" : "Select"}</span>
          </button>
          <button
            type="button"
            onClick={onExportJson}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            title="Export bookmarks as JSON"
          >
            {copiedExport ? <Check size={13} className="text-emerald-400" /> : <Download size={13} />}
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={onExportCsv}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            title="Export bookmarks as CSV spreadsheet"
          >
            <FileSpreadsheet size={13} className="text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition cursor-pointer"
            title="Clear all saved bookmarks"
          >
            <Trash2 size={13} />
            <span>Clear All</span>
          </button>
        </>
      )}
    </div>
  );
}
