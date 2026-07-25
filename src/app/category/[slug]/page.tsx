'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { SlidersHorizontal } from 'lucide-react';
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ProductGrid } from '@/components/safety/ProductGrid';
import type { Product, Category } from '@/lib/types';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [sortBy, setSortBy] = useState<string>('relevance');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [prescriptionOnly, setPrescriptionOnly] = useState(false);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  const { data: catData } = useQuery<{ categories: Category[] }>({
    queryKey: ['categories'],
    queryFn: () => fetch('/api/categories').then((r) => r.json()),
  });

  const selectedCategory = catData?.categories.find((c) => c.slug === slug);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    params.set('category', slug);
    if (sortBy !== 'relevance') params.set('sortBy', sortBy);
    if (inStockOnly) params.set('inStockOnly', 'true');
    if (prescriptionOnly) params.set('prescriptionOnly', 'true');
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    params.set('limit', '30');
    return params.toString();
  }, [slug, sortBy, inStockOnly, prescriptionOnly, minPrice, maxPrice]);

  const { data, isLoading } = useQuery<{ products: Product[]; total: number }>({
    queryKey: ['products', 'category', queryParams],
    queryFn: () => fetch(`/api/products?${queryParams}`).then((r) => r.json()),
  });

  const products = data?.products || [];
  const total = data?.total || 0;
  const hasActiveFilters = sortBy !== 'relevance' || inStockOnly || prescriptionOnly || !!minPrice || !!maxPrice;

  const resetFilters = () => {
    setSortBy('relevance');
    setInStockOnly(false);
    setPrescriptionOnly(false);
    setMinPrice('');
    setMaxPrice('');
  };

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
              <BreadcrumbPage>{selectedCategory?.name || 'Category'}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:hidden flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="h-2 w-2 rounded-full bg-primary" />
              )}
            </Button>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters} className="text-xs">
                Clear all
              </Button>
            )}
          </div>

          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-56 shrink-0`}>
            <div className="sticky top-[140px] space-y-5 rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">Filters</h3>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="text-xs text-primary hover:underline">
                    Clear all
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground">Sort By</Label>
                <Select
                  value={sortBy}
                  onValueChange={setSortBy}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground">Price Range (KSh)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="h-8 text-sm"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="h-8 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="instock" className="text-sm">In Stock Only</Label>
                <Switch
                  id="instock"
                  checked={inStockOnly}
                  onCheckedChange={setInStockOnly}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="prescription" className="text-sm">Prescription Only</Label>
                <Switch
                  id="prescription"
                  checked={prescriptionOnly}
                  onCheckedChange={setPrescriptionOnly}
                />
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold">{selectedCategory?.name || 'Products'}</h1>
                {selectedCategory?.description && (
                  <p className="text-sm text-muted-foreground mt-0.5">{selectedCategory.description}</p>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{total} products</p>
            </div>

            <div className="hidden lg:flex items-center gap-2 mb-4">
              <span className="text-sm text-muted-foreground">Sort:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <ProductGrid products={products} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
