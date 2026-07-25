'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { RichTextEditor } from '@/components/admin/RichTextEditor';
import { Upload, ImageIcon } from 'lucide-react';

export default function EditBlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'blog', id],
    queryFn: () => fetch(`/api/admin/blog/${id}`).then(r => r.json()),
  });

  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', image: '', published: false, category: '' });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (data?.post) {
      setForm({
        title: data.post.title, slug: data.post.slug, excerpt: data.post.excerpt || '',
        content: data.post.content, image: data.post.image || '', published: data.post.published, category: data.post.category || '',
      });
    }
  }, [data]);

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok) { setForm(f => ({ ...f, image: data.url })); toast.success('Image uploaded'); }
      else toast.error(data.error || 'Upload failed');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); if (fileInputRef.current) fileInputRef.current.value = ''; }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/blog/${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      if (res.ok) { toast.success('Post updated'); router.push('/admin/blog'); }
      else { const d = await res.json(); toast.error(d.error || 'Error'); }
    } catch { toast.error('Error'); } finally { setLoading(false); }
  };

  if (isLoading) return <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />;
  if (!data?.post) return <p>Post not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Blog Post</h1>
      <form onSubmit={handleSubmit} className="max-w-4xl bg-white rounded-xl border p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Health, Wellness" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Excerpt</label>
          <textarea value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} rows={2}
            className="w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <RichTextEditor value={form.content} onChange={v => setForm({ ...form, content: v })} placeholder="Write your blog post here..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Featured Image</label>
          <div className="flex items-start gap-4">
            <div className="flex-1 space-y-2">
              <div className="flex gap-2">
                <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="/uploads/products/example.jpg" />
                <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading}
                  className="shrink-0 h-10 px-4 rounded-lg border text-sm font-medium hover:bg-gray-50 flex items-center gap-2 disabled:opacity-50">
                  <Upload className="h-4 w-4" /> {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) handleImageUpload(f); }} className="hidden" />
            </div>
            {form.image && (
              <div className="shrink-0 h-16 w-16 rounded-lg border overflow-hidden bg-muted flex items-center justify-center">
                <img src={form.image} alt="" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} className="rounded" />
          Published
        </label>
        <button type="submit" disabled={loading} className="h-10 px-6 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
