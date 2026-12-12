"use client";

import React from "react";
import { Button, Dialog, Input, PasswordStrength } from "@/components/ui";

export interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPassword: string;
  onCurrentPasswordChange: (val: string) => void;
  newPassword: string;
  onNewPasswordChange: (val: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (val: string) => void;
  errorMsg: string | null;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function ChangePasswordModal({
  isOpen,
  onClose,
  currentPassword,
  onCurrentPasswordChange,
  newPassword,
  onNewPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  errorMsg,
  loading,
  onSubmit,
}: ChangePasswordModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Change Password"
      description="Update your current password to maintain account security."
      size="md"
    >
      <form onSubmit={onSubmit} className="space-y-4 pt-2">
        <Input
          label="Current Password"
          type="password"
          placeholder="Enter current password..."
          value={currentPassword}
          onChange={(e) => onCurrentPasswordChange(e.target.value)}
          required
          className="bg-[#0f172a] border-[#1f2937]"
        />

        <PasswordStrength
          label="New Password"
          placeholder="Create strong password..."
          value={newPassword}
          onChange={(e) => onNewPasswordChange(e.target.value)}
        />

        <Input
          label="Confirm New Password"
          type="password"
          placeholder="Confirm new password..."
          value={confirmPassword}
          onChange={(e) => onConfirmPasswordChange(e.target.value)}
          required
          className="bg-[#0f172a] border-[#1f2937]"
        />

        {errorMsg && (
          <div className="p-2.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1f2937]">
          <Button
            variant="ghost"
            size="sm"
            type="button"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="submit"
            loading={loading}
          >
            Update Password
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
