'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Search, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function BlogSidebar() {
  const { data } = useQuery<{ posts: any[] }>({
    queryKey: ['blog', 'public'],
    queryFn: () => fetch('/api/blog').then(r => r.json()),
  });
  const { data: productsData } = useQuery<{ products: any[] }>({
    queryKey: ['products', 'featured'],
    queryFn: () => fetch('/api/products?featured=true&limit=4').then(r => r.json()),
  });
  const router = useRouter();
  const [search, setSearch] = useState('');
  const posts = data?.posts || [];
  const products = productsData?.products?.filter((p: any) => p.inStock) || [];

  const categories = [...new Set(posts.map((p: any) => p.category).filter(Boolean))] as string[];
  const recentPosts = posts.slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/search?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <aside className="space-y-6">
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search blog..."
          className="w-full h-10 pl-9 pr-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </form>

      {categories.length > 0 && (
        <div className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold mb-2">Categories</h3>
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <Link
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className="text-xs rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary hover:bg-primary/20 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      )}

      {recentPosts.length > 0 && (
        <div className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold mb-3">Recent Posts</h3>
          <div className="space-y-3">
            {recentPosts.map((post: any) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                <p className="text-xs text-muted-foreground mb-0.5">
                  {new Date(post.createdAt).toLocaleDateString('en-KE', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
                <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">{post.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {products.length > 0 && (
        <div className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold mb-3">Shop Products</h3>
          <div className="space-y-3">
            {products.map((product: any) => (
              <Link key={product.id} href={`/product/${product.slug}`} className="flex items-start gap-3 group">
                <div className="shrink-0 h-12 w-12 rounded-lg border bg-muted overflow-hidden">
                  <img src={(product.images || '').split(',')[0]?.trim() || product.image || '/placeholder.svg'} alt={product.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2 leading-tight">{product.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">KSh {Number(product.price).toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/search?featured=true" className="mt-3 block text-xs font-medium text-primary hover:underline">
            View all products →
          </Link>
        </div>
      )}

      <div className="rounded-xl border bg-gradient-to-br from-primary/5 to-primary/10 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Mail className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Stay Updated</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Get health tips and news delivered to your inbox.</p>
        <Link
          href="/#newsletter"
          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          Subscribe to Newsletter <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </aside>
  );
}
