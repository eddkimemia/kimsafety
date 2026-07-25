'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function EditCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'category', id],
    queryFn: () => fetch(`/api/admin/categories/${id}`).then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); }),
  });

  const [form, setForm] = useState<{ name: string; slug: string; description: string; icon: string; image: string; sortOrder: string; isActive: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data?.category && !form) {
      const c = data.category;
      setForm({ name: c.name, slug: c.slug, description: c.description || '', icon: c.icon || '', image: c.image || '', sortOrder: String(c.sortOrder), isActive: c.isActive });
    }
  }, [data]);

  if (isLoading) return <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />;
  if (!data?.category && !form) return <p>Category not found</p>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      if (res.ok) { toast.success('Category updated'); router.push('/admin/categories'); }
      else { const d = await res.json(); toast.error(d.error || 'Error'); }
    } catch { toast.error('Error'); } finally { setLoading(false); }
  };

  if (!form) return null;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Category</h1>
      <form onSubmit={handleSubmit} className="max-w-lg bg-white rounded-xl border p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3}
            className="w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Icon</label>
            <input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="/uploads/..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Sort Order</label>
            <input type="number" value={form.sortOrder} onChange={e => setForm({ ...form, sortOrder: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
          Active
        </label>
        <button type="submit" disabled={loading} className="h-10 px-6 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
