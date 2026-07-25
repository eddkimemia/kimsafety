'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Calendar } from 'lucide-react';
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useSafetyStore } from '@/store/safety-store';
import { getToken } from '@/lib/api-client';
import { toast } from 'sonner';
import type { OrderItemInput } from '@/lib/types';

const kenyanCounties = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Uasin Gishu', 'Kiambu', 'Machakos', 'Meru',
  'Kajiado', 'Kakamega', 'Bungoma', 'Trans Nzoia', 'Kisii', 'Nyamira', 'Homa Bay',
  'Migori', 'Siaya', 'Busia', 'Vihiga', 'Nandi', 'Bomet', 'Kericho', 'Baringo',
  'Laikipia', 'Nyeri', 'Murang\'a', 'Kirinyaga', 'Embu', 'Tharaka Nithi', 'Kitui',
  'Makueni', 'Kilifi', 'Kwale', 'Taita Taveta', 'Lamu', 'Tana River', 'Garissa',
  'Wajir', 'Mandera', 'Marsabit', 'Isiolo', 'Samburu', 'Turkana', 'West Pokot',
  'Elgeyo Marakwet', 'Narok', 'Nyandarua',
];

const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  customerEmail: z.string().email('Please enter a valid email').or(z.literal('')),
  customerPhone: z.string().min(10, 'Valid phone number is required').regex(/^(?:\+254|0)\d{9}$/, 'Enter a valid Kenyan phone number'),
  county: z.string().min(1, 'Please select a county'),
  city: z.string().optional(),
  deliveryAddress: z.string().min(5, 'Please enter a valid delivery address'),
  notes: z.string().optional(),
  paymentMethod: z.enum(['mpesa', 'cod']),
  deliveryDate: z.string().optional(),
  insurance: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart, user } = useSafetyStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 2000 ? 0 : 250;
  const total = subtotal + deliveryFee;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'mpesa',
      customerName: user?.name || '',
      customerEmail: user?.email || '',
      customerPhone: user?.phone || '',
    },
  });

  const selectedPayment = watch('paymentMethod');

  const onSubmit = async (data: CheckoutFormData) => {
    if (cart.length === 0) return;
    setIsSubmitting(true);

    try {
      const items: OrderItemInput[] = cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
      }));

      const token = getToken();
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { 'Authorization': `Bearer ${token}` } : {}) },
        body: JSON.stringify({ ...data, items }),
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      const result = await response.json();
      clearCart();
      toast.success('Order placed successfully!');
      router.push(`/order-success?order=${result.order.orderNumber}`);
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Button onClick={() => router.push('/')}>Start Shopping</Button>
      </div>
    );
  }

  return (
    <div className="view-transition">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:py-6">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Checkout</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              {!user && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
                  <p className="font-medium text-primary mb-1">Already have an account?</p>
                  <p className="text-muted-foreground text-xs">
                    <Link href="/signin" className="text-primary hover:underline">Sign in</Link> for faster checkout and order tracking.
                  </p>
                </div>
              )}

              <div className="rounded-xl border bg-card p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-semibold">Delivery Details</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="John Doe" {...register('customerName')} />
                    {errors.customerName && <p className="text-xs text-destructive">{errors.customerName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" placeholder="+254 700 123 456" {...register('customerPhone')} />
                    {errors.customerPhone && <p className="text-xs text-destructive">{errors.customerPhone.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input id="email" type="email" placeholder="john@example.com" {...register('customerEmail')} />
                    {errors.customerEmail && <p className="text-xs text-destructive">{errors.customerEmail.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="county">County *</Label>
                    <select
                      id="county"
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      {...register('county')}
                    >
                      <option value="">Select County</option>
                      {kenyanCounties.map((county) => (
                        <option key={county} value={county}>{county}</option>
                      ))}
                    </select>
                    {errors.county && <p className="text-xs text-destructive">{errors.county.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City / Town</Label>
                    <Input id="city" placeholder="Nairobi CBD" {...register('city')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Input id="address" placeholder="Street name, building, floor..." {...register('deliveryAddress')} />
                    {errors.deliveryAddress && <p className="text-xs text-destructive">{errors.deliveryAddress.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Order Notes (Optional)</Label>
                  <textarea
                    id="notes"
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                    placeholder="Any special instructions for delivery..."
                    {...register('notes')}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deliveryDate">Preferred Delivery Date (Optional)</Label>
                    <Input id="deliveryDate" type="date" className="[&::-webkit-calendar-picker-indicator]:opacity-50" {...register('deliveryDate')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="insurance">Insurance Provider (Optional)</Label>
                    <select id="insurance" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...register('insurance')}>
                      <option value="">None</option>
                      <option value="NHIF">NHIF</option>
                      <option value="AAR">AAR Insurance</option>
                      <option value="Britam">Britam</option>
                      <option value="Jubilee">Jubilee Insurance</option>
                      <option value="CIC">CIC Insurance</option>
                      <option value="Resolution">Resolution Insurance</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border bg-card p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-semibold">Payment Method</h2>
                <RadioGroup
                  value={selectedPayment}
                  onValueChange={(v) => setValue('paymentMethod', v as 'mpesa' | 'cod')}
                  className="space-y-3"
                >
                  <label
                    className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      selectedPayment === 'mpesa' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                    }`}
                  >
                    <RadioGroupItem value="mpesa" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">M-Pesa</span>
                        <span className="inline-flex items-center rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">Pay via M-Pesa on your phone (Lipa na M-Pesa)</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      selectedPayment === 'cod' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                    }`}
                  >
                    <RadioGroupItem value="cod" />
                    <div className="flex-1">
                      <span className="font-medium">Cash on Delivery</span>
                      <p className="text-xs text-muted-foreground mt-0.5">Pay with cash when your order is delivered</p>
                    </div>
                  </label>
                </RadioGroup>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-[140px] rounded-xl border bg-card p-5 space-y-4">
                <h2 className="text-lg font-semibold">Order Summary</h2>

                <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-3">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-start gap-3">
                      <div className="h-12 w-12 shrink-0 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                        {item.product.image ? (
                          <img src={item.product.image} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-muted-foreground">
                            {item.product.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium shrink-0">
                        KSh {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>KSh {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-orange-600 font-medium' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee.toLocaleString()}`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span>KSh {total.toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
