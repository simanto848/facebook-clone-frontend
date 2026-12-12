"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { Switch } from "@/components/ui";

export interface UnrecognizedLoginAlertsCardProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function UnrecognizedLoginAlertsCard({
  checked,
  onChange,
}: UnrecognizedLoginAlertsCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] space-y-3">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
            <ShieldAlert size={14} className="text-amber-400" />
            <span>Unrecognized Login Alerts</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Receive instant security notifications if someone logs in from an unknown device or location.
          </p>
        </div>
        <Switch checked={checked} onChange={(e) => onChange(e.target.checked)} />
      </div>
    </div>
  );
}
