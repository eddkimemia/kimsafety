'use client';

import { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { useSafetyStore } from '@/store/safety-store';
import { getCartWhatsAppMessage, getWhatsAppLink } from '@/lib/whatsapp';

export function LiveChatWidget() {
  const cart = useSafetyStore((s) => s.cart);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const orderMessage = cart.length > 0
    ? getCartWhatsAppMessage(
        cart.map((i) => ({ name: i.product.name, quantity: i.quantity, price: i.product.price })),
        cart.reduce((t, i) => t + i.product.price * i.quantity, 0)
      )
    : '';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl border bg-card shadow-xl overflow-hidden">
          <div className="bg-green-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WhatsAppIcon className="h-5 w-5" />
              <span className="font-semibold text-sm">KimSafety Chat</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4 space-y-3">
            <p className="text-sm text-muted-foreground">
              Chat with us on WhatsApp for quick help with orders, quotes, and product inquiries.
            </p>
            <a
              href={getWhatsAppLink(orderMessage || 'Hello KimSafety! I need some help.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors"
            >
              <Send className="h-4 w-4" />
              {cart.length > 0 ? 'Order via WhatsApp' : 'Chat with Us'}
            </a>
            <p className="text-xs text-muted-foreground text-center">
              Response within 5 minutes
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 hover:scale-110 transition-all"
        aria-label="Chat with us"
      >
        {open ? <X className="h-7 w-7" /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}
