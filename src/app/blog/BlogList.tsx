'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';

const fallbackPosts = [
  { slug: 'how-to-boost-immunity-naturally', title: 'How to Boost Your Immunity Naturally', excerpt: 'Discover natural ways to strengthen your immune system with vitamins, diet, and lifestyle changes.', createdAt: '2025-06-15', category: 'Wellness' },
  { slug: 'managing-diabetes-in-kenya', title: 'Managing Diabetes in Kenya: A Complete Guide', excerpt: 'Everything you need to know about diabetes management, from monitoring to medication and diet.', createdAt: '2025-06-10', category: 'Diabetes' },
  { slug: 'understanding-your-blood-pressure-numbers', title: 'Understanding Your Blood Pressure Numbers', excerpt: 'Learn what blood pressure readings mean and how to maintain healthy levels.', createdAt: '2025-06-05', category: 'Heart Health' },
  { slug: 'cold-vs-flu-know-the-difference', title: 'Cold vs Flu: Know the Difference', excerpt: 'Learn to distinguish between common cold and influenza symptoms for proper treatment.', createdAt: '2025-05-28', category: 'Cold & Flu' },
  { slug: 'prenatal-vitamins-essential-nutrients-for-pregnancy', title: 'Prenatal Vitamins: Essential Nutrients for Pregnancy', excerpt: 'Guide to essential vitamins and minerals for a healthy pregnancy.', createdAt: '2025-05-20', category: 'Maternal Health' },
  { slug: 'first-aid-kit-essentials-for-kenyan-homes', title: 'First Aid Kit Essentials for Kenyan Homes', excerpt: 'What every Kenyan home should have in their first aid kit for emergencies.', createdAt: '2025-05-15', category: 'First Aid' },
];

export function BlogList() {
  const { data, isLoading } = useQuery<{ posts: any[] }>({
    queryKey: ['blog', 'public'],
    queryFn: () => fetch('/api/blog').then(r => r.json()),
  });

  const posts = data?.posts && data.posts.length > 0 ? data.posts : fallbackPosts;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="rounded-xl border bg-card p-5 animate-pulse">
            <div className="h-4 w-24 bg-muted rounded mb-3" />
            <div className="h-5 w-3/4 bg-muted rounded mb-2" />
            <div className="h-4 w-full bg-muted rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post: any) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="block rounded-xl border bg-card p-4 sm:p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            {post.category && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">{post.category}</span>
            )}
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.createdAt).toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
          <h2 className="text-base sm:text-lg font-semibold mb-1">{post.title}</h2>
          <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
