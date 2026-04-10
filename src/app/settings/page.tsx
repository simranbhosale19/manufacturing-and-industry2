import { Card, Button } from '@/components/ui';
import { Save, Bell, Lock, Database, Info } from 'lucide-react';

export default function Settings() {
  return (
    <div className="p-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Configure system preferences and settings</p>
      </div>

      {/* General Settings */}
      <Card className="mt-8 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Info className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">General Settings</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>
            <input
              type="text"
              defaultValue="Precision Manufacturing Inc."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Email
            </label>
            <input
              type="email"
              defaultValue="info@manufacturing.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Zone
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300">
              <option>UTC</option>
              <option>EST</option>
              <option>CST</option>
              <option>PST</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Format
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300">
              <option>MM/DD/YYYY</option>
              <option>DD/MM/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>

          <Button variant="primary">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Notification Settings</h2>
        </div>

        <div className="space-y-4">
          {[
            { name: 'Equipment Alerts', description: 'Receive notifications for equipment issues' },
            { name: 'Production Alerts', description: 'Receive notifications for production issues' },
            { name: 'Order Updates', description: 'Receive notifications for order status changes' },
            { name: 'Maintenance Reminders', description: 'Receive maintenance schedule reminders' },
            { name: 'Low Stock Warnings', description: 'Receive warnings when inventory is low' },
          ].map((notification, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
            >
              <div>
                <p className="font-medium text-gray-900">{notification.name}</p>
                <p className="text-sm text-gray-600">{notification.description}</p>
              </div>
              <input
                type="checkbox"
                defaultChecked={idx < 3}
                className="w-5 h-5 rounded border-gray-300 cursor-pointer"
              />
            </div>
          ))}
        </div>
        <Button variant="primary" className="mt-4">
          <Save className="w-4 h-4 mr-2" />
          Save Preferences
        </Button>
      </Card>

      {/* Security Settings */}
      <Card className="mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Lock className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Security Settings</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Two-Factor Authentication
            </label>
            <p className="text-sm text-gray-600 mb-3">Enable two-factor authentication for added security</p>
            <Button variant="secondary">Enable 2FA</Button>
          </div>

          <div className="border-t pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Session Timeout
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300">
              <option>15 minutes</option>
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>2 hours</option>
              <option>Never</option>
            </select>
          </div>

          <div className="border-t pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Change Password
            </label>
            <input
              type="password"
              placeholder="Current password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 mb-3"
            />
            <input
              type="password"
              placeholder="New password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 mb-3"
            />
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
            <Button variant="primary" className="mt-4">
              Update Password
            </Button>
          </div>
        </div>
      </Card>

      {/* Database Settings */}
      <Card>
        <div className="flex items-center gap-2 mb-6">
          <Database className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Data & Storage</h2>
        </div>

        <div className="space-y-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-900 mb-2">Database Size</p>
            <p className="text-2xl font-bold text-gray-900">2.45 GB</p>
            <p className="text-sm text-gray-600 mt-1">Total data storage used</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Backup Schedule
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>

          <div className="flex gap-3">
            <Button variant="secondary">Create Backup</Button>
            <Button variant="secondary">Download Backup</Button>
          </div>

          <div className="border-t pt-6">
            <p className="font-medium text-gray-900 mb-3">Advanced Options</p>
            <Button variant="danger">Reset Database</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
