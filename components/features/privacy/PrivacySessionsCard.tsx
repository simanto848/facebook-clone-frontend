"use client";

import React from "react";
import { Smartphone, Laptop, Download, LogOut, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from "@/components/ui";

export interface PrivacySessionItem {
  id: string;
  device: string;
  ip: string;
  location: string;
  type: string;
  isCurrent?: boolean;
}

interface PrivacySessionsCardProps {
  sessions: PrivacySessionItem[];
  sessionNotice: string | null;
  onExportSessions: () => void;
  onRevokeAllOther: () => void;
  onRevokeSession: (id: string) => void;
}

export function PrivacySessionsCard({
  sessions,
  sessionNotice,
  onExportSessions,
  onRevokeAllOther,
  onRevokeSession,
}: PrivacySessionsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Smartphone size={18} className="text-purple-400" />
          Active Login Sessions ({sessions.length})
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-xs text-slate-300 hover:text-white"
            leftIcon={<Download size={13} />}
            onClick={onExportSessions}
          >
            Export Log
          </Button>
          {sessions.some((s) => !s.isCurrent) && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-rose-400 hover:text-rose-300"
              leftIcon={<LogOut size={13} />}
              onClick={onRevokeAllOther}
            >
              Log Out Other Sessions
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {sessionNotice && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
            <Check size={14} />
            <span>{sessionNotice}</span>
          </div>
        )}
        {sessions.map((session) => (
          <div
            key={session.id}
            className="flex justify-between items-center bg-[#0b0f19]/60 p-3.5 rounded-xl border border-[#1f2937]"
          >
            <div className="flex items-center gap-3">
              {session.type === "desktop" ? (
                <Laptop
                  size={18}
                  className={session.isCurrent ? "text-emerald-400" : "text-slate-400"}
                />
              ) : (
                <Smartphone
                  size={18}
                  className={session.isCurrent ? "text-emerald-400" : "text-slate-400"}
                />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-white">{session.device}</p>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700/60 font-mono">
                    {session.ip}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">{session.location}</p>
              </div>
            </div>
            {session.isCurrent ? (
              <Badge variant="success">Current</Badge>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="text-red-400 hover:text-red-300 text-xs"
                onClick={() => onRevokeSession(session.id)}
              >
                Log Out
              </Button>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
