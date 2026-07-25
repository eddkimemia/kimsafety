'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order');

  return (
    <div className="view-transition">
      <div className="mx-auto max-w-lg px-4 py-16 sm:py-24 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, type: 'spring', stiffness: 200 }}
          className="flex flex-col items-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 mb-6">
            <CheckCircle2 className="h-10 w-10 text-orange-600" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for choosing KimSafety
          </p>

          <div className="w-full rounded-xl border bg-card p-5 mb-6 text-left space-y-3">
            {orderNumber && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Order Number</span>
                <span className="font-bold text-primary">#{orderNumber}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="font-medium text-orange-600">Confirmed</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="font-medium">1-3 business days</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-8">
            You can track your order via WhatsApp. Save your order number <strong>#{orderNumber || ''}</strong> for tracking.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Link href="/" className="flex-1">
              <Button className="w-full gap-2">
                <ShoppingBag className="h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
            <a
              href={`https://wa.me/254700123456?text=${encodeURIComponent(`Hi KimSafety! I'd like to check the status of my order #${orderNumber || ''}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="outline" className="w-full gap-2">
                <WhatsAppIcon className="h-4 w-4" />
                Track on WhatsApp
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-lg px-4 py-24 text-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent mx-auto" /></div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
