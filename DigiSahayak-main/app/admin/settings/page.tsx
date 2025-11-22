"use client";

import { useState } from "react";
import { Settings, Lock, Bell, Users, Shield, LogOut } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "DigiSahayak",
    siteUrl: "https://digisahayak.com",
    maintenanceMode: false,
    emailNotifications: true,
    backupFrequency: "weekly",
    maxUploadSize: 10,
    sessionTimeout: 30,
  });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSettingChange = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
    setSuccessMessage("Settings saved successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match!");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters long!");
      return;
    }

    setSuccessMessage("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Admin Settings</h1>
        <p className="text-gray-600 mt-1">Manage system configuration and preferences</p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
          {successMessage}
        </div>
      )}

      {/* Settings Tabs */}
      <div className="space-y-6">
        {/* General Settings */}
        <SettingsSection title="General Settings" icon={Settings}>
          <div className="space-y-4">
            <SettingInput
              label="Site Name"
              value={settings.siteName}
              onChange={(value) => handleSettingChange("siteName", value)}
            />
            <SettingInput
              label="Site URL"
              value={settings.siteUrl}
              onChange={(value) => handleSettingChange("siteUrl", value)}
            />
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800">Maintenance Mode</p>
                <p className="text-sm text-gray-600">Disable the site for maintenance</p>
              </div>
              <input
                type="checkbox"
                title="Toggle maintenance mode"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange("maintenanceMode", e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded"
              />
            </div>
          </div>
        </SettingsSection>

        {/* Notification Settings */}
        <SettingsSection title="Notification Settings" icon={Bell}>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800">Email Notifications</p>
                <p className="text-sm text-gray-600">Receive email updates about system events</p>
              </div>
              <input
                type="checkbox"
                title="Toggle email notifications"
                checked={settings.emailNotifications}
                onChange={(e) => handleSettingChange("emailNotifications", e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Backup Frequency
              </label>
              <select
                title="Select backup frequency"
                value={settings.backupFrequency}
                onChange={(e) => handleSettingChange("backupFrequency", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
        </SettingsSection>

        {/* Security Settings */}
        <SettingsSection title="Security Settings" icon={Shield}>
          <div className="space-y-4">
            <div>
              <label htmlFor="maxUpload" className="block text-sm font-medium text-gray-700 mb-2">
                Max Upload Size (MB)
              </label>
              <input
                id="maxUpload"
                type="number"
                value={settings.maxUploadSize}
                onChange={(e) => handleSettingChange("maxUploadSize", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="sessionTimeout" className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                id="sessionTimeout"
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => handleSettingChange("sessionTimeout", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </SettingsSection>

        {/* Change Password */}
        <SettingsSection title="Change Password" icon={Lock}>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {passwordError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                {passwordError}
              </div>
            )}

            <input
              type="password"
              placeholder="Current Password"
              title="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="New Password"
              title="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              title="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Update Password
            </button>
          </form>
        </SettingsSection>

        {/* User Management */}
        <SettingsSection title="User Management" icon={Users}>
          <div className="space-y-3">
            <ActionButton
              title="View All Users"
              description="Manage registered users and their permissions"
            />
            <ActionButton
              title="Reset User Password"
              description="Help users reset their forgotten passwords"
            />
            <ActionButton
              title="Ban/Unban Users"
              description="Manage user access and restrictions"
            />
          </div>
        </SettingsSection>

        {/* System Actions */}
        <SettingsSection title="System Actions" icon={Shield}>
          <div className="space-y-3">
            <ActionButton
              title="Database Backup"
              description="Create a manual backup of the database"
              color="bg-green-500"
            />
            <ActionButton
              title="Clear Cache"
              description="Clear all cached data"
              color="bg-orange-500"
            />
            <ActionButton
              title="View System Logs"
              description="Check system activity and error logs"
              color="bg-purple-500"
            />
          </div>
        </SettingsSection>

        {/* Danger Zone */}
        <SettingsSection title="Danger Zone" icon={LogOut} danger>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition">
              Reset All Settings to Default
            </button>
            <button className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition">
              Delete All Data (Irreversible)
            </button>
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}

interface SettingsSectionProps {
  title: string;
  icon: React.ComponentType<any>;
  children: React.ReactNode;
  danger?: boolean;
}

function SettingsSection({ title, icon: Icon, children, danger }: SettingsSectionProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${danger ? "border-l-4 border-red-500" : ""}`}>
      <div className={`flex items-center gap-3 p-4 ${danger ? "bg-red-50 border-b border-red-200" : "bg-gray-50 border-b border-gray-200"}`}>
        <Icon size={24} className={danger ? "text-red-600" : "text-blue-600"} />
        <h2 className={`text-lg font-bold ${danger ? "text-red-800" : "text-gray-800"}`}>
          {title}
        </h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

interface SettingInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}

function SettingInput({ label, value, onChange, type = "text" }: SettingInputProps) {
  const id = `setting-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

interface ActionButtonProps {
  title: string;
  description: string;
  color?: string;
}

function ActionButton({ title, description, color = "bg-blue-500" }: ActionButtonProps) {
  return (
    <button className={`w-full p-4 rounded-lg text-white font-medium transition flex items-center justify-between hover:opacity-90 ${color}`}>
      <div className="text-left">
        <p className="font-semibold">{title}</p>
        <p className="text-sm opacity-90">{description}</p>
      </div>
      <span className="text-xl">→</span>
    </button>
  );
}
