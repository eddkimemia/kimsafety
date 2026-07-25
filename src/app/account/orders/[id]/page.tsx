'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { ArrowLeft, Package, MapPin, CreditCard, Phone, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const queryClient = useQueryClient();
  const [token] = useState(() => typeof window !== 'undefined' ? localStorage.getItem('kimsafety-auth-token') : null);

  const { data, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: () => fetch(`/api/orders/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} }).then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); }),
    enabled: !!token,
  });

  const cancelMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: 'cancelled' }),
      });
      if (!res.ok) throw new Error('Cannot cancel');
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['order', id] }); toast.success('Order cancelled'); },
    onError: () => toast.error('Could not cancel order'),
  });

  const order = data?.order;

  if (isLoading) return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="animate-pulse space-y-4"><div className="h-6 w-48 bg-muted rounded" /><div className="h-40 bg-muted rounded" /></div>
    </div>
  );

  if (!order) return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p className="text-muted-foreground mb-4">Order not found.</p>
      <Button onClick={() => router.push('/account/orders')}>Back to Orders</Button>
    </div>
  );

  const statusColor: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-orange-100 text-orange-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <button onClick={() => router.push('/account/orders')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </button>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
          <p className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <Badge className={`text-sm px-3 py-1 ${statusColor[order.status] || 'bg-gray-100'}`}>{order.status}</Badge>
      </div>

      <div className="grid gap-6">
        <div className="rounded-xl border bg-card p-5 space-y-4">
          <h2 className="font-semibold flex items-center gap-2"><Package className="h-4 w-4" /> Items</h2>
          <div className="divide-y">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  {item.productImage ? (
                    <img src={item.productImage} alt="" className="h-10 w-10 rounded-lg object-cover bg-muted" />
                  ) : (
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">{item.productName.charAt(0)}</div>
                  )}
                  <div>
                    <p className="text-sm font-medium">{item.productName}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="text-sm font-medium">KSh {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border bg-card p-5 space-y-2">
            <h2 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4" /> Delivery</h2>
            <p className="text-sm">{order.deliveryAddress}</p>
            {order.city && <p className="text-sm text-muted-foreground">{order.city}, {order.county}</p>}
          </div>
          <div className="rounded-xl border bg-card p-5 space-y-2">
            <h2 className="font-semibold flex items-center gap-2"><CreditCard className="h-4 w-4" /> Payment</h2>
            <p className="text-sm capitalize">{order.paymentMethod === 'mpesa' ? 'M-Pesa' : 'Cash on Delivery'}</p>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>KSh {order.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span>{order.deliveryFee === 0 ? 'FREE' : `KSh ${order.deliveryFee.toLocaleString()}`}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>KSh {order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {order.notes && (
          <div className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold mb-1">Order Notes</h2>
            <p className="text-sm text-muted-foreground">{order.notes}</p>
          </div>
        )}

        {order.status === 'confirmed' && (
          <div className="flex justify-center">
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 gap-2" onClick={() => { if (confirm('Cancel this order?')) cancelMutation.mutate(); }} disabled={cancelMutation.isPending}>
              <XCircle className="h-4 w-4" /> {cancelMutation.isPending ? 'Cancelling...' : 'Cancel Order'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
