'use client';

import { useQuery } from '@tanstack/react-query';
import { Package, ShoppingCart, Users, FileText, DollarSign, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

function StatCard({ icon: Icon, label, value, href, color }: { icon: any; label: string; value: string | number; href: string; color: string }) {
  return (
    <Link href={href} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => fetch('/api/admin/dashboard').then(r => r.json()),
  });

  const orders = stats?.recentOrders || [];
  const totalRevenue = stats?.totalRevenue || 0;
  const pendingOrders = stats?.pendingOrders || 0;
  const quotesCount = stats?.totalQuotes || 0;
  const usersCount = stats?.totalUsers || 0;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Package} label="Total Products" value={stats?.totalProducts || 0} href="/admin/products" color="bg-blue-600" />
        <StatCard icon={ShoppingCart} label="Total Orders" value={stats?.totalOrders || 0} href="/admin/orders" color="bg-emerald-600" />
        <StatCard icon={Users} label="Total Users" value={usersCount} href="/admin/users" color="bg-purple-600" />
        <StatCard icon={DollarSign} label="Revenue" value={`KSh ${totalRevenue.toLocaleString()}`} href="/admin/orders" color="bg-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border p-5 lg:col-span-2">
          <h2 className="text-lg font-bold mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-2 font-medium">Order</th>
                  <th className="pb-2 font-medium">Customer</th>
                  <th className="pb-2 font-medium">Total</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order: any) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-2"><Link href={`/admin/orders/${order.id}`} className="text-primary hover:underline font-medium">#{order.orderNumber}</Link></td>
                    <td className="py-2">{order.customerName}</td>
                    <td className="py-2">KSh {order.total.toLocaleString()}</td>
                    <td className="py-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        order.status === 'delivered' ? 'bg-orange-100 text-orange-700' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-2 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {stats?.totalOrders > 5 && (
            <Link href="/admin/orders" className="text-sm text-primary hover:underline mt-3 inline-block">View all orders</Link>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-3">Quick Overview</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  <span>Pending Orders</span>
                </div>
                <span className="font-bold">{pendingOrders}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <span>Pending Orders</span>
                </div>
                <span className="font-bold">{pendingOrders}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  <span>Total Users</span>
                </div>
                <span className="font-bold">{usersCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span>Total Quotes</span>
                </div>
                <span className="font-bold">{quotesCount}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link href="/admin/products/new" className="block text-sm text-primary hover:underline">+ Add Product</Link>
              <Link href="/admin/categories/new" className="block text-sm text-primary hover:underline">+ Add Category</Link>
              <Link href="/admin/blog/new" className="block text-sm text-primary hover:underline">+ Write Blog Post</Link>
              <Link href="/admin/orders" className="block text-sm text-primary hover:underline">Manage Orders</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
