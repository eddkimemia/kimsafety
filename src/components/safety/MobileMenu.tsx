'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Phone, MapPin, ClipboardList, ChevronRight, Package, Tag, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useSafetyStore } from '@/store/safety-store';
import { useQuery } from '@tanstack/react-query';
import type { Category } from '@/lib/types';

export function MobileMenu() {
  const router = useRouter();
  const { isMobileMenuOpen, toggleMobileMenu, setSearchQuery } = useSafetyStore();
  const [searchValue, setSearchValue] = useState('');

  const { data: categoriesData } = useQuery<{ categories: Category[] }>({
    queryKey: ['categories'],
    queryFn: () => fetch('/api/categories').then((r) => r.json()),
  });

  const categories = categoriesData?.categories || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) return;
    setSearchQuery(q);
    toggleMobileMenu();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleNavigation = (path: string) => {
    toggleMobileMenu();
    router.push(path);
  };

  return (
    <Sheet open={isMobileMenuOpen} onOpenChange={(open) => { if (!open) toggleMobileMenu(); }}>
      <SheetContent side="left" className="w-[320px] sm:w-[360px] p-0">
        <SheetHeader className="p-4 pb-2">
          <SheetTitle className="flex items-center gap-2">
            <Menu className="h-5 w-5 text-primary" />
            Menu
          </SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSearch} className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search safety products..."
              className="pl-10 pr-10"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => setSearchValue('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        <Separator />

        <div className="px-4 py-3 space-y-1">
          <button
            onClick={() => handleNavigation('/deals')}
            className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Tag className="h-4 w-4" />
              Today&apos;s Deals
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleNavigation('/request-quote')}
            className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm hover:bg-muted transition-colors"
          >
            <span className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" />
              Request Quote
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleNavigation('/orders/track')}
            className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm hover:bg-muted transition-colors"
          >
            <span className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Track Order
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <Separator />

        <div className="px-4 py-3">
          <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Shop by Category
          </h3>
          <div className="space-y-0.5 max-h-64 overflow-y-auto custom-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleNavigation(`/category/${cat.slug}`)}
                className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
              >
                <span>{cat.name}</span>
                {cat._count && (
                  <span className="text-xs text-muted-foreground">{cat._count.products}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <Separator />

        <div className="px-4 py-4 mt-auto">
          <div className="bg-muted/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+254700123456" className="hover:text-primary transition-colors">
                +254 700 123 456
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
