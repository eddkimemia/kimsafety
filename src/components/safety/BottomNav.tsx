'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, ShoppingCart, ClipboardList, User } from 'lucide-react';
import { useSafetyStore } from '@/store/safety-store';

const items = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/health', label: 'Shop', icon: Package },
  { href: '/checkout', label: 'Cart', icon: ShoppingCart },
  { href: '/account/orders', label: 'Orders', icon: ClipboardList },
  { href: '/signin', label: 'Account', icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const getCartItemCount = useSafetyStore((s) => s.getCartItemCount);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const cartCount = mounted ? getCartItemCount() : 0;
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm lg:hidden safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const isCart = item.href === '/checkout';
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 px-3 py-1 min-w-0 ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {isCart && cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white px-1">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium truncate max-w-full">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
