import React from "react";
import Link from "next/link";
import { Users, Check, ArrowRight, List, LayoutGrid } from "lucide-react";
import { Card, Avatar, Button, EmptyState } from "@/components/ui";

export interface ExploreGroupsTabProps {
  searchQuery: string;
  matchedGroups: any[];
  joinedGroupIds: Set<string>;
  actionLoading: string | null;
  entityLayout: "list" | "grid";
  onEntityLayoutChange: (layout: "list" | "grid") => void;
  onToggleGroupJoin: (groupId: string) => void;
}

export default function ExploreGroupsTab({
  searchQuery,
  matchedGroups,
  joinedGroupIds,
  actionLoading,
  entityLayout,
  onEntityLayoutChange,
  onToggleGroupJoin,
}: ExploreGroupsTabProps) {
  if (!searchQuery.trim()) {
    return (
      <div className="py-8 text-center space-y-4 rounded-2xl border border-[#1f2937] bg-[#111827]/40 p-6">
        <h3 className="text-sm font-bold text-white">Explore Community Groups</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Browse all active tech groups, discussions, and specialized engineering rooms.
        </p>
        <Link href="/groups" className="inline-block">
          <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
            Go to Groups Hub
          </Button>
        </Link>
      </div>
    );
  }

  if (matchedGroups.length === 0) {
    return (
      <EmptyState
        icon={<Users size={36} className="text-slate-400" />}
        title="No groups found"
        description={`No groups matched your search for "${searchQuery}".`}
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs text-slate-400">
          Found <strong className="text-blue-400">{matchedGroups.length}</strong> matching{" "}
          {matchedGroups.length === 1 ? "group" : "groups"}
        </span>
        <div className="flex items-center rounded-lg bg-[#111827] p-0.5 border border-[#1f2937]">
          <button
            type="button"
            onClick={() => onEntityLayoutChange("list")}
            className={`p-1 rounded-md transition cursor-pointer ${
              entityLayout === "list"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="Compact List View"
          >
            <List size={13} />
          </button>
          <button
            type="button"
            onClick={() => onEntityLayoutChange("grid")}
            className={`p-1 rounded-md transition cursor-pointer ${
              entityLayout === "grid"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="Expanded Grid Cards View"
          >
            <LayoutGrid size={13} />
          </button>
        </div>
      </div>

      {entityLayout === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {matchedGroups.map((g) => {
            const isJoined = joinedGroupIds.has(g.id);
            return (
              <Card
                key={g.id}
                hover
                className="overflow-hidden flex flex-col text-center border-[#1f2937]"
              >
                <div className="h-16 bg-gradient-to-r from-emerald-600/30 via-teal-600/30 to-blue-600/30 relative" />
                <div className="px-4 pb-4 pt-0 -mt-8 flex flex-col items-center flex-1 justify-between">
                  <Link href={`/groups/${g.id}`} className="group flex flex-col items-center">
                    <div className="p-1 rounded-2xl bg-[#111827] ring-2 ring-[#1f2937] group-hover:ring-emerald-500 transition">
                      <Avatar src={g.coverImage || g.avatar} name={g.name} size="lg" />
                    </div>
                    <h4 className="text-xs font-bold text-white mt-2 group-hover:text-emerald-400 transition truncate max-w-[160px]">
                      {g.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate max-w-[140px]">
                      {g.category || "Community"}
                    </p>
                  </Link>
                  <div className="flex gap-2 w-full mt-4 pt-3 border-t border-[#1f2937]/60">
                    <Button
                      size="sm"
                      variant={isJoined ? "secondary" : "primary"}
                      loading={actionLoading === `group-${g.id}`}
                      leftIcon={isJoined ? <Check size={12} /> : <Users size={12} />}
                      onClick={() => onToggleGroupJoin(g.id)}
                      className="flex-1 text-xs"
                    >
                      {isJoined ? "Joined" : "Join"}
                    </Button>
                    <Link href={`/groups/${g.id}`}>
                      <Button size="sm" variant="ghost" className="px-3 border border-[#1f2937] text-xs">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedGroups.map((g) => {
            const isJoined = joinedGroupIds.has(g.id);
            return (
              <Card key={g.id} hover className="p-4 flex items-center justify-between gap-3">
                <Link
                  href={`/groups/${g.id}`}
                  className="flex items-center gap-3 min-w-0 cursor-pointer"
                >
                  <Avatar src={g.coverImage || g.avatar} name={g.name} size="md" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate hover:underline">
                      {g.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate">
                      {g.category || "Community"}
                    </p>
                  </div>
                </Link>
                <div className="flex gap-1.5 shrink-0 items-center">
                  <Button
                    size="sm"
                    variant={isJoined ? "secondary" : "primary"}
                    loading={actionLoading === `group-${g.id}`}
                    leftIcon={isJoined ? <Check size={12} /> : <Users size={12} />}
                    onClick={() => onToggleGroupJoin(g.id)}
                  >
                    {isJoined ? "Joined" : "Join"}
                  </Button>
                  <Link href={`/groups/${g.id}`}>
                    <Button size="sm" variant="ghost">
                      View
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
