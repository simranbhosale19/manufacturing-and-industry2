import { Card, Table, Badge, Button } from '@/components/ui';
import { Plus, Download } from 'lucide-react';

export default function Orders() {
  const orders = [
    ['ORD-2024-001', 'Acme Corp', 'Part A - 500 units', 'April 10, 2024', '$24,500', <Badge key="1" variant="success">Delivered</Badge>],
    ['ORD-2024-002', 'Tech Solutions', 'Part B - 300 units', 'April 11, 2024', '$18,750', <Badge key="2" variant="success">Delivered</Badge>],
    ['ORD-2024-003', 'Global Industries', 'Part C - 1000 units', 'April 12, 2024', '$45,000', <Badge key="3" variant="warning">In Transit</Badge>],
    ['ORD-2024-004', 'Manufacturing Plus', 'Part D - 200 units', 'April 13, 2024', '$12,000', <Badge key="4" variant="info">Processing</Badge>],
    ['ORD-2024-005', 'Precision Parts', 'Part E - 150 units', 'April 14, 2024', '$8,250', <Badge key="5" variant="info">Pending</Badge>],
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-gray-600 mt-2">Track and manage customer orders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <p className="text-gray-600 text-sm font-medium">Total Orders</p>
          <p className="text-2xl font-bold mt-2">1,254</p>
          <p className="text-xs text-gray-500 mt-2">All time</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Pending Orders</p>
          <p className="text-2xl font-bold mt-2">47</p>
          <p className="text-xs text-yellow-600 mt-2">⚠ Requires attention</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Revenue This Month</p>
          <p className="text-2xl font-bold mt-2">$425,320</p>
          <p className="text-xs text-green-600 mt-2">↑ 15% from last month</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Avg Order Value</p>
          <p className="text-2xl font-bold mt-2">$3,450</p>
          <p className="text-xs text-gray-500 mt-2">Average per order</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search orders..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300">
            <option>All Status</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>In Transit</option>
            <option>Delivered</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300">
            <option>All Dates</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
          </select>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
        <Table
          headers={['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status']}
          rows={orders}
        />
      </Card>

      {/* Order Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Orders by Status</h2>
          <div className="space-y-4">
            {[
              { status: 'Delivered', count: 892, percentage: 71 },
              { status: 'In Transit', count: 234, percentage: 19 },
              { status: 'Processing', count: 89, percentage: 7 },
              { status: 'Pending', count: 39, percentage: 3 },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{item.status}</span>
                  <span className="text-gray-600">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Customers</h2>
          <Table
            headers={['Customer', 'Orders', 'Revenue']}
            rows={[
              ['Acme Corp', '125', '$425,500'],
              ['Tech Solutions', '98', '$389,200'],
              ['Global Industries', '87', '$356,100'],
              ['Manufacturing Plus', '76', '$298,000'],
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
