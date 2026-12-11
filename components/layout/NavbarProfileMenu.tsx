"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  CircleUserRound,
  HelpCircle,
  LogOut,
  Settings,
  Shield,
  User,
} from "lucide-react";

export type PresenceStatus = "online" | "away" | "busy" | "invisible";

const STATUS_OPTIONS: { id: PresenceStatus; label: string; dot: string }[] = [
  { id: "online", label: "Online", dot: "bg-emerald-400" },
  { id: "away", label: "Away", dot: "bg-amber-400" },
  { id: "busy", label: "Do Not Disturb", dot: "bg-rose-400" },
  { id: "invisible", label: "Invisible", dot: "bg-slate-400" },
];

export interface NavbarProfileMenuProps {
  user: {
    displayName?: string;
    username?: string;
    email?: string;
  } | null;
  isOpen: boolean;
  onToggle: () => void;
  userStatus: PresenceStatus;
  onStatusChange: (status: PresenceStatus) => void;
  onLogout: () => Promise<void>;
}

export function NavbarProfileMenu({
  user,
  isOpen,
  onToggle,
  userStatus,
  onStatusChange,
  onLogout,
}: NavbarProfileMenuProps) {
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-xl bg-[#1f2937] hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-white transition"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3 transition ${
          isOpen ? "bg-blue-600/25" : "bg-[#1f2937] hover:bg-[#2a3447]"
        }`}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-r from-[#7aa2ff] to-[#ffb088]">
          <CircleUserRound size={20} className="text-white" />
        </div>
        <div className="hidden text-left lg:block">
          <p className="text-sm font-medium text-white">{user.displayName || user.username}</p>
          <p
            className={`text-xs flex items-center gap-1 ${
              userStatus === "online"
                ? "text-emerald-400"
                : userStatus === "away"
                ? "text-amber-400"
                : userStatus === "busy"
                ? "text-rose-400"
                : "text-slate-400"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                userStatus === "online"
                  ? "bg-emerald-400"
                  : userStatus === "away"
                  ? "bg-amber-400"
                  : userStatus === "busy"
                  ? "bg-rose-400"
                  : "bg-slate-400"
              }`}
            />
            <span className="capitalize">{userStatus === "busy" ? "Busy" : userStatus}</span>
          </p>
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl shadow-black/40 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* User Info & Status Selector */}
          <div className="border-b border-[#1f2937] p-4 space-y-3">
            <div>
              <p className="font-semibold text-white">{user.displayName || user.username}</p>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>

            <div className="pt-2 border-t border-[#1f2937]/60">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1.5">
                Set Presence Status
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {STATUS_OPTIONS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onStatusChange(st.id)}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs transition cursor-pointer border ${
                      userStatus === st.id
                        ? "bg-slate-800 border-blue-500/50 text-white font-medium"
                        : "bg-[#181f2f]/60 hover:bg-slate-800 border-transparent text-slate-400"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${st.dot} shrink-0`} />
                    <span className="truncate text-[11px]">{st.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="p-2">
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-[#1f2937]"
            >
              <User size={18} />
              My Profile
            </Link>

            <Link
              href="/saved"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-[#1f2937]"
            >
              <Bookmark size={18} />
              Saved Posts
            </Link>

            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-[#1f2937]"
            >
              <Settings size={18} />
              Settings
            </Link>

            <Link
              href="/privacy"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-[#1f2937]"
            >
              <Shield size={18} />
              Privacy & Security
            </Link>

            <Link
              href="/support"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-[#1f2937]"
            >
              <HelpCircle size={18} />
              Help & Support
            </Link>

            <hr className="my-2 border-[#1f2937]" />

            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-red-400 transition hover:bg-red-500/10 cursor-pointer"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
