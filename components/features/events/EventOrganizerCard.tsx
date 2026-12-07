"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { Avatar, Badge, Button, Card, CardContent } from "@/components/ui";

export interface EventOrganizer {
  id?: string;
  name?: string;
  username?: string;
  avatar?: string;
  avatarUrl?: string;
  bio?: string;
}

export interface EventOrganizerCardProps {
  creator: EventOrganizer;
  onMessageHost: (target: { id: string; name: string; avatar: string }) => void;
}

export function EventOrganizerCard({ creator, onMessageHost }: EventOrganizerCardProps) {
  const displayName = creator.name || creator.username || "Event Organizer";

  return (
    <Card className="border-[#1f2937] bg-[#111827]/80">
      <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar
            src={creator.avatar || creator.avatarUrl}
            name={creator.name || "Organizer"}
            size="lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-base">
                {displayName}
              </h3>
              <Badge variant="primary" size="sm" className="text-[10px]">
                Host
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {creator.bio || "Event host and community coordinator"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {creator.id && (
            <Link href={`/profile/${creator.id}`}>
              <Button variant="ghost" size="sm" className="border border-[#1f2937] text-xs">
                View Profile
              </Button>
            </Link>
          )}
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<MessageSquare size={14} />}
            onClick={() =>
              onMessageHost({
                id: creator.id || "organizer",
                name: creator.name || "Organizer",
                avatar: creator.avatar || "",
              })
            }
            className="text-xs text-blue-400 hover:text-white"
          >
            Message Host
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
