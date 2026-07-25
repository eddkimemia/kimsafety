'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminCategoriesPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: () => fetch('/api/admin/categories').then(r => r.json()),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetch(`/api/admin/categories/${id}`, { method: 'DELETE' }).then(r => r.json()),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      if (data.error) toast.error(data.error); else toast.success('Category deleted');
    },
  });

  const categories = data?.categories || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categories</h1>
        <Link href="/admin/categories/new" className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add Category
        </Link>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Slug</th>
              <th className="p-3 font-medium">Icon</th>
              <th className="p-3 font-medium">Order</th>
              <th className="p-3 font-medium">Active</th>
              <th className="p-3 font-medium w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat: any) => (
              <tr key={cat.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-3 font-medium">{cat.name}</td>
                <td className="p-3 text-gray-500">{cat.slug}</td>
                <td className="p-3">{cat.icon}</td>
                <td className="p-3">{cat.sortOrder}</td>
                <td className="p-3">{cat.isActive ? <span className="text-orange-600">Yes</span> : <span className="text-red-500">No</span>}</td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <Link href={`/admin/categories/${cat.id}`} className="p-1.5 hover:bg-gray-100 rounded-lg"><Edit className="h-4 w-4 text-gray-500" /></Link>
                    <button onClick={() => { if (confirm('Delete this category?')) deleteMutation.mutate(cat.id); }} className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4 text-red-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
