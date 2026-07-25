'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export function PromoBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(!localStorage.getItem('kimsafety-promo-dismissed'));
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('kimsafety-promo-dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="bg-primary text-primary-foreground relative">
      <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center text-sm">
        <p className="text-center pr-6">
          <span className="hidden sm:inline">🚚 FREE delivery on orders above KSh 2,000 &nbsp;|&nbsp; </span>
          <span className="sm:hidden">🚚 Free delivery 2K+ &nbsp;|&nbsp; </span>
          ☎️ Call us:{' '}
          <a href="tel:+254700123456" className="underline underline-offset-2 font-medium">
            +254 700 123 456
          </a>
        </p>
        <button
          onClick={handleDismiss}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-primary-foreground/10 rounded-sm transition-colors"
          aria-label="Dismiss promotion bar"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}