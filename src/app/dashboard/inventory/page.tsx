'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Package, AlertTriangle, CheckCircle } from 'lucide-react';

interface InventorySummary {
  product_id: number;
  product_name: string;
  sku: string;
  total_quantity: number;
  min_stock_level: number;
  status: string;
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventorySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await api.get('/inventory/summary');
      setInventory(response.data);
    } catch (error) {
      console.error('Failed to fetch inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return { label: 'ปกติ', class: 'badge-success', icon: CheckCircle };
      case 'low_stock':
        return { label: 'ใกล้หมด', class: 'badge-warning', icon: AlertTriangle };
      case 'out_of_stock':
        return { label: 'หมด', class: 'badge-danger', icon: AlertTriangle };
      default:
        return { label: status, class: 'badge-info', icon: Package };
    }
  };

  if (loading) {
    return <div className="text-center py-12">กำลังโหลด...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">สต็อกสินค้า</h1>
        <p className="text-gray-600 mt-2">ภาพรวมสินค้าคงคลัง</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">สินค้าปกติ</p>
              <p className="text-2xl font-bold text-gray-900">
                {inventory.filter((i) => i.status === 'in_stock').length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-100 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">สินค้าใกล้หมด</p>
              <p className="text-2xl font-bold text-gray-900">
                {inventory.filter((i) => i.status === 'low_stock').length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">สินค้าหมด</p>
              <p className="text-2xl font-bold text-gray-900">
                {inventory.filter((i) => i.status === 'out_of_stock').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ชื่อสินค้า
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  จำนวนคงเหลือ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  สต็อกขั้นต่ำ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  สถานะ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inventory.map((item) => {
                const statusInfo = getStatusBadge(item.status);
                const StatusIcon = statusInfo.icon;

                return (
                  <tr key={item.product_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {item.sku}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.product_name}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`font-semibold ${
                          item.status === 'out_of_stock'
                            ? 'text-red-600'
                            : item.status === 'low_stock'
                            ? 'text-yellow-600'
                            : 'text-green-600'
                        }`}
                      >
                        {item.total_quantity.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.min_stock_level.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`badge ${statusInfo.class} flex items-center space-x-1 w-fit`}>
                        <StatusIcon className="w-3 h-3" />
                        <span>{statusInfo.label}</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {inventory.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            ไม่พบข้อมูลสต็อก
          </div>
        )}
      </div>
    </div>
  );
}
