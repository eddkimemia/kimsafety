'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminBlogPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'blog'],
    queryFn: () => fetch('/api/admin/blog').then(r => r.json()),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetch(`/api/admin/blog/${id}`, { method: 'DELETE' }).then(r => r.json()),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin', 'blog'] }); toast.success('Post deleted'); },
  });

  const posts = data?.posts || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Blog Posts</h1>
        <Link href="/admin/blog/new" className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90">
          <Plus className="h-4 w-4" /> New Post
        </Link>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="p-3 font-medium">Title</th>
              <th className="p-3 font-medium">Author</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Date</th>
              <th className="p-3 font-medium w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post: any) => (
              <tr key={post.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-3 font-medium">{post.title}</td>
                <td className="p-3 text-gray-500">{post.author?.name || 'Unknown'}</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${post.published ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="p-3 text-gray-500 text-xs">{new Date(post.createdAt).toLocaleDateString()}</td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <Link href={`/admin/blog/${post.id}`} className="p-1.5 hover:bg-gray-100 rounded-lg"><Edit className="h-4 w-4 text-gray-500" /></Link>
                    <button onClick={() => { if (confirm('Delete this post?')) deleteMutation.mutate(post.id); }} className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4 text-red-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!isLoading && posts.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">No blog posts yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
