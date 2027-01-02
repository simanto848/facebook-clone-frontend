"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface VerifyOtpAlertsProps {
  errorMsg: string | null;
  successMsg: string | null;
  isAutoVerifying: boolean;
}

export function VerifyOtpAlerts({
  errorMsg,
  successMsg,
  isAutoVerifying,
}: VerifyOtpAlertsProps) {
  return (
    <>
      {errorMsg && (
        <div className="mt-6 p-4 text-sm text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="mt-6 p-4 text-sm text-green-400 bg-green-950/30 border border-green-500/30 rounded-xl">
          {successMsg}
        </div>
      )}

      {isAutoVerifying && (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="animate-spin text-blue-500" size={32} />
          <p>Verifying link automatically...</p>
        </div>
      )}
    </>
  );
}
