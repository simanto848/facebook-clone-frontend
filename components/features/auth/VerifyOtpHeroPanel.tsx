"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

export function VerifyOtpHeroPanel() {
  return (
    <div className="hidden lg:flex w-1/2 flex-col justify-center px-20 bg-linear-to-br from-[#111827] to-[#1e293b]">
      <h1 className="text-6xl font-bold text-white">Verify Identity</h1>

      <p className="mt-6 max-w-md text-lg text-slate-400">
        We&apos;ve sent a verification code to your email. Enter the code below or click the link in your email to continue.
      </p>

      <div className="mt-12 flex items-center justify-center">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10">
          <ShieldCheck size={80} className="text-blue-400" />
        </div>
      </div>
    </div>
  );
}
