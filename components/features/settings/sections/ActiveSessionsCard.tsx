"use client";

import React from "react";
import { Laptop, LogOut, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";
import { ActiveSessionRow, type ActiveSessionItem } from "./ActiveSessionRow";

interface ActiveSessionsCardProps {
  sessions: ActiveSessionItem[];
  loggedOutOther: boolean;
  onLogOutSession: (id: string) => void;
  onLogOutAllOther: () => void;
}

export function ActiveSessionsCard({
  sessions,
  loggedOutOther,
  onLogOutSession,
  onLogOutAllOther,
}: ActiveSessionsCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-[#111827] border border-[#1f2937] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Laptop size={16} className="text-blue-400" />
            <span>Where You&apos;re Logged In</span>
          </h3>
          <p className="text-xs text-slate-400">
            Review devices that have recent or active sessions with your account.
          </p>
        </div>

        {sessions.some((s) => !s.current) && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onLogOutAllOther}
            leftIcon={<LogOut size={13} />}
            className="shrink-0 text-xs border border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
          >
            Log Out All Other Devices
          </Button>
        )}
      </div>

      {loggedOutOther && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 size={15} />
          <span>All other sessions have been logged out securely.</span>
        </div>
      )}

      <div className="space-y-2.5">
        {sessions.map((sess) => (
          <ActiveSessionRow
            key={sess.id}
            session={sess}
            onLogOut={onLogOutSession}
          />
        ))}
      </div>
    </div>
  );
}
