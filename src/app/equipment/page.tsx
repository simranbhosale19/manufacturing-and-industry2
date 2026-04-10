import { Card, Table, Badge, Button } from '@/components/ui';
import { Plus, Wrench, Clock } from 'lucide-react';

export default function Equipment() {
  const equipment = [
    ['MH-001', 'CNC Machine', 'Assembly Floor', '98%', <Badge key="1" variant="success">Operational</Badge>, 'No Maintenance'],
    ['MH-002', 'Hydraulic Press', 'Production A', '75%', <Badge key="2" variant="warning">Maintenance Due</Badge>, 'May 15'],
    ['MH-003', 'Welding Robot', 'Assembly Floor', '100%', <Badge key="3" variant="success">Operational</Badge>, 'No Maintenance'],
    ['MH-004', 'Conveyor Belt', 'Floor 1', '45%', <Badge key="4" variant="danger">Down</Badge>, 'Urgent'],
    ['MH-005', 'Quality Scanner', 'QA Lab', '88%', <Badge key="5" variant="success">Operational</Badge>, 'May 20'],
  ];

  const maintenanceSchedule = [
    ['MH-002', 'Hydraulic Press', 'May 15, 2024', 'Scheduled', <Badge key="1" variant="warning">Pending</Badge>],
    ['MH-005', 'Quality Scanner', 'May 20, 2024', 'Scheduled', <Badge key="2" variant="info">Confirmed</Badge>],
    ['MH-001', 'CNC Machine', 'June 1, 2024', 'Planned', <Badge key="3" variant="info">Pending</Badge>],
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Equipment Management</h1>
          <p className="text-gray-600 mt-2">Monitor equipment health and maintenance schedules</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Equipment
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <p className="text-gray-600 text-sm font-medium">Total Equipment</p>
          <p className="text-2xl font-bold mt-2">24</p>
          <p className="text-xs text-gray-500 mt-2">Registered units</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Operational</p>
          <p className="text-2xl font-bold mt-2 text-green-600">20</p>
          <p className="text-xs text-gray-500 mt-2">83% utilization</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Under Maintenance</p>
          <p className="text-2xl font-bold mt-2 text-yellow-600">2</p>
          <p className="text-xs text-gray-500 mt-2">Scheduled</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Down</p>
          <p className="text-2xl font-bold mt-2 text-red-600">2</p>
          <p className="text-xs text-gray-500 mt-2">Requires attention</p>
        </Card>
      </div>

      {/* Equipment List */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Equipment Inventory</h2>
        <Table
          headers={['Equipment ID', 'Name', 'Location', 'Efficiency', 'Status', 'Next Maintenance']}
          rows={equipment}
        />
      </Card>

      {/* Maintenance Schedule */}
      <Card className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Maintenance Schedule</h2>
        <Table
          headers={['Equipment', 'Type', 'Scheduled Date', 'Schedule Type', 'Status']}
          rows={maintenanceSchedule}
        />
      </Card>

      {/* Equipment Health */}
      <Card>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Equipment Health Indicators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Temperature Monitoring</h3>
            <div className="space-y-3">
              {[
                { name: 'CNC Machine', temp: '65°C', status: 'Normal' },
                { name: 'Hydraulic Press', temp: '78°C', status: 'Warning' },
                { name: 'Welding Robot', temp: '72°C', status: 'Normal' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-700">{item.name}</span>
                  <span className={item.status === 'Normal' ? 'text-green-600' : 'text-yellow-600'}>
                    {item.temp}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Vibration Analysis</h3>
            <div className="space-y-3">
              {[
                { name: 'Assembly Belt', level: '2.1 mm/s', status: 'Normal' },
                { name: 'Conveyor Belt', level: '5.8 mm/s', status: 'Warning' },
                { name: 'Press Unit', level: '1.9 mm/s', status: 'Normal' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-700">{item.name}</span>
                  <span className={item.status === 'Normal' ? 'text-green-600' : 'text-yellow-600'}>
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
