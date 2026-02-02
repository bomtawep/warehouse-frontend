'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Package, 
  Archive, 
  TrendingDown, 
  AlertTriangle,
  TruckIcon,
  Activity
} from 'lucide-react';

interface DashboardStats {
  total_products: number;
  total_inventory: number;
  low_stock_products: number;
  out_of_stock_products: number;
  pending_inbound: number;
  pending_outbound: number;
  total_locations: number;
  total_value: number;
}

interface RecentMovement {
  id: number;
  product_name: string;
  sku: string;
  quantity: number;
  movement_type: string;
  from_location: string | null;
  to_location: string | null;
  performed_at: string;
  performed_by: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [movements, setMovements] = useState<RecentMovement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, movementsRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/dashboard/recent-movements'),
      ]);
      setStats(statsRes.data);
      setMovements(movementsRes.data ?? []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMovementTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      inbound: 'รับสินค้าเข้า',
      outbound: 'ส่งสินค้าออก',
      transfer: 'ย้ายสินค้า',
      adjustment: 'ปรับปรุง',
    };
    return labels[type] || type;
  };

  const getMovementTypeBadge = (type: string) => {
    const badges: Record<string, string> = {
      inbound: 'badge-success',
      outbound: 'badge-info',
      transfer: 'badge-warning',
      adjustment: 'badge-danger',
    };
    return `badge ${badges[type] || 'badge-info'}`;
  };

  if (loading) {
    return <div className="text-center py-12">กำลังโหลด...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ด</h1>
        <p className="text-gray-600 mt-2">ภาพรวมระบบคลังสินค้า</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">สินค้าทั้งหมด</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.total_products.toLocaleString()}
              </p>
            </div>
            <div className="bg-primary-100 p-3 rounded-full">
              <Package className="w-8 h-8 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">สต็อกทั้งหมด</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.total_inventory.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Archive className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">สินค้าใกล้หมด</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.low_stock_products.toLocaleString()}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <TrendingDown className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">สินค้าหมด</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.out_of_stock_products.toLocaleString()}
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">รอรับสินค้า</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.pending_inbound.toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <TruckIcon className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">รอส่งสินค้า</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats?.pending_outbound.toLocaleString()}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <TruckIcon className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">มูลค่าสินค้าคงคลัง</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                ฿{stats?.total_value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-emerald-100 p-3 rounded-full">
              <Activity className="w-8 h-8 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Movements */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">ความเคลื่อนไหวล่าสุด</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  สินค้า
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ประเภท
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  จำนวน
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  จาก
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ไปยัง
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ผู้ทำรายการ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {movements.map((movement) => (
                <tr key={movement.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{movement.product_name}</p>
                      <p className="text-sm text-gray-500">{movement.sku}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={getMovementTypeBadge(movement.movement_type)}>
                      {getMovementTypeLabel(movement.movement_type)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    {movement.quantity}
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    {movement.from_location || '-'}
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    {movement.to_location || '-'}
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    {movement.performed_by}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
