"use client";

import { LeftSidebarItems } from "@/lib/SidebarItems";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Sidebaritem } from "./SidebarItem";
import { usePostStore } from "@/store/postStore";
import { useAuthStore } from "@/store/authStore";
import { callService } from "@/services/callService";
import { User, LogIn, ChevronDown, ChevronUp, Pin, X, RotateCcw, Plus } from "lucide-react";
import { LeftSidebarUserCard } from "./LeftSidebarUserCard";
import { LeftSidebarGuestCard } from "./LeftSidebarGuestCard";
import { LeftSidebarShortcutForm } from "./LeftSidebarShortcutForm";

interface ShortcutItem {
  id: string;
  name: string;
  href: string;
  emoji: string;
}

const DEFAULT_SHORTCUTS: ShortcutItem[] = [
  { id: "sc-1", name: "Next.js Developers", href: "/groups", emoji: "⚡" },
  { id: "sc-2", name: "Saved Bookmarks", href: "/saved", emoji: "🔖" },
  { id: "sc-3", name: "Community Pages", href: "/pages", emoji: "📄" },
  { id: "sc-4", name: "Tech Marketplace", href: "/marketplace", emoji: "🛍️" },
];

const LeftSidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [shortcuts, setShortcuts] = useState<ShortcutItem[]>(DEFAULT_SHORTCUTS);
  const [isEditingShortcuts, setIsEditingShortcuts] = useState(false);
  const [isAddingShortcut, setIsAddingShortcut] = useState(false);
  const [newShortcutName, setNewShortcutName] = useState("");
  const [newShortcutHref, setNewShortcutHref] = useState("");
  const [newShortcutEmoji, setNewShortcutEmoji] = useState("📌");
  const connectionRequests = usePostStore((state) => state.connectionRequests);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user_pinned_shortcuts");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setShortcuts(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleAddCustomShortcut = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShortcutName.trim() || !newShortcutHref.trim()) return;
    const newShortcut: ShortcutItem = {
      id: `sc-custom-${Date.now()}`,
      name: newShortcutName.trim(),
      href: newShortcutHref.startsWith("/") ? newShortcutHref : `/${newShortcutHref}`,
      emoji: newShortcutEmoji || "📌",
    };
    const updated = [...shortcuts, newShortcut];
    setShortcuts(updated);
    setNewShortcutName("");
    setNewShortcutHref("");
    setNewShortcutEmoji("📌");
    setIsAddingShortcut(false);
    try {
      localStorage.setItem("user_pinned_shortcuts", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleApplyPreset = (preset: { name: string; href: string; emoji: string }) => {
    setNewShortcutName(preset.name);
    setNewShortcutHref(preset.href);
    setNewShortcutEmoji(preset.emoji);
  };

  const handleRemoveShortcut = (id: string) => {
    const updated = shortcuts.filter((s) => s.id !== id);
    setShortcuts(updated);
    try {
      localStorage.setItem("user_pinned_shortcuts", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetShortcuts = () => {
    setShortcuts(DEFAULT_SHORTCUTS);
    try {
      localStorage.removeItem("user_pinned_shortcuts");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!user) return;

    callService.pingActiveStatus().catch(() => {});

    const interval = setInterval(() => {
      callService.pingActiveStatus().catch(() => {});
    }, 45000);

    return () => clearInterval(interval);
  }, [user]);

  return (
    <aside className="w-72 min-h-screen bg-[#111827] border-r border-[#1f2937] p-5 flex flex-col justify-between">
      <div>
        {user ? (
          <LeftSidebarUserCard
            avatar={user.avatar}
            displayName={user.displayName}
            username={user.username}
          />
        ) : (
          <LeftSidebarGuestCard />
        )}

        {/* Navigation */}
        <nav className="space-y-1">
          {(isExpanded ? LeftSidebarItems : LeftSidebarItems.slice(0, 6)).map((item) => {
            const isConnections = item.label === "Connections";
            const badgeValue = isConnections ? connectionRequests.length : undefined;
            return (
              <Sidebaritem
                key={item.label}
                icon={item.icon}
                label={item.label}
                href={item.href}
                badge={badgeValue}
              />
            );
          })}

          {LeftSidebarItems.length > 6 && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-3 w-full p-3 rounded-2xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer text-sm font-semibold"
            >
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              <span>{isExpanded ? "See Less" : `See More (${LeftSidebarItems.length - 6})`}</span>
            </button>
          )}
        </nav>

        {/* Your Shortcuts Section */}
        {shortcuts.length > 0 && (
          <div className="mt-6 pt-5 border-t border-[#1f2937]/80 space-y-2">
            <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-400">
              <div className="flex items-center gap-1.5">
                <Pin size={12} className="text-blue-400 rotate-45" />
                <span className="uppercase tracking-wider text-[11px] font-bold">Your Shortcuts</span>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingShortcuts(!isEditingShortcuts)}
                className="text-[10px] text-blue-400 hover:text-blue-300 font-medium transition cursor-pointer"
              >
                {isEditingShortcuts ? "Done" : "Edit"}
              </button>
            </div>

            <div className="space-y-0.5">
              {shortcuts.map((shortcut) => (
                <div
                  key={shortcut.id}
                  className="group flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:bg-[#1f2937] hover:text-white transition text-xs"
                >
                  <Link href={shortcut.href} className="flex items-center gap-2.5 flex-1 min-w-0">
                    <span className="text-sm shrink-0">{shortcut.emoji}</span>
                    <span className="truncate font-medium">{shortcut.name}</span>
                  </Link>

                  {isEditingShortcuts && (
                    <button
                      type="button"
                      onClick={() => handleRemoveShortcut(shortcut.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 shrink-0 transition"
                      title="Remove shortcut"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ))}

              {isEditingShortcuts && (
                <div className="pt-2 space-y-2">
                  {!isAddingShortcut ? (
                    <button
                      type="button"
                      onClick={() => setIsAddingShortcut(true)}
                      className="flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-xl border border-dashed border-blue-500/40 text-blue-400 hover:bg-blue-500/10 text-xs font-semibold transition cursor-pointer"
                    >
                      <Plus size={13} />
                      <span>Add Shortcut</span>
                    </button>
                  ) : (
                    <LeftSidebarShortcutForm
                      emoji={newShortcutEmoji}
                      name={newShortcutName}
                      href={newShortcutHref}
                      onEmojiChange={setNewShortcutEmoji}
                      onNameChange={setNewShortcutName}
                      onHrefChange={setNewShortcutHref}
                      onApplyPreset={handleApplyPreset}
                      onCancel={() => setIsAddingShortcut(false)}
                      onSubmit={handleAddCustomShortcut}
                    />
                  )}

                  <button
                    type="button"
                    onClick={handleResetShortcuts}
                    className="inline-flex items-center justify-center gap-1 w-full text-center text-[10px] text-slate-500 hover:text-slate-300 pt-1 transition cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    <span>Reset to Defaults</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 text-[11px] text-slate-500 px-2">
        <span>© 2026 Facebook Clone · Privacy · Terms</span>
      </div>
    </aside>
  );
};

export default LeftSidebar;
