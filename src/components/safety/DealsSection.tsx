'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useSafetyStore } from '@/store/safety-store';
import { toast } from 'sonner';
import type { Product } from '@/lib/types';

export function DealsSection({ expanded = false }: { expanded?: boolean }) {
  const { addToCart } = useSafetyStore();

  const { data, isLoading } = useQuery<{ products: Product[] }>({
    queryKey: ['products', 'deals'],
    queryFn: () => fetch('/api/products?limit=20').then((r) => r.json()),
  });

  const allProducts = data?.products || [];
  const deals = allProducts.filter(
    (p) => p.originalPrice && p.originalPrice > p.price
  ).slice(0, expanded ? 20 : 4);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success('Added to cart!', { description: product.name });
  };

  const getDiscount = (product: Product) => {
    if (product.discount) return product.discount;
    if (product.originalPrice) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    }
    return 0;
  };

  return (
    <section className={`py-8 sm:py-12 ${expanded ? '' : 'bg-muted/30'}`}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/90 p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                🔥 Today&apos;s Deals
              </h2>
              <p className="text-white/70 text-sm mt-0.5">Grab these offers before they expire!</p>
            </div>
            <div className="mt-3 sm:mt-0 flex items-center gap-2 text-sm">
              <span className="text-white/70">Ends in</span>
              <span className="font-mono font-bold bg-white/10 px-3 py-1 rounded-lg text-orange-300">
                23:59:59
              </span>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: expanded ? 8 : 4 }).map((_, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-4 animate-pulse h-48" />
              ))}
            </div>
          ) : deals.length === 0 ? (
            <p className="text-white/70 text-center py-8">No deals available right now. Check back soon!</p>
          ) : (
            <>
              {/* Mobile: scrollable */}
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 sm:hidden">
                {deals.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="min-w-[240px] w-[240px] shrink-0 bg-white rounded-xl p-4 text-foreground"
                  >
                    <DealCard product={product} discount={getDiscount(product)} onAddToCart={handleAddToCart} />
                  </motion.div>
                ))}
              </div>
              {/* Desktop: grid */}
              <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4">
                {deals.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-xl p-4 text-foreground"
                  >
                    <DealCard product={product} discount={getDiscount(product)} onAddToCart={handleAddToCart} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function DealCard({ product, discount, onAddToCart }: { product: Product; discount: number; onAddToCart: (p: Product) => void }) {
  return (
    <>
      <div className="flex items-start justify-between mb-2">
        <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
          -{discount}% OFF
        </span>
        <span className="text-xs text-muted-foreground line-through">
          KSh {product.originalPrice?.toLocaleString()}
        </span>
      </div>
      <h3 className="text-sm font-semibold mb-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
      {product.brand && (
        <p className="text-xs text-muted-foreground mb-2">{product.brand}</p>
      )}
      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-bold text-primary">
          KSh {product.price.toLocaleString()}
        </span>
        <Button
          size="sm"
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          className="h-8 text-xs"
        >
          {product.inStock ? 'Shop Now' : 'Out of Stock'}
        </Button>
      </div>
    </>
  );
}