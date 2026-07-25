'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Star, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminReviewsPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<any>({
    queryKey: ['admin', 'reviews'],
    queryFn: () => fetch('/api/admin/reviews').then(r => {
      if (r.status === 401) { window.location.href = '/admin/login'; return {}; }
      return r.json();
    }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch('/api/admin/reviews', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error('Failed to delete');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'reviews'] });
      toast.success('Review deleted');
    },
    onError: () => toast.error('Failed to delete review'),
  });

  const reviews = data?.reviews || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Reviews</h1>
          <p className="text-sm text-muted-foreground">{reviews.length} total reviews</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="h-20 bg-muted rounded-lg animate-pulse" />)}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">No reviews yet.</div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review: any) => (
            <div key={review.id} className="bg-white rounded-lg border p-4 flex items-start gap-4">
              <div className="shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                {review.user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{review.user.name}</span>
                  <div className="flex items-center">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`h-3 w-3 ${s <= review.rating ? 'fill-yellow-500 text-yellow-500' : 'fill-muted text-muted'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <Link href={`/product/${review.product.slug}`} className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-0.5">
                  {review.product.name} <ExternalLink className="h-3 w-3" />
                </Link>
                {review.comment && <p className="text-sm mt-1">{review.comment}</p>}
                <p className="text-xs text-muted-foreground mt-1">{review.user.email}</p>
              </div>
              <button onClick={() => { if (confirm('Delete this review?')) deleteMutation.mutate(review.id); }}
                className="shrink-0 h-8 w-8 rounded-lg border flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
