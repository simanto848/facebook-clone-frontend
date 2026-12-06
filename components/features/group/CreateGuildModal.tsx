import React, { useState, useEffect } from "react";
import { Dialog, Input, Select, Button } from "@/components/ui";

export interface CreateGuildFormData {
  name: string;
  category: string;
  description: string;
  avatar: string;
  cover: string;
  privacy: "PUBLIC" | "PRIVATE";
}

export interface CreateGuildModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateGuildFormData) => Promise<void>;
  isSubmitting?: boolean;
  serverError?: string | null;
}

export default function CreateGuildModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  serverError = null,
}: CreateGuildModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Design");
  const [description, setDescription] = useState("");
  const [avatar, setAvatar] = useState("");
  const [cover, setCover] = useState("");
  const [privacy, setPrivacy] = useState<"PUBLIC" | "PRIVATE">("PUBLIC");
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setCategory("Design");
      setDescription("");
      setAvatar("");
      setCover("");
      setPrivacy("PUBLIC");
      setLocalError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setLocalError("Guild name is required");
      return;
    }
    setLocalError(null);
    await onSubmit({
      name: name.trim(),
      category,
      description,
      avatar,
      cover,
      privacy,
    });
  };

  const displayError = localError || serverError;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Guild"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {displayError && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
            {displayError}
          </div>
        )}

        <Input
          label="Guild Name *"
          placeholder="e.g. Rust & WASM Developers"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { label: "Design", value: "Design" },
              { label: "Systems", value: "Systems" },
              { label: "Photography", value: "Photography" },
              { label: "Gaming", value: "Gaming" },
              { label: "Development", value: "Development" },
            ]}
          />

          <Select
            label="Privacy"
            value={privacy}
            onChange={(e) => setPrivacy(e.target.value as "PUBLIC" | "PRIVATE")}
            options={[
              { label: "Public (Anyone can see)", value: "PUBLIC" },
              { label: "Private (Members only)", value: "PRIVATE" },
            ]}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Avatar URL"
            placeholder="https://images.unsplash.com/..."
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
          />
          <Input
            label="Cover URL"
            placeholder="https://images.unsplash.com/..."
            value={cover}
            onChange={(e) => setCover(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300 block">Description</label>
          <textarea
            placeholder="What is this guild about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-24 rounded-xl border border-[#374151] bg-[#1f2937] p-3 text-xs text-white outline-none resize-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            Start Guild
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
