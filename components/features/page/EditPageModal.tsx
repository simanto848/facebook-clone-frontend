import React, { useState, useEffect } from "react";
import { Dialog, Input, Button } from "@/components/ui";

export interface EditPageFormData {
  name: string;
  category: string;
  description: string;
  website: string;
}

export interface EditPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: EditPageFormData;
  onSave: (data: EditPageFormData) => void | Promise<void>;
  isSaving?: boolean;
}

export default function EditPageModal({
  isOpen,
  onClose,
  initialData,
  onSave,
  isSaving = false,
}: EditPageModalProps) {
  const [name, setName] = useState(initialData.name);
  const [category, setCategory] = useState(initialData.category);
  const [description, setDescription] = useState(initialData.description);
  const [website, setWebsite] = useState(initialData.website);

  useEffect(() => {
    if (isOpen) {
      setName(initialData.name);
      setCategory(initialData.category);
      setDescription(initialData.description);
      setWebsite(initialData.website);
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSaving) return;
    onSave({
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      website: website.trim(),
    });
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Page Information"
      description="Update your brand page profile details and links."
    >
      <form onSubmit={handleSubmit} className="space-y-4 mt-2">
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Page Name
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Page Name"
            required
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Category
          </label>
          <Input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Technology, Community, Media"
            required
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="About this page..."
            rows={3}
            className="w-full rounded-xl bg-[#0f172a] border border-[#1f2937] px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-1">
            Website URL
          </label>
          <Input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://example.com"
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
