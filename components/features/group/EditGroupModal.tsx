import React, { useState, useEffect } from "react";
import { Dialog, Input, Button } from "@/components/ui";

export interface EditGroupFormData {
  name: string;
  description: string;
  privacy: "PUBLIC" | "PRIVATE";
  coverUrl: string;
}

export interface EditGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: EditGroupFormData;
  onSave: (data: EditGroupFormData) => void | Promise<void>;
  isSaving?: boolean;
}

export default function EditGroupModal({
  isOpen,
  onClose,
  initialData,
  onSave,
  isSaving = false,
}: EditGroupModalProps) {
  const [name, setName] = useState(initialData.name);
  const [description, setDescription] = useState(initialData.description);
  const [privacy, setPrivacy] = useState<"PUBLIC" | "PRIVATE">(initialData.privacy);
  const [coverUrl, setCoverUrl] = useState(initialData.coverUrl);

  useEffect(() => {
    if (isOpen) {
      setName(initialData.name);
      setDescription(initialData.description);
      setPrivacy(initialData.privacy);
      setCoverUrl(initialData.coverUrl);
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSaving) return;
    onSave({
      name: name.trim(),
      description: description.trim(),
      privacy,
      coverUrl: coverUrl.trim(),
    });
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Group Settings"
      description="Update community group details and privacy."
    >
      <form onSubmit={handleSubmit} className="space-y-4 mt-2">
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Group Name
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Group Name"
            required
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Privacy Setting
          </label>
          <select
            value={privacy}
            onChange={(e) => setPrivacy(e.target.value as "PUBLIC" | "PRIVATE")}
            className="w-full rounded-xl bg-[#0f172a] border border-[#1f2937] px-3 py-2 text-xs text-white focus:outline-hidden focus:border-blue-500"
          >
            <option value="PUBLIC">
              Public - Anyone can see who is in the group and what they post
            </option>
            <option value="PRIVATE">
              Private - Only members can see who is in the group and what they post
            </option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Cover Image URL
          </label>
          <Input
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
            placeholder="https://example.com/cover.jpg"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this group about?"
            rows={3}
            className="w-full rounded-xl bg-[#0f172a] border border-[#1f2937] px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2 border-t border-[#1f2937]">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSaving}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
