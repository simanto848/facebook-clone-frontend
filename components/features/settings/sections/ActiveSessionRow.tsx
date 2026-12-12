"use client";

import React from "react";
import { Globe, Laptop, Monitor, Smartphone } from "lucide-react";

export interface ActiveSessionItem {
  id: string;
  device: string;
  browser: string;
  location: string;
  time: string;
  type: string;
  current?: boolean;
}

export interface ActiveSessionRowProps {
  session: ActiveSessionItem;
  onLogOut: (id: string) => void;
}

export function ActiveSessionRow({ session: sess, onLogOut }: ActiveSessionRowProps) {
  return (
    <div className="p-3 rounded-xl bg-[#0f172a] border border-[#1f2937] flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="p-2 rounded-xl bg-[#111827] text-blue-400 shrink-0">
          {sess.type === "mobile" ? (
            <Smartphone size={16} />
          ) : sess.type === "desktop" ? (
            <Monitor size={16} />
          ) : (
            <Laptop size={16} />
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-white truncate">{sess.device}</span>
            {sess.current && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                This Device
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap">
            <span>{sess.browser}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Globe size={10} /> {sess.location}
            </span>
            <span>·</span>
            <span className={sess.current ? "text-emerald-400 font-medium" : "text-slate-500"}>
              {sess.time}
            </span>
          </div>
        </div>
      </div>

      {!sess.current && (
        <button
          type="button"
          onClick={() => onLogOut(sess.id)}
          className="text-xs text-rose-400 hover:text-rose-300 hover:underline shrink-0 px-2 py-1"
        >
          Log Out
        </button>
      )}
    </div>
  );
}
