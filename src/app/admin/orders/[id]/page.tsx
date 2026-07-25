'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-indigo-100 text-indigo-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-orange-100 text-orange-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params.id as string;

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'order', id],
    queryFn: () => fetch(`/api/admin/orders/${id}`).then(r => r.json()),
  });

  const updateMutation = useMutation({
    mutationFn: (status: string) =>
      fetch(`/api/admin/orders/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }).then(r => r.json()),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin', 'order', id] }); toast.success('Order updated'); },
  });

  const deleteMutation = useMutation({
    mutationFn: () => fetch(`/api/admin/orders/${id}`, { method: 'DELETE' }).then(r => r.json()),
    onSuccess: () => { toast.success('Order deleted'); router.push('/admin/orders'); },
  });

  if (isLoading) return <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />;
  if (!data?.order) return <p>Order not found</p>;

  const order = data.order;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/orders" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="h-5 w-5" /></Link>
        <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[order.status] || 'bg-gray-100'}`}>{order.status}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-4">Order Items</h2>
            <div className="space-y-3">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex items-center gap-4 py-2 border-b last:border-0">
                  {item.productImage ? <img src={item.productImage} alt="" className="h-12 w-12 rounded-lg object-cover" /> : <div className="h-12 w-12 rounded-lg bg-gray-100" />}
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.productName}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity} x KSh {item.price.toLocaleString()}</p>
                  </div>
                  <p className="font-medium">KSh {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4 space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>KSh {order.subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Delivery</span><span>KSh {order.deliveryFee.toLocaleString()}</span></div>
              <div className="flex justify-between text-lg font-bold"><span>Total</span><span>KSh {order.total.toLocaleString()}</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-3">Customer Details</h2>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">Name:</span> {order.customerName}</p>
              <p><span className="text-gray-500">Phone:</span> {order.customerPhone}</p>
              {order.customerEmail && <p><span className="text-gray-500">Email:</span> {order.customerEmail}</p>}
              <p><span className="text-gray-500">Delivery:</span> {order.deliveryAddress}, {order.city}, {order.county}</p>
              {order.deliveryDate && <p><span className="text-gray-500">Delivery Date:</span> {order.deliveryDate}</p>}
              {order.insurance && <p><span className="text-gray-500">Insurance:</span> {order.insurance}</p>}
              {order.notes && <p><span className="text-gray-500">Notes:</span> {order.notes}</p>}
              <p><span className="text-gray-500">Payment:</span> <span className="capitalize">{order.paymentMethod}</span></p>
              {order.user && <p><span className="text-gray-500">Account:</span> {order.user.name} ({order.user.email})</p>}
            </div>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-3">Update Status</h2>
            <select
              value={order.status}
              onChange={e => updateMutation.mutate(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-lg font-bold mb-3 text-red-600">Danger Zone</h2>
            <button onClick={() => { if (confirm('Delete this order permanently?')) deleteMutation.mutate(); }}
              className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700">
              <Trash2 className="h-4 w-4" /> Delete Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
