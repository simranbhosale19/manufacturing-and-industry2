import { Card, Table, Badge, Button } from '@/components/ui';
import { Plus, Play, Pause, AlertTriangle } from 'lucide-react';

export default function Production() {
  const productionLines = [
    { id: 'LINE-01', type: 'Assembly', speed: '450 units/hr', efficiency: '95%', status: 'Running' },
    { id: 'LINE-02', type: 'Welding', speed: '320 units/hr', efficiency: '85%', status: 'Running' },
    { id: 'LINE-03', type: 'Quality Check', speed: '200 units/hr', efficiency: '100%', status: 'Running' },
    { id: 'LINE-04', type: 'Packaging', speed: '400 units/hr', efficiency: '0%', status: 'Stopped' },
    { id: 'LINE-05', type: 'Finishing', speed: '350 units/hr', efficiency: '78%', status: 'Maintenance' },
  ];

  const activeJobs = [
    ['JOB-2024-001', 'Part A - Batch 1', 'LINE-01', '85%', <Badge key="1" variant="info">2h 15m</Badge>],
    ['JOB-2024-002', 'Part B - Batch 2', 'LINE-02', '60%', <Badge key="2" variant="info">4h 30m</Badge>],
    ['JOB-2024-003', 'Part C - Batch 1', 'LINE-03', '100%', <Badge key="3" variant="success">Completed</Badge>],
  ];

  const getStatusVariant = (status: string) => {
    if (status === 'Running') return 'success';
    if (status === 'Stopped') return 'danger';
    return 'warning';
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Production Management</h1>
          <p className="text-slate-600 mt-2">Monitor production lines and manufacturing jobs</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          New Job
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <p className="text-slate-600 text-sm font-medium">Production Lines</p>
          <p className="text-2xl font-bold mt-2">5</p>
          <p className="text-xs text-emerald-600 mt-2">✓ 3 Running</p>
        </Card>
        <Card>
          <p className="text-slate-600 text-sm font-medium">Daily Output</p>
          <p className="text-2xl font-bold mt-2">9,240</p>
          <p className="text-xs text-slate-500 mt-2">units produced</p>
        </Card>
        <Card>
          <p className="text-slate-600 text-sm font-medium">Overall Efficiency</p>
          <p className="text-2xl font-bold mt-2">87%</p>
          <p className="text-xs text-emerald-600 mt-2">↑ 3% from yesterday</p>
        </Card>
        <Card>
          <p className="text-slate-600 text-sm font-medium">Defect Rate</p>
          <p className="text-2xl font-bold mt-2">0.8%</p>
          <p className="text-xs text-slate-500 mt-2">Quality control</p>
        </Card>
      </div>

      {/* Production Lines Status */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Production Lines Status</h2>
        <div className="space-y-4">
          {productionLines.map((line, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{line.id}</p>
                <p className="text-sm text-slate-600">{line.type}</p>
              </div>
              <div className="flex-1 mx-8">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600">Efficiency: {line.efficiency}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      parseFloat(line.efficiency) > 80 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${line.efficiency}` }}
                  />
                </div>
              </div>
              <Badge variant={getStatusVariant(line.status) as any}>
                {line.status}
              </Badge>
              <div className="ml-4 flex gap-2">
                <button className="p-2 hover:bg-slate-200 rounded transition-colors">
                  <Play className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-slate-200 rounded transition-colors">
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Active Production Jobs */}
      <Card>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Active Production Jobs</h2>
        <Table
          headers={['Job ID', 'Description', 'Line', 'Progress', 'Remaining']}
          rows={activeJobs}
        />
      </Card>

      {/* Issues */}
      <Card className="mt-8 border-l-4 border-red-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 mt-1" />
          <div>
            <h3 className="font-bold text-gray-900">Production Alert</h3>
            <p className="text-gray-600 mt-1">LINE-04 (Packaging) is down - requires immediate attention</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
