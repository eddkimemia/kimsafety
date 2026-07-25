'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Minus, Plus, AlertTriangle, Truck, ShieldCheck, FileText, ImageIcon, ChevronLeft, ChevronRight, ThumbsUp, Send } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { getWhatsAppLink, getCartWhatsAppMessage } from '@/lib/whatsapp';
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { useSafetyStore } from '@/store/safety-store';
import { ProductCard } from '@/components/safety/ProductCard';
import type { Product } from '@/lib/types';

function StarRating({ value, onChange, size = 'sm' }: { value: number; onChange?: (v: number) => void; size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : size === 'md' ? 'h-5 w-5' : 'h-7 w-7';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type={onChange ? 'button' : 'div'} disabled={!onChange}
          onClick={() => onChange?.(star)}
          className={`${onChange ? 'cursor-pointer hover:scale-110 transition-transform' : ''} ${cls}`}>
          <Star className={`w-full h-full ${star <= value ? 'fill-yellow-500 text-yellow-500' : 'fill-muted text-muted'}`} />
        </button>
      ))}
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { addToCart } = useSafetyStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: productData, isLoading } = useQuery<{ products: Product[] }>({
    queryKey: ['product', slug],
    queryFn: () => fetch(`/api/products?slug=${slug}&limit=1`).then((r) => r.json()),
  });

  const product = productData?.products[0];
  const images = product ? [product.image, ...((product.images || '').split(',').map((u: string) => u.trim()).filter(Boolean))].filter(Boolean) : [];

  const { data: relatedData } = useQuery<{ products: Product[] }>({
    queryKey: ['products', 'related', product?.categoryId],
    queryFn: () => fetch(`/api/products?category=${product?.category?.slug}&limit=4`).then((r) => r.json()),
    enabled: !!product?.category?.slug,
  });

  const relatedProducts = (relatedData?.products || []).filter((p) => p.id !== product?.id);

  useEffect(() => {
    if (product) document.title = `${product.name} | KimSafety Kenya`;
  }, [product?.name]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-48 bg-muted rounded" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-square bg-muted rounded-xl" />
            <div className="space-y-3">
              <div className="h-6 w-64 bg-muted rounded" />
              <div className="h-4 w-40 bg-muted rounded" />
              <div className="h-8 w-32 bg-muted rounded mt-4" />
              <div className="h-10 w-40 bg-muted rounded mt-2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Button onClick={() => router.push('/')} className="mt-4">
          Back to Home
        </Button>
      </div>
    );
  }

  const discount = product.discount || (product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart!', { description: `${quantity}x ${product.name}` });
    setQuantity(1);
  };

  const initials = product.name.split(' ').filter((_, i) => i < 2).map(w => w[0]).join('').toUpperCase();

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
            {product.category && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={`/category/${product.category.slug}`}>
                      {product.category.name}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="line-clamp-1 max-w-[200px]">{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <div className="aspect-square rounded-2xl border bg-muted/30 overflow-hidden relative">
              {images[selectedImage] ? (
                <img src={images[selectedImage]} alt={product.name} className="h-full w-full object-cover" />
              ) : product.image ? (
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
                  <span className="text-6xl font-bold text-primary/20">{initials}</span>
                </div>
              )}
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 text-white border-0 text-sm px-3 py-1">
                  -{discount}% OFF
                </Badge>
              )}
              {images.length > 1 && (
                <>
                  {selectedImage > 0 && (
                    <button onClick={() => setSelectedImage(p => p - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white transition-colors">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  )}
                  {selectedImage < images.length - 1 && (
                    <button onClick={() => setSelectedImage(p => p + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {images.map((url, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`shrink-0 h-16 w-16 rounded-lg border-2 overflow-hidden transition-all ${i === selectedImage ? 'border-primary ring-1 ring-primary' : 'border-transparent hover:border-gray-300'}`}>
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            {product.activeIngredients && (
              <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                <div className="shrink-0 rounded-lg border-2 border-primary bg-primary/5 p-2 text-center min-w-[80px]">
                  <p className="text-[10px] font-medium text-muted-foreground">Dosage Form</p>
                  <p className="text-xs font-semibold">{product.dosageForm || 'N/A'}</p>
                </div>
                <div className="shrink-0 rounded-lg border bg-muted/30 p-2 text-center min-w-[80px]">
                  <p className="text-[10px] font-medium text-muted-foreground">Pack Size</p>
                  <p className="text-xs font-semibold">{product.packSize || 'N/A'}</p>
                </div>
                <div className="shrink-0 rounded-lg border bg-muted/30 p-2 text-center min-w-[80px]">
                  <p className="text-[10px] font-medium text-muted-foreground">Stock</p>
                  <p className={`text-xs font-semibold ${product.inStock ? 'text-orange-600' : 'text-red-600'}`}>
                    {product.inStock ? `${product.stockCount} units` : 'Out of Stock'}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex flex-col"
          >
            {(product.brand || product.manufacturer) && (
              <p className="text-sm text-primary font-medium mb-1">
                {product.brand || product.manufacturer}
              </p>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{product.name}</h1>
            {product.manufacturer && product.brand && (
              <p className="text-sm text-muted-foreground mb-3">
                by {product.manufacturer}
              </p>
            )}

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(product.rating)
                        ? 'fill-yellow-500 text-yellow-500'
                        : 'fill-muted text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating > 0 ? `${product.rating} (${product.reviewCount} reviews)` : 'No reviews yet'}
              </span>
            </div>

            <Separator className="mb-4" />

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold">KSh {product.price.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through">
                  KSh {product.originalPrice.toLocaleString()}
                </span>
              )}
              {discount > 0 && (
                <Badge variant="secondary" className="bg-red-100 text-red-600 border-0">
                  Save KSh {(product.originalPrice! - product.price).toLocaleString()}
                </Badge>
              )}
            </div>

            {product.requiresPrescription && (
              <div className="flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 mb-4">
                <AlertTriangle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-800">Prescription Required</p>
                  <p className="text-xs text-blue-700">This product requires a valid prescription. Please upload it or bring it during delivery.</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4">
              {product.inStock ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  <span className="text-sm text-orange-700">In Stock</span>
                  <span className="text-xs text-muted-foreground">({product.stockCount} available)</span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="text-sm text-red-600">Out of Stock</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-r-none"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-l-none"
                  onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                  disabled={quantity >= product.stockCount}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                size="lg"
                className="flex-1 h-12 text-base font-semibold"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>

            <a
              href={getWhatsAppLink(
                `Hello! I'm interested in ${product.name} (${product.price.toLocaleString()} KSh). Is it available?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg border border-green-500/40 bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 transition-colors mb-4"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order via WhatsApp
            </a>

            <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
              <FileText className="h-3.5 w-3.5" />
              <span>Safety data sheet available on request</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="h-4 w-4 text-primary" />
                <span>Free delivery 2K+</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Genuine product</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 sm:mt-10">
          <Tabs defaultValue="description">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="how-to-use">How to Use</TabsTrigger>
              <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-4 rounded-xl border bg-card p-4 sm:p-6">
              {product.description ? (
                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: product.description }} />
              ) : (
                <p className="text-sm text-muted-foreground">No description available for this product.</p>
              )}
            </TabsContent>

            <TabsContent value="how-to-use" className="mt-4 rounded-xl border bg-card p-4 sm:p-6">
              {product.howToUse ? (
                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: product.howToUse }} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  Please follow the dosage instructions on the packaging or as directed by your healthcare provider.
                </p>
              )}
            </TabsContent>

            <TabsContent value="ingredients" className="mt-4 rounded-xl border bg-card p-4 sm:p-6">
              {product.ingredients ? (
                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: product.ingredients }} />
              ) : (
                <div className="space-y-3 text-sm">
                  {product.activeIngredients && (
                  <div>
                    <p className="font-medium text-muted-foreground">Active Ingredients</p>
                    <p className="mt-0.5">{product.activeIngredients}</p>
                  </div>
                )}
                {product.dosageForm && (
                  <div>
                    <p className="font-medium text-muted-foreground">Dosage Form</p>
                    <p className="mt-0.5">{product.dosageForm}</p>
                  </div>
                )}
                {product.packSize && (
                  <div>
                    <p className="font-medium text-muted-foreground">Pack Size</p>
                    <p className="mt-0.5">{product.packSize}</p>
                  </div>
                )}
                {!product.activeIngredients && !product.dosageForm && !product.packSize && (
                  <p className="text-muted-foreground">Ingredient details not available.</p>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 rounded-xl border bg-card p-4 sm:p-6">
            <ReviewSection productId={product.id} />
            </TabsContent>
          </Tabs>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold mb-4">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        <RelatedAccessories productId={product.id} productName={product.name} />
      </div>
    </div>
  );
}

function RelatedAccessories({ productId, productName }: { productId: string; productName: string }) {
  const keywords = productName.split(' ').slice(0, 3).join(' ');
  const { data } = useQuery<{ products: Product[] }>({
    queryKey: ['products', 'accessories', productId],
    queryFn: () => fetch(`/api/products?search=${encodeURIComponent(keywords)}&limit=4`).then((r) => r.json()),
    enabled: !!keywords,
  });
  const accessories = (data?.products || []).filter((p) => p.id !== productId);
  if (accessories.length === 0) return null;
  return (
    <div className="mt-10">
      <h2 className="text-lg font-bold mb-4">You May Also Need</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {accessories.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

function ReviewSection({ productId }: { productId: string }) {
  const queryClient = useQueryClient();
  const { token, user } = useSafetyStore();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const params = useParams();
  const slug = params.slug as string;

  const { data: reviewsData, isLoading } = useQuery<{ reviews: any[] }>({
    queryKey: ['reviews', productId],
    queryFn: () => fetch(`/api/products/${productId}/reviews`).then(r => r.json()),
  });

  const submitMutation = useMutation({
    mutationFn: async (body: { rating: number; comment: string }) => {
      const res = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit review');
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      queryClient.invalidateQueries({ queryKey: ['product', slug] });
      setRating(0);
      setComment('');
      toast.success('Review submitted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { toast.error('Please select a rating'); return; }
    submitMutation.mutate({ rating, comment });
  };

  const reviews = reviewsData?.reviews || [];

  if (isLoading) return <div className="animate-pulse space-y-3"><div className="h-16 bg-muted rounded" /><div className="h-16 bg-muted rounded" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">Customer Reviews</h3>
          <p className="text-sm text-muted-foreground">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="space-y-4 mb-6">
          {reviews.map((review: any) => (
            <div key={review.id} className="border-b pb-4 last:border-0">
              <div className="flex items-center gap-2 mb-1">
                <StarRating value={review.rating} />
                <span className="text-sm font-medium">{review.user.name}</span>
                <span className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
              {review.comment && <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>}
            </div>
          ))}
        </div>
      )}

      {user ? (
        <form onSubmit={handleSubmit} className="border-t pt-5 space-y-3">
          <h4 className="font-medium text-sm">Write a Review</h4>
          <div>
            <div className="flex items-center gap-1"
              onMouseLeave={() => setHoverRating(0)}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  className="cursor-pointer hover:scale-110 transition-transform">
                  <Star className={`h-6 w-6 ${star <= (hoverRating || rating) ? 'fill-yellow-500 text-yellow-500' : 'fill-muted text-muted'}`} />
                </button>
              ))}
            </div>
          </div>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder="Share your experience with this product (optional)"
            className="w-full h-24 px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
          <Button type="submit" size="sm" disabled={submitMutation.isPending || rating === 0}>
            <Send className="h-4 w-4 mr-1.5" />
            {submitMutation.isPending ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
      ) : (
        <div className="border-t pt-5 text-center">
          <p className="text-sm text-muted-foreground mb-2">Sign in to write a review</p>
          <Link href="/signin" className="text-sm font-medium text-primary hover:underline">Sign In</Link>
        </div>
      )}
    </div>
  );
}
