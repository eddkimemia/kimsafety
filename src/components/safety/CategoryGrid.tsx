'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronRight, Shield, Flame, Cross, Triangle, TriangleAlert, ArrowUp, Zap, Wind, Factory, HeartPulse, FlaskConical, Sparkles, Eye, Package } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Category } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = {
  Shield, Flame, Cross, Triangle, TriangleAlert, ArrowUp, Zap, Wind,
  Factory, HeartPulse, Flask: FlaskConical, Sparkles, Eye,
};

function renderCategoryIcon(iconName: string, className: string) {
  const IconComponent = iconMap[iconName] || Package;
  return React.createElement(IconComponent, { className });
}

function CategoryCard({ category, index }: { category: Category; index: number }) {
  const router = useRouter();

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      onClick={() => router.push(`/category/${category.slug}`)}
      className="group flex flex-col items-center gap-2.5 rounded-xl border bg-card p-4 sm:p-5 hover:shadow-md hover:border-primary/30 transition-all duration-200 min-w-[130px] sm:min-w-0 shrink-0"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
        {renderCategoryIcon(category.icon, 'h-6 w-6')}
      </div>
      <div className="text-center">
        <p className="text-sm font-medium leading-tight">{category.name}</p>
        {category._count && (
          <p className="text-xs text-muted-foreground mt-0.5">{category._count.products} items</p>
        )}
      </div>
    </motion.button>
  );
}

export function CategoryGrid() {
  const router = useRouter();

  const { data, isLoading } = useQuery<{ categories: Category[] }>({
    queryKey: ['categories'],
    queryFn: () => fetch('/api/categories').then((r) => r.json()),
  });

  const categories = data?.categories || [];

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Shop by Category</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Find what you need</p>
          </div>
          <button
            onClick={() => router.push('/search')}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            View All <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2.5 p-4">
                <Skeleton className="h-12 w-12 rounded-xl" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Mobile: Horizontal scroll */}
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 sm:hidden">
              {categories.map((cat, i) => (
                <CategoryCard key={cat.id} category={cat} index={i} />
              ))}
            </div>
            {/* Desktop: Grid */}
            <div className="hidden sm:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {categories.map((cat, i) => (
                <CategoryCard key={cat.id} category={cat} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}