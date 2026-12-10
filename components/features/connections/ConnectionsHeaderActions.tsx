"use client";

import React from "react";
import { Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui";

export interface ConnectionsHeaderActionsProps {
  hasConnections: boolean;
  loading: boolean;
  refreshing: boolean;
  onExport: () => void;
  onRefresh: () => void;
}

export function ConnectionsHeaderActions({
  hasConnections,
  loading,
  refreshing,
  onExport,
  onRefresh,
}: ConnectionsHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {hasConnections && (
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Download size={14} />}
          onClick={onExport}
          className="border border-[#1f2937] text-slate-300 hover:text-white"
        >
          Export
        </Button>
      )}
      <Button
        variant="secondary"
        size="sm"
        leftIcon={<RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />}
        onClick={onRefresh}
        disabled={loading || refreshing}
      >
        Refresh
      </Button>
    </div>
  );
}
