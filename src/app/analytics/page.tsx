import { Card, Badge } from '@/components/ui';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

export default function Analytics() {
  const metrics = [
    {
      title: 'Production Output',
      value: '12,450 units',
      subtotal: 'This Month',
      trend: 8.5,
      isPositive: true,
    },
    {
      title: 'Equipment Uptime',
      value: '99.2%',
      subtotal: 'Average',
      trend: 2.1,
      isPositive: true,
    },
    {
      title: 'Quality Score',
      value: '98.7%',
      subtotal: 'Defect-free',
      trend: 0.8,
      isPositive: true,
    },
    {
      title: 'Material Cost',
      value: '$156,200',
      subtotal: 'This Month',
      trend: 5.3,
      isPositive: false,
    },
  ];

  return (
    <div className="p-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
        <p className="text-gray-600 mt-2">Comprehensive manufacturing performance metrics and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 mb-8">
        {metrics.map((metric, idx) => (
          <Card key={idx}>
            <p className="text-gray-600 text-sm font-medium">{metric.title}</p>
            <p className="text-2xl font-bold mt-2">{metric.value}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-500">{metric.subtotal}</span>
              <div className={`flex items-center gap-1 ${metric.isPositive ? 'text-orange-500' : 'text-red-600'}`}>
                {metric.isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {metric.trend}%
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Production Trend (Last 30 Days)</h2>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-blue-300 mx-auto mb-2" />
              <p className="text-gray-500">Chart: Daily production output</p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Equipment Efficiency</h2>
          <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-green-300 mx-auto mb-2" />
              <p className="text-gray-500">Chart: Equipment efficiency comparison</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance by Department */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Performance by Department</h2>
        <div className="space-y-6">
          {[
            {
              name: 'Assembly',
              efficiency: 94,
              output: '2,450 units',
              status: 'Excellent',
            },
            {
              name: 'Welding',
              efficiency: 87,
              output: '1,800 units',
              status: 'Good',
            },
            {
              name: 'Quality Control',
              efficiency: 98,
              output: '1,200 units',
              status: 'Excellent',
            },
            {
              name: 'Packaging',
              efficiency: 76,
              output: '1,100 units',
              status: 'Fair',
            },
          ].map((dept, idx) => (
            <div key={idx} className="border-b pb-4 last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{dept.name}</h3>
                <Badge
                  variant={
                    dept.status === 'Excellent'
                      ? 'success'
                      : dept.status === 'Good'
                      ? 'success'
                      : dept.status === 'Fair'
                      ? 'warning'
                      : 'danger'
                  }
                >
                  {dept.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Efficiency: {dept.efficiency}%</span>
                <span>{dept.output}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    dept.efficiency > 90
                      ? 'bg-green-500'
                      : dept.efficiency > 80
                      ? 'bg-blue-500'
                      : 'bg-yellow-500'
                  }`}
                  style={{ width: `${dept.efficiency}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quality Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quality Metrics</h2>
          <div className="space-y-4">
            {[
              { metric: 'Total Inspected', value: '45,230', status: 'Normal' },
              { metric: 'Defect-free', value: '44,678 (98.8%)', status: 'Excellent' },
              { metric: 'Minor Defects', value: '412 (0.9%)', status: 'Normal' },
              { metric: 'Major Defects', value: '140 (0.3%)', status: 'Normal' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b last:border-b-0">
                <span className="text-gray-700">{item.metric}</span>
                <span className="font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Cost Analysis</h2>
          <div className="space-y-4">
            {[
              { category: 'Raw Materials', cost: '$245,600', percentage: 45 },
              { category: 'Labor', cost: '$180,400', percentage: 33 },
              { category: 'Equipment', cost: '$98,700', percentage: 18 },
              { category: 'Overhead', cost: '$20,300', percentage: 4 },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{item.category}</span>
                  <span className="text-gray-600">{item.cost}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-blue-500" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
