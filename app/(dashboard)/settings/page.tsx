"use client";

import { useState } from "react";
import { Camera, Key, Copy, Trash2, Plus, Send, Monitor, Smartphone, Globe } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Select } from "@/components/ui/select";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { apiKeysData, teamMembersData, pendingInvitesData } from "@/lib/dummy-data";

export default function SettingsPage() {
  // Profile form state
  const [fullName, setFullName] = useState("Keerti Singh");
  const [bio, setBio] = useState("Founder at Kutxagency. Building InsightBoard.");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // Notifications state
  const [notifications, setNotifications] = useState({
    newSignup: true,
    weeklyDigest: true,
    revenueAlerts: false,
    securityAlerts: true,
    inAppAll: true,
  });
  const [notificationsSaving, setNotificationsSaving] = useState(false);
  const [notificationsError, setNotificationsError] = useState("");
  const [notificationsSuccess, setNotificationsSuccess] = useState(false);

  const [twoFactor, setTwoFactor] = useState(false);
  const [showRevokeDialog, setShowRevokeDialog] = useState(false);
  const [showGenerateKeyDialog, setShowGenerateKeyDialog] = useState(false);

  // Handle profile save
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileError("");
    setProfileSuccess(false);

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, bio }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save");
      }

      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : "Failed to save changes");
    } finally {
      setProfileSaving(false);
    }
  };

  // Handle password update
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("All fields are required");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    setPasswordSaving(true);

    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "password", currentPassword, newPassword }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update password");
      }

      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(false), 3000);
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Failed to update password");
    } finally {
      setPasswordSaving(false);
    }
  };

  // Handle save notifications
  const handleSaveNotifications = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotificationsSaving(true);
    setNotificationsError("");
    setNotificationsSuccess(false);

    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "notifications", ...notifications }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save preferences");
      }

      setNotificationsSuccess(true);
      setTimeout(() => setNotificationsSuccess(false), 3000);
    } catch (error) {
      setNotificationsError(error instanceof Error ? error.message : "Failed to save preferences");
    } finally {
      setNotificationsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-500">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="apikeys">API Keys</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Profile Information</h3>

            {/* Avatar Upload */}
            <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative">
                <Avatar name="Keerti Singh" size="lg" />
                <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-white hover:bg-indigo-600">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Profile Photo</p>
                <p className="text-xs text-slate-500">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>

            <form className="space-y-4 max-w-lg" onSubmit={handleSaveProfile}>
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" value="keerti@kutxagency.com" disabled className="mt-1.5" />
                <p className="mt-1 text-xs text-slate-400">Email cannot be changed</p>
              </div>
              <div>
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="mt-1.5 flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                />
              </div>
              {profileError && <p className="text-sm text-red-500">{profileError}</p>}
              {profileSuccess && <p className="text-sm text-green-500">Profile saved successfully!</p>}
              <Button type="submit" disabled={profileSaving}>
                {profileSaving ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="space-y-6">
            {/* Change Password */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">Change Password</h3>
              <form className="space-y-4 max-w-lg" onSubmit={handleUpdatePassword}>
                <div>
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}
                {passwordSuccess && <p className="text-sm text-green-500">Password updated successfully!</p>}
                <Button type="submit" disabled={passwordSaving}>
                  {passwordSaving ? "Updating..." : "Update Password"}
                </Button>
              </form>
            </div>

            {/* Two-Factor Authentication */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Two-Factor Authentication</h3>
                  <p className="mt-1 text-sm text-slate-500">Add an extra layer of security to your account</p>
                </div>
                <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
              </div>
            </div>

            {/* Active Sessions */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Active Sessions</h3>
              <div className="space-y-3 overflow-x-auto">
                {[
                  { device: "Chrome on Windows", location: "Mumbai, India", time: "Active now", icon: Monitor, current: true },
                  { device: "Safari on iPhone", location: "Delhi, India", time: "2 hours ago", icon: Smartphone, current: false },
                  { device: "Firefox on MacOS", location: "Bangalore, India", time: "3 days ago", icon: Globe, current: false },
                ].map((session) => (
                  <div key={session.device} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                        <session.icon className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-slate-900">{session.device}</p>
                          {session.current && <Badge variant="success">Current</Badge>}
                        </div>
                        <p className="text-xs text-slate-500">{session.location} &middot; {session.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="destructive" className="mt-4" type="button">
                Sign out all devices
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Notification Preferences</h3>
            <form onSubmit={handleSaveNotifications} className="space-y-6 max-w-lg">
              <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Email Notifications</h4>
              {[
                { key: "newSignup" as const, label: "New user signup", desc: "Get notified when a new user signs up" },
                { key: "weeklyDigest" as const, label: "Weekly digest", desc: "Receive a weekly summary of your metrics" },
                { key: "revenueAlerts" as const, label: "Revenue alerts", desc: "Get alerted on revenue milestones" },
                { key: "securityAlerts" as const, label: "Security alerts", desc: "Important security-related notifications" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <Switch
                    checked={notifications[item.key]}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                    }
                  />
                </div>
              ))}

              <div className="border-t border-slate-200 pt-6">
                <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">In-App Notifications</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">All notifications</p>
                    <p className="text-xs text-slate-500">Show all in-app notifications in the bell icon</p>
                  </div>
                  <Switch
                    checked={notifications.inAppAll}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, inAppAll: checked }))
                    }
                  />
                </div>
              </div>

              {notificationsError && <p className="text-sm text-red-500">{notificationsError}</p>}
              {notificationsSuccess && <p className="text-sm text-green-500">Preferences saved successfully!</p>}
              <Button type="submit" disabled={notificationsSaving}>
                {notificationsSaving ? "Saving..." : "Save Preferences"}
              </Button>
            </form>
          </div>
        </TabsContent>

        {/* API Keys Tab */}
        <TabsContent value="apikeys">
          <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-900">API Keys</h3>
              <Button onClick={() => setShowGenerateKeyDialog(true)} size="sm" className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Generate New Key
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 pr-4 text-left text-xs font-medium uppercase text-slate-500">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500">Key</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500">Created</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500">Last Used</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-500">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeysData.map((key) => (
                    <tr key={key.id} className="border-b border-slate-50">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <Key className="h-4 w-4 text-slate-400" />
                          <span className="text-sm font-medium text-slate-900">{key.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <code className="text-sm text-slate-600">{key.key}</code>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">{key.createdAt}</td>
                      <td className="px-4 py-3 text-sm text-slate-500">{key.lastUsed}</td>
                      <td className="px-4 py-3">
                        <Badge variant={key.isActive ? "success" : "destructive"}>
                          {key.isActive ? "Active" : "Revoked"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                            <Copy className="h-4 w-4" />
                          </button>
                          {key.isActive && (
                            <button
                              onClick={() => setShowRevokeDialog(true)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team">
          <div className="space-y-6">
            {/* Invite Member */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Invite Team Member</h3>
              <form className="flex flex-col gap-3 w-full sm:flex-row sm:max-w-2xl" onSubmit={(e) => e.preventDefault()}>
                <Input placeholder="email@example.com" type="email" className="flex-1 min-w-0" />
                <Select
                  value=""
                  onValueChange={() => {}}
                  options={[
                    { label: "Admin", value: "Admin" },
                    { label: "Member", value: "Member" },
                    { label: "Viewer", value: "Viewer" },
                  ]}
                  placeholder="Role"
                  className="w-full sm:w-40"
                />
                <Button type="submit" className="w-full sm:w-auto">
                  <Send className="mr-2 h-4 w-4" />
                  Send Invite
                </Button>
              </form>
            </div>

            {/* Current Members */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Team Members</h3>
              <div className="space-y-3">
                {teamMembersData.map((member) => (
                  <div key={member.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={member.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{member.name}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={member.role === "Admin" ? "default" : member.role === "Member" ? "secondary" : "outline"}>
                        {member.role}
                      </Badge>
                      <button className="text-sm text-slate-400 hover:text-red-500">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Invitations */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Pending Invitations</h3>
              {pendingInvitesData.length > 0 ? (
                <div className="space-y-3">
                  {pendingInvitesData.map((invite) => (
                    <div key={invite.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{invite.email}</p>
                        <p className="text-xs text-slate-500">Sent {invite.sentAt} &middot; Role: {invite.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">Resend</Button>
                        <button className="text-sm text-slate-400 hover:text-red-500">Cancel</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No pending invitations</p>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Revoke Key Dialog */}
      <Dialog open={showRevokeDialog} onOpenChange={setShowRevokeDialog}>
        <DialogHeader>
          <DialogTitle>Revoke API Key</DialogTitle>
          <DialogDescription>
            Are you sure you want to revoke this API key? Any applications using this key will stop working.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => setShowRevokeDialog(false)} className="w-full sm:w-auto">Cancel</Button>
          <Button variant="destructive" onClick={() => setShowRevokeDialog(false)} className="w-full sm:w-auto">Revoke Key</Button>
        </div>
      </Dialog>

      {/* Generate Key Dialog */}
      <Dialog open={showGenerateKeyDialog} onOpenChange={setShowGenerateKeyDialog}>
        <DialogHeader>
          <DialogTitle>Generate New API Key</DialogTitle>
          <DialogDescription>Enter a name for the new API key.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowGenerateKeyDialog(false); }}>
          <div>
            <Label htmlFor="keyName">Key Name</Label>
            <Input id="keyName" placeholder="e.g., Production API Key" className="mt-1.5" />
          </div>
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setShowGenerateKeyDialog(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button type="submit" className="w-full sm:w-auto">Generate Key</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
