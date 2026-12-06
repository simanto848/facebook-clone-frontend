import React, { useState, useEffect } from "react";
import { Dialog, Input, Select, Button } from "@/components/ui";

export interface CreatePageFormData {
  name: string;
  handle: string;
  category: string;
  website: string;
  avatarUrl: string;
  coverUrl: string;
  description: string;
}

export interface CreatePageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePageFormData) => Promise<void>;
  isSubmitting?: boolean;
  serverError?: string | null;
}

export default function CreatePageModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  serverError = null,
}: CreatePageModalProps) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [category, setCategory] = useState("Software & Technology");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [coverUrl, setCoverUrl] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setHandle("");
      setCategory("Software & Technology");
      setDescription("");
      setWebsite("");
      setAvatarUrl("");
      setCoverUrl("");
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSubmitting) return;
    await onSubmit({
      name: name.trim(),
      handle: handle.trim(),
      category,
      website: website.trim(),
      avatarUrl: avatarUrl.trim(),
      coverUrl: coverUrl.trim(),
      description: description.trim(),
    });
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Create Brand Page"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {serverError && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs">
            {serverError}
          </div>
        )}

        <Input
          label="Page Name"
          placeholder="e.g. NextJS Developers"
          value={name}
          onChange={(e) => {
            const val = e.target.value;
            setName(val);
            if (!handle || handle === name.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 30)) {
              setHandle(val.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 30));
            }
          }}
          required
        />

        <Input
          label="Page Handle / Username"
          placeholder="e.g. nextjs_developers"
          value={handle}
          onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
          helperText={handle ? `@${handle}` : "Unique URL identifier for your brand page"}
        />

        <Select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={[
            { label: "Software & Technology", value: "Software & Technology" },
            { label: "Design & Arts", value: "Design & Arts" },
            { label: "Community", value: "Community" },
            { label: "Business & Startup", value: "Business & Startup" },
            { label: "Education & Learning", value: "Education & Learning" },
          ]}
        />

        <Input
          label="Website (Optional)"
          placeholder="https://yourbrand.io"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Avatar URL (Optional)"
            placeholder="https://images.unsplash.com/..."
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
          />
          <Input
            label="Cover Image URL (Optional)"
            placeholder="https://images.unsplash.com/..."
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300 block">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="About this page..."
            className="w-full h-24 rounded-xl border border-[#374151] bg-[#1f2937] p-3 text-xs text-white outline-none resize-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {isSubmitting ? "Creating Page..." : "Create Page"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
