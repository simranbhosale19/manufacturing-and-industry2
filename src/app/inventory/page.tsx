import { Card, Table, Badge, Button } from '@/components/ui';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function Inventory() {
  const inventoryItems = [
    ['ITEM-001', 'Steel Plate', '500 kg', '2,500', <Badge key="1" variant="success">In Stock</Badge>, 500],
    ['ITEM-002', 'Aluminum Rod', '300 m', '1,200', <Badge key="2" variant="success">In Stock</Badge>, 100],
    ['ITEM-003', 'Plastic Resin', '200 kg', '800', <Badge key="3" variant="warning">Low Stock</Badge>, 50],
    ['ITEM-004', 'Copper Wire', '100 m', '500', <Badge key="4" variant="danger">Critical</Badge>, 10],
    ['ITEM-005', 'Bolt Set', '1000 pcs', '5,000', <Badge key="5" variant="success">In Stock</Badge>, 200],
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-2">Track and manage raw materials and components</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <p className="text-gray-600 text-sm font-medium">Total Items</p>
          <p className="text-2xl font-bold mt-2">156</p>
          <p className="text-xs text-gray-500 mt-2">5 categories</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Low Stock Items</p>
          <p className="text-2xl font-bold mt-2 text-yellow-600">8</p>
          <p className="text-xs text-gray-500 mt-2">Requires attention</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm font-medium">Inventory Value</p>
          <p className="text-2xl font-bold mt-2">$245,600</p>
          <p className="text-xs text-gray-500 mt-2">Total estimated value</p>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Inventory Items</h2>
          <input
            type="text"
            placeholder="Search items..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>
        <Table
          headers={['Item Code', 'Name', 'Unit', 'Quantity', 'Status', 'Min Level']}
          rows={inventoryItems.map((item) => [
            ...item.slice(0, 4),
            item[4],
            item[5],
          ])}
        />
      </Card>

      {/* Low Stock Alert */}
      <Card className="mt-8 border-l-4 border-yellow-500">
        <h3 className="font-bold text-gray-900">⚠️ Low Stock Alert</h3>
        <p className="text-gray-600 mt-2">Items below minimum threshold: ITEM-003, ITEM-004</p>
      </Card>
    </div>
  );
}
