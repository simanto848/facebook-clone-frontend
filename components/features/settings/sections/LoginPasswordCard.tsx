"use client";

import React from "react";
import { Button } from "@/components/ui";

interface LoginPasswordCardProps {
  onChangePassword: () => void;
}

export function LoginPasswordCard({ onChangePassword }: LoginPasswordCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-white">Login Password</h3>
        <p className="text-xs text-slate-400">
          Ensure your account is using a long, random password to stay secure.
        </p>
        <p className="text-[11px] text-slate-500">Last changed: Recently</p>
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={onChangePassword}
        className="shrink-0 border border-[#1f2937] text-white"
      >
        Change Password
      </Button>
    </div>
  );
}
