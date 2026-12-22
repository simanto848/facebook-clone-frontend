"use client";

import React from "react";
import { KeyRound, RefreshCw, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui";

interface TwoFactorBackupCodesProps {
  backupCodes: string[];
  showCodes: boolean;
  copiedCodes: boolean;
  onToggleShow: () => void;
  onRegenerate: () => void;
  onCopyAll: () => void;
}

export function TwoFactorBackupCodes({
  backupCodes,
  showCodes,
  copiedCodes,
  onToggleShow,
  onRegenerate,
  onCopyAll,
}: TwoFactorBackupCodesProps) {
  return (
    <div className="pt-3 border-t border-[#1f2937] space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <KeyRound size={14} className="text-blue-400" />
          <span>Backup Recovery Codes</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleShow}
            className="text-xs text-blue-400 hover:underline cursor-pointer"
          >
            {showCodes ? "Hide Codes" : "Reveal Codes"}
          </button>
        </div>
      </div>

      {showCodes ? (
        <div className="p-3.5 rounded-xl bg-[#0f172a] border border-[#1f2937] space-y-3">
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Store these single-use recovery codes in a safe place. If you lose access to your authenticator device, each code can be used once to access your account.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs text-white">
            {backupCodes.map((code, idx) => (
              <div
                key={idx}
                className="px-2.5 py-1.5 rounded-lg bg-[#111827] border border-[#1f2937] text-center select-all"
              >
                {code}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RefreshCw size={12} />}
              onClick={onRegenerate}
              className="text-xs text-slate-400 hover:text-white"
            >
              Regenerate
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={copiedCodes ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              onClick={onCopyAll}
              className="text-xs"
            >
              {copiedCodes ? "Codes Copied!" : "Copy All Codes"}
            </Button>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-slate-500">
          Backup recovery codes are generated and ready. Reveal them to copy or download.
        </p>
      )}
    </div>
  );
}
