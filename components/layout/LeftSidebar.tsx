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
import { LeftSidebarShortcutsSection, type ShortcutItem } from "./LeftSidebarShortcutsSection";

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
        <LeftSidebarShortcutsSection
          shortcuts={shortcuts}
          isEditing={isEditingShortcuts}
          isAdding={isAddingShortcut}
          newEmoji={newShortcutEmoji}
          newName={newShortcutName}
          newHref={newShortcutHref}
          onToggleEdit={() => setIsEditingShortcuts(!isEditingShortcuts)}
          onStartAdding={() => setIsAddingShortcut(true)}
          onCancelAdding={() => setIsAddingShortcut(false)}
          onRemoveShortcut={handleRemoveShortcut}
          onResetShortcuts={handleResetShortcuts}
          onNewEmojiChange={setNewShortcutEmoji}
          onNewNameChange={setNewShortcutName}
          onNewHrefChange={setNewShortcutHref}
          onApplyPreset={handleApplyPreset}
          onSubmitNewShortcut={handleAddCustomShortcut}
        />
      </div>

      <div className="pt-4 text-[11px] text-slate-500 px-2">
        <span>© 2026 Facebook Clone · Privacy · Terms</span>
      </div>
    </aside>
  );
};

export default LeftSidebar;
