'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Search, X, TrendingUp, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useSafetyStore } from '@/store/safety-store';

interface Suggestion {
  id: string;
  name: string;
  slug: string;
  price: number;
  image?: string;
  brand?: string;
}

export function SearchAutocomplete() {
  const router = useRouter();
  const { searchQuery, setSearchQuery } = useSafetyStore();
  const [value, setValue] = useState(searchQuery);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [trending, setTrending] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(searchQuery);
  }, [searchQuery]);

  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.length < 2) { setSuggestions([]); setOpen(false); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search/suggestions?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setSuggestions(data.suggestions || []);
      setTrending(data.trending || []);
      setOpen(true);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchSuggestions(value), 200);
    return () => clearTimeout(timer);
  }, [value, fetchSuggestions]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = value.trim();
    if (!q) return;
    setSearchQuery(q);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleSelect = (slug: string) => {
    setOpen(false);
    router.push(`/product/${slug}`);
  };

  return (
    <div ref={ref} className="relative flex-1 max-w-xl mx-4 hidden lg:block">
      <form onSubmit={handleSearch}>
        <div className="relative flex w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => { if (suggestions.length > 0 || trending.length > 0) setOpen(true); }}
            placeholder="Search safety products, PPE, equipment..."
            className="pl-10 pr-4 rounded-r-none h-10"
          />
          {value && (
            <button
              type="button"
              onClick={() => { setValue(''); setSearchQuery(''); setSuggestions([]); inputRef.current?.focus(); }}
              className="absolute right-16 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <Button type="submit" className="rounded-l-none h-10 px-6">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>
      </form>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 rounded-xl border bg-card shadow-lg z-50 overflow-hidden">
          {suggestions.length > 0 && (
            <div className="py-1">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSelect(s.slug)}
                  className="flex w-full items-center gap-3 px-3 py-2 hover:bg-muted/50 transition-colors text-left"
                >
                  {s.image ? (
                    <img src={s.image} alt="" className="h-10 w-10 rounded-md object-cover" />
                  ) : (
                    <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                      {s.name[0]}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.brand || ''} · KSh {s.price.toLocaleString()}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
          {suggestions.length === 0 && trending.length > 0 && (
            <div className="p-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                <TrendingUp className="h-3 w-3" /> Trending
              </div>
              <div className="flex flex-wrap gap-1.5">
                {trending.map((t) => (
                  <button
                    key={t}
                    onClick={() => { setValue(t); handleSearch(); }}
                    className="rounded-full bg-muted px-2.5 py-1 text-xs hover:bg-muted/80 transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
