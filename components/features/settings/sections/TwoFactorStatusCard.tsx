"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";
import { TwoFactorBackupCodes } from "./TwoFactorBackupCodes";

interface TwoFactorStatusCardProps {
  enabled: boolean;
  backupCodes: string[];
  showBackupCodes: boolean;
  copiedCodes: boolean;
  onToggle2FA: () => void;
  onToggleShowCodes: () => void;
  onRegenerateCodes: () => void;
  onCopyAllCodes: () => void;
}

export function TwoFactorStatusCard({
  enabled,
  backupCodes,
  showBackupCodes,
  copiedCodes,
  onToggle2FA,
  onToggleShowCodes,
  onRegenerateCodes,
  onCopyAllCodes,
}: TwoFactorStatusCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-white">Two-Factor Authentication (2FA)</h3>
            {enabled && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck size={11} /> Enabled
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            Require an authentication code from your authenticator app when signing in from new devices.
          </p>
        </div>

        <Button
          variant={enabled ? "secondary" : "primary"}
          size="sm"
          type="button"
          onClick={onToggle2FA}
          className="shrink-0"
        >
          {enabled ? "Disable 2FA" : "Enable 2FA"}
        </Button>
      </div>

      {enabled && (
        <TwoFactorBackupCodes
          backupCodes={backupCodes}
          showCodes={showBackupCodes}
          copiedCodes={copiedCodes}
          onToggleShow={onToggleShowCodes}
          onRegenerate={onRegenerateCodes}
          onCopyAll={onCopyAllCodes}
        />
      )}
    </div>
  );
}
