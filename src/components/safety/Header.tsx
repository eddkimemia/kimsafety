'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingCart, Menu, User, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useSafetyStore } from '@/store/safety-store';
import { useQuery } from '@tanstack/react-query';
import { SearchAutocomplete } from '@/components/safety/SearchAutocomplete';
import type { Category } from '@/lib/types';

export function Header() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const {
    toggleCart,
    getCartItemCount,
    toggleMobileMenu,
    user,
  } = useSafetyStore();
  const cartCount = mounted ? getCartItemCount() : 0;

  const { data: categoriesData } = useQuery<{ categories: Category[] }>({
    queryKey: ['categories'],
    queryFn: () => fetch('/api/categories').then((r) => r.json()),
  });

  const categories = categoriesData?.categories || [];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="KimSafety"
              width={140}
              height={48}
              className="object-contain"
              unoptimized
            />
          </Link>

          <SearchAutocomplete />

          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => router.push('/search')}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              aria-label="Wishlist"
              onClick={() => router.push('/account/orders')}
            >
              <Heart className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              aria-label="Account"
              onClick={() => router.push(user ? '/account/orders' : '/signin')}
            >
              <User className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={toggleCart}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-destructive text-white border-2 border-background">
                  {cartCount > 99 ? '99+' : cartCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="flex items-center gap-1 overflow-x-auto hide-scrollbar py-1.5" aria-label="Category navigation">
            <Link
              href="/"
              className="shrink-0 px-3 py-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Home
            </Link>
            <span className="shrink-0 text-muted-foreground/50">|</span>
            <Link
              href="/about"
              className="shrink-0 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              About
            </Link>
            <span className="shrink-0 text-muted-foreground/50">|</span>
            <Link
              href="/blog"
              className="shrink-0 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              Blog
            </Link>
            <span className="shrink-0 text-muted-foreground/50">|</span>
            <Link
              href="/health"
              className="shrink-0 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              Safety
            </Link>
            <span className="shrink-0 text-muted-foreground/50">|</span>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="shrink-0 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
            <span className="shrink-0 text-muted-foreground/50">|</span>
            <Link
              href="/deals"
              className="shrink-0 px-3 py-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors whitespace-nowrap"
            >
              Deals
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
