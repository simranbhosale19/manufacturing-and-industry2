import { Card, Table, Badge, Button } from '@/components/ui';
import { Plus, UserCheck, Shield } from 'lucide-react';

export default function Users() {
  const users = [
    ['U-001', 'John Smith', 'john.smith@company.com', 'Admin', <Badge key="1" variant="success">Active</Badge>],
    ['U-002', 'Sarah Johnson', 'sarah.j@company.com', 'Manager', <Badge key="2" variant="success">Active</Badge>],
    ['U-003', 'Mike Davis', 'mike.d@company.com', 'Operator', <Badge key="3" variant="success">Active</Badge>],
    ['U-004', 'Lisa Brown', 'lisa.b@company.com', 'Technician', <Badge key="4" variant="success">Active</Badge>],
    ['U-005', 'James Wilson', 'james.w@company.com', 'Operator', <Badge key="5" variant="danger">Inactive</Badge>],
  ];

  const roles = [
    { name: 'Admin', users: 2, permissions: 'Full Access' },
    { name: 'Manager', users: 5, permissions: 'Dashboard, Reports, Users' },
    { name: 'Operator', users: 28, permissions: 'Dashboard, Production, Inventory' },
    { name: 'Technician', users: 12, permissions: 'Equipment, Maintenance' },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-2">Manage team members and access permissions</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <p className="text-gray-600 text-sm font-medium">Total Users</p>
          <p className="text-2xl font-bold mt-2">47</p>
          <p className="text-xs text-green-600 mt-2">✓ 45 Active</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Departments</p>
          <p className="text-2xl font-bold mt-2">8</p>
          <p className="text-xs text-gray-500 mt-2">Across organization</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Admin Users</p>
          <p className="text-2xl font-bold mt-2">2</p>
          <p className="text-xs text-gray-500 mt-2">Super administrators</p>
        </Card>
      </div>

      {/* Users Table */}
      <Card className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Users List</h2>
          <input
            type="text"
            placeholder="Search users..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>
        <Table
          headers={['ID', 'Name', 'Email', 'Role', 'Status']}
          rows={users}
        />
      </Card>

      {/* Roles and Permissions */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Roles and Permissions</h2>
        <div className="space-y-4">
          {roles.map((role, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  {role.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{role.permissions}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{role.users}</p>
                <p className="text-xs text-gray-500 mt-1">Users</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Access Control */}
      <Card>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Module Access</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Module</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Admin</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Manager</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Operator</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Technician</th>
              </tr>
            </thead>
            <tbody>
              {[
                'Dashboard',
                'Inventory',
                'Production',
                'Equipment',
                'Orders',
                'Analytics',
                'Users',
                'Settings',
              ].map((module, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{module}</td>
                  {[true, true, true, module === 'Equipment'].map((hasAccess, jdx) => (
                    <td key={jdx} className="px-6 py-4">
                      <input
                        type="checkbox"
                        defaultChecked={hasAccess}
                        disabled
                        className="w-4 h-4"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
