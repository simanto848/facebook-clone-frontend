"use client";

import React, { useState } from "react";
import {
  Shield,
  Lock,
  Eye,
  KeyRound,
  Smartphone,
  Check,
  AlertCircle,
  LogOut,
  Trash2,
  Download,
  Laptop,
  Globe,
} from "lucide-react";
import {
  PageHeader,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Switch,
  Select,
  Button,
  Badge,
  Input,
  PasswordStrength,
} from "@/components/ui";
import { PrivacyInteractionsCard } from "@/components/features/privacy/PrivacyInteractionsCard";
import { PrivacyPasswordCard } from "@/components/features/privacy/PrivacyPasswordCard";
import { PrivacySessionsCard } from "@/components/features/privacy/PrivacySessionsCard";

export default function PrivacySecurityPage() {
  const [activeTab, setActiveTab] = useState<"privacy" | "security">("privacy");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [sessions, setSessions] = useState([
    { id: "s1", device: "MacBook Pro (Chrome 122)", ip: "103.114.98.24", location: "Dhaka, Bangladesh · Active now", isCurrent: true, type: "desktop" },
    { id: "s2", device: "iPhone 15 Pro (Safari 17)", ip: "103.114.98.81", location: "Dhaka, Bangladesh · 2 hours ago", isCurrent: false, type: "mobile" },
    { id: "s3", device: "iPad Air (Chrome Mobile)", ip: "119.73.200.12", location: "Singapore · 3 days ago", isCurrent: false, type: "tablet" },
  ]);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  const handleRevokeSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setSessionNotice("Session logged out successfully.");
    setTimeout(() => setSessionNotice(null), 3000);
  };

  const handleRevokeAllOtherSessions = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    setSessionNotice("All other sessions logged out successfully.");
    setTimeout(() => setSessionNotice(null), 3000);
  };

  const handleExportSessions = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sessions, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `security_sessions_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setSessionNotice("Active login sessions audit log exported as JSON.");
    setTimeout(() => setSessionNotice(null), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;

    setPasswordSaved(true);
    setTimeout(() => {
      setPasswordSaved(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <PageHeader
          title="Privacy & Security Settings"
          description="Customize profile visibility, content permissions, and authentication controls."
          icon={<Shield size={24} className="text-blue-400" />}
          badge={<Badge variant="primary">Security Hub</Badge>}
        />

        {/* Layout Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Section Selector */}
          <div className="col-span-12 md:col-span-3 space-y-2">
            <Button
              variant={activeTab === "privacy" ? "primary" : "secondary"}
              fullWidth
              leftIcon={<Eye size={16} />}
              onClick={() => setActiveTab("privacy")}
              className="justify-start"
            >
              Privacy Controls
            </Button>

            <Button
              variant={activeTab === "security" ? "primary" : "secondary"}
              fullWidth
              leftIcon={<Lock size={16} />}
              onClick={() => setActiveTab("security")}
              className="justify-start"
            >
              Security & 2FA
            </Button>
          </div>

          {/* Active Section Content */}
          <div className="col-span-12 md:col-span-9 space-y-6">
            {activeTab === "privacy" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Profile Visibility & Access</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Switch
                      label="Private Profile"
                      description="When active, only accepted connections can see your posts and details."
                    />
                    <Switch
                      label="Show Online Active Status"
                      description="Allow friends and connections to see when you are currently online."
                    />
                    <Select
                      label="Who can send you connection requests?"
                      defaultValue="everyone"
                      options={[
                        { label: "Everyone", value: "everyone" },
                        { label: "Friends of Friends", value: "friends-of-friends" },
                        { label: "No One", value: "none" },
                      ]}
                    />
                  </CardContent>
                </Card>

                <PrivacyInteractionsCard />
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <PrivacyPasswordCard
                  currentPassword={currentPassword}
                  onCurrentPasswordChange={setCurrentPassword}
                  newPassword={newPassword}
                  onNewPasswordChange={setNewPassword}
                  confirmPassword={confirmPassword}
                  onConfirmPasswordChange={setConfirmPassword}
                  passwordSaved={passwordSaved}
                  onSubmit={handlePasswordSubmit}
                />

                <PrivacySessionsCard
                  sessions={sessions}
                  sessionNotice={sessionNotice}
                  onExportSessions={handleExportSessions}
                  onRevokeAllOther={handleRevokeAllOtherSessions}
                  onRevokeSession={handleRevokeSession}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
