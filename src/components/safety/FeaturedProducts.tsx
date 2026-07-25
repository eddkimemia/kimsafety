'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ProductGrid } from './ProductGrid';
import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/types';

export function FeaturedProducts() {
  const router = useRouter();

  const { data, isLoading } = useQuery<{ products: Product[] }>({
    queryKey: ['products', 'featured'],
    queryFn: () => fetch('/api/products?featured=true&limit=8').then((r) => r.json()),
  });

  const products = data?.products || [];

  return (
    <section className="py-8 sm:py-12 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Featured Products</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Handpicked for you</p>
          </div>
          <button
            onClick={() => router.push('/deals')}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            View All <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile: Horizontal scroll */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 sm:hidden">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="min-w-[160px] w-[160px]">
                  <div className="flex flex-col rounded-xl border bg-card overflow-hidden">
                    <div className="aspect-square bg-muted animate-pulse" />
                    <div className="p-2.5 space-y-1.5">
                      <div className="h-3 w-14 bg-muted animate-pulse rounded" />
                      <div className="h-3.5 w-full bg-muted animate-pulse rounded" />
                      <div className="h-5 w-20 bg-muted animate-pulse rounded mt-1" />
                      <div className="h-7 w-full bg-muted animate-pulse rounded mt-1" />
                    </div>
                  </div>
                </div>
              ))
            : products.map((product) => (
                <div key={product.id} className="min-w-[160px] w-[160px]">
                  <ProductCard product={product} />
                </div>
              ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden sm:block">
          <ProductGrid products={products} isLoading={isLoading} />
        </div>
      </div>
    </section>
  );
}