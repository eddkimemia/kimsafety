'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { ProductGrid } from '@/components/safety/ProductGrid';
import type { Product } from '@/lib/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';

  const { data, isLoading } = useQuery<{ products: Product[]; total: number }>({
    queryKey: ['products', 'search', q],
    queryFn: () => fetch(`/api/products?search=${encodeURIComponent(q)}&limit=30`).then((r) => r.json()),
    enabled: !!q,
  });

  const products = data?.products || [];
  const total = data?.total || 0;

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
              <BreadcrumbPage>Search</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mb-6">
          {q ? (
            <>
              <h1 className="text-xl sm:text-2xl font-bold">
                Results for &ldquo;{q}&rdquo;
              </h1>
              {total > 0 && (
                <p className="text-sm text-muted-foreground mt-1">
                  {total} product{total !== 1 ? 's' : ''} found
                </p>
              )}
            </>
          ) : (
            <h1 className="text-xl sm:text-2xl font-bold">Search Products</h1>
          )}
        </div>

        <ProductGrid products={products} isLoading={isLoading} />

        {!isLoading && q && products.length === 0 && (
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-3">
              No products found for &ldquo;{q}&rdquo;
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Try different keywords or browse our categories
            </p>
            <Link href="/" className="text-primary hover:underline text-sm font-medium">
              Browse Categories →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-48 bg-muted rounded" />
          <div className="h-8 w-64 bg-muted rounded" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
