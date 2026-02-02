'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  Archive, 
  TruckIcon,
  Users,
  Building2,
  BarChart3,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';

const navigation = [
  { name: 'แดชบอร์ด', href: '/dashboard', icon: LayoutDashboard },
  { name: 'สินค้า', href: '/dashboard/products', icon: Package },
  { name: 'สต็อก', href: '/dashboard/inventory', icon: Archive },
  { name: 'ตำแหน่งจัดเก็บ', href: '/dashboard/locations', icon: MapPin },
  { name: 'รับสินค้า', href: '/dashboard/inbound', icon: TruckIcon },
  { name: 'ส่งสินค้า', href: '/dashboard/outbound', icon: TruckIcon },
  { name: 'ซัพพลายเออร์', href: '/dashboard/suppliers', icon: Building2 },
  { name: 'ลูกค้า', href: '/dashboard/customers', icon: Users },
  { name: 'รายงาน', href: '/dashboard/reports', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="w-64 bg-white h-screen shadow-lg flex flex-col">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-primary-600">ระบบคลังสินค้า</h1>
        <p className="text-sm text-gray-600 mt-1">{user?.full_name}</p>
        <span className="text-xs text-gray-500">{user?.role}</span>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </div>
  );
}
