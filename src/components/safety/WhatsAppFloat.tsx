'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { useSafetyStore } from '@/store/safety-store';
import { getCartWhatsAppMessage, getWhatsAppLink } from '@/lib/whatsapp';

export function WhatsAppFloat() {
  const cart = useSafetyStore((s) => s.cart);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!mounted) return null;

  const href =
    cart.length > 0
      ? getWhatsAppLink(
          getCartWhatsAppMessage(
            cart.map((i) => ({
              name: i.product.name,
              quantity: i.quantity,
              price: i.product.price,
            })),
            cart.reduce((t, i) => t + i.product.price * i.quantity, 0)
          )
        )
      : getWhatsAppLink('Hello KimSafety! I would like to place an order.');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-all duration-300 hover:bg-green-700 hover:scale-110 hover:shadow-xl ${
        scrolled ? 'opacity-100' : 'opacity-70'
      }`}
      aria-label="Order via WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
