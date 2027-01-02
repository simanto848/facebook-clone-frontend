"use client";

import React from "react";
import { KeyRound, Check } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Input,
  PasswordStrength,
  Button,
} from "@/components/ui";

interface PrivacyPasswordCardProps {
  currentPassword: string;
  onCurrentPasswordChange: (value: string) => void;
  newPassword: string;
  onNewPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  passwordSaved: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function PrivacyPasswordCard({
  currentPassword,
  onCurrentPasswordChange,
  newPassword,
  onNewPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  passwordSaved,
  onSubmit,
}: PrivacyPasswordCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <KeyRound size={18} className="text-blue-400" />
          Update Password
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            placeholder="••••••••"
            value={currentPassword}
            onChange={(e) => onCurrentPasswordChange(e.target.value)}
            required
          />

          <PasswordStrength
            label="New Password"
            value={newPassword}
            onChange={(e) => onNewPasswordChange(e.target.value)}
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => onConfirmPasswordChange(e.target.value)}
            required
          />

          <div className="flex items-center justify-between pt-2">
            {passwordSaved && (
              <div className="flex items-center gap-2 text-green-400 text-xs font-bold">
                <Check size={16} />
                <span>Password updated successfully!</span>
              </div>
            )}
            <Button variant="primary" type="submit">
              Save Password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
