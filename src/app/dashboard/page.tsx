import { Package, Zap, AlertCircle, TrendingUp } from 'lucide-react';
import { Card, StatCard, Table, Badge } from '@/components/ui';

export default function Dashboard() {
  const recentOrders = [
    ['ORD-001', 'Component A', '50 units', <Badge key="1" variant="success">Completed</Badge>],
    ['ORD-002', 'Component B', '30 units', <Badge key="2" variant="warning">In Progress</Badge>],
    ['ORD-003', 'Component C', '100 units', <Badge key="3" variant="info">Pending</Badge>],
    ['ORD-004', 'Component D', '75 units', <Badge key="4" variant="success">Completed</Badge>],
  ];

  const equipmentStatus = [
    ['Machine 01', 'Assembly Line', '98%', <Badge key="1" variant="success">Operational</Badge>],
    ['Machine 02', 'Welding Station', '75%', <Badge key="2" variant="warning">Maintenance</Badge>],
    ['Machine 03', 'Quality Check', '100%', <Badge key="3" variant="success">Operational</Badge>],
    ['Machine 04', 'Packaging', '45%', <Badge key="4" variant="danger">Down</Badge>],
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-slate-600 mt-2 text-lg">Welcome back! Here's your manufacturing overview.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Total Production"
          value="2,456"
          icon={<Zap className="w-8 h-8" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          label="Inventory Units"
          value="8,940"
          icon={<Package className="w-8 h-8" />}
          trend={{ value: 5, isPositive: false }}
        />
        <StatCard
          label="Active Orders"
          value="127"
          icon={<TrendingUp className="w-8 h-8" />}
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          label="Equipment Down"
          value="1"
          icon={<AlertCircle className="w-8 h-8" />}
          trend={{ value: 3, isPositive: true }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Production Trend</h2>
          <div className="h-64 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg flex items-center justify-center border border-teal-200">
            <p className="text-slate-500 font-medium">📊 Chart: Production over last 30 days</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Efficiency by Department</h2>
          <div className="h-64 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center border border-emerald-200">
            <p className="text-slate-500 font-medium">📈 Chart: Department efficiency comparison</p>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Recent Orders</h2>
          <a href="/orders" className="text-teal-600 hover:text-teal-700 text-sm font-semibold hover:underline transition-colors">
            View All →
          </a>
        </div>
        <Table
          headers={['Order ID', 'Product', 'Quantity', 'Status']}
          rows={recentOrders}
        />
      </Card>

      {/* Equipment Status */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Equipment Status</h2>
          <a href="/equipment" className="text-teal-600 hover:text-teal-700 text-sm font-semibold hover:underline transition-colors">
            View All →
          </a>
        </div>
        <Table
          headers={['Equipment', 'Location', 'Utilization', 'Status']}
          rows={equipmentStatus}
        />
      </Card>
    </div>
  );
}
