'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Plus, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useSafetyStore } from '@/store/safety-store';
import type { Product } from '@/lib/types';

function ProductImagePlaceholder({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .filter((_, i) => i < 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
      <span className="text-2xl font-bold text-primary/30">{initials}</span>
    </div>
  );
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3.5 w-3.5 ${
              star <= Math.round(rating)
                ? 'fill-primary text-primary'
                : 'fill-muted text-muted'
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground">({count})</span>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useSafetyStore();
  const discount = product.discount || (product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product);
    toast.success('Added to cart!', { description: product.name });
  };

  return (
    <div
      className="product-card group relative flex flex-col rounded-xl border bg-card overflow-hidden cursor-pointer"
      onClick={() => router.push(`/product/${product.slug}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
        ) : (
          <ProductImagePlaceholder name={product.name} />
        )}

        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 hover:bg-red-500 border-0">
            -{discount}%
          </Badge>
        )}

        {product.requiresPrescription && (
          <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 border-0 prescription-badge">
            Rx
          </Badge>
        )}

        <button
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
          aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isInWishlist(product.id)
                ? 'fill-red-500 text-red-500'
                : 'text-muted-foreground'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3 gap-1.5">
        {(product.brand || product.manufacturer) && (
          <p className="text-[11px] text-muted-foreground truncate">
            {product.brand || product.manufacturer}
          </p>
        )}

        <h3 className="text-sm font-medium leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {product.rating > 0 && (
          <StarRating rating={product.rating} count={product.reviewCount} />
        )}

        <div className="mt-auto pt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold">
              KSh {product.price.toLocaleString()}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                KSh {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {product.inStock ? (
            <Button
              size="sm"
              className="w-full mt-2 h-8 text-xs gap-1"
              onClick={handleAddToCart}
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Cart
            </Button>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              className="w-full mt-2 h-8 text-xs"
              disabled
            >
              Out of Stock
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
