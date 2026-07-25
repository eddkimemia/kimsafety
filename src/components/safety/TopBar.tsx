'use client';

import { Phone, Mail, Truck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { openWhatsApp } from '@/lib/whatsapp';

export function TopBar() {
  return (
    <div className="bg-safety-dark text-safety-foreground text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5">
        <div className="flex items-center gap-4">
          <a
            href="tel:+254700123456"
            className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Phone className="h-3 w-3" />
            <span className="hidden sm:inline">+254 700 123 456</span>
          </a>
          <a
            href="mailto:info@kimsafety.co.ke"
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Mail className="h-3 w-3" />
            info@kimsafety.co.ke
          </a>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Truck className="h-3 w-3" />
            Free delivery on orders above KSh 2,000
          </span>
          <button
            onClick={() => openWhatsApp('Hello KimSafety! I would like to make an order.')}
            className="inline-flex items-center gap-1.5 font-medium text-green-300 hover:text-green-200 transition-colors"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Order via WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
