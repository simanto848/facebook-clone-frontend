"use client";

import React from "react";
import { CheckCircle2, QrCode } from "lucide-react";
import { Button, Dialog, Input } from "@/components/ui";

export interface TwoFactorSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  twoFactorSuccess: boolean;
  twoFactorError: string | null;
  twoFactorCode: string;
  onCodeChange: (code: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function TwoFactorSetupModal({
  isOpen,
  onClose,
  twoFactorSuccess,
  twoFactorError,
  twoFactorCode,
  onCodeChange,
  onSubmit,
}: TwoFactorSetupModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Set Up Two-Factor Authentication"
      description="Scan the QR code with an authenticator app (Google Authenticator, Authy, or 1Password) and enter the 6-digit code."
      size="md"
    >
      <div className="space-y-4 pt-2">
        {twoFactorSuccess ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>Two-Factor Authentication has been successfully enabled!</span>
          </div>
        ) : (
          <>
            {/* Simulated QR Code & Key */}
            <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#0f172a] border border-[#1f2937] text-center space-y-2">
              <div className="p-3 bg-white rounded-xl shadow-md">
                <QrCode size={120} className="text-slate-900" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-slate-400">Can&apos;t scan? Use manual setup key:</span>
                <div className="font-mono text-xs text-blue-400 bg-[#111827] px-2.5 py-1 rounded-md border border-[#1f2937] select-all">
                  FBCL-SEC-9842-AUTHENTICATOR
                </div>
              </div>
            </div>

            {twoFactorError && (
              <div className="p-2.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs">
                {twoFactorError}
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Enter 6-Digit Authentication Code
                </label>
                <Input
                  type="text"
                  maxLength={6}
                  placeholder="e.g. 492019"
                  value={twoFactorCode}
                  onChange={(e) => onCodeChange(e.target.value.replace(/\D/g, ""))}
                  className="bg-[#0f172a] border-[#1f2937] text-center font-mono tracking-widest text-base"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1f2937]">
                <Button variant="ghost" type="button" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={twoFactorCode.length < 6}>
                  Verify & Enable
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </Dialog>
  );
}
