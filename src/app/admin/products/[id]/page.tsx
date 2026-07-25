'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ProductForm } from '@/components/admin/ProductForm';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'product', id],
    queryFn: () => fetch(`/api/admin/products/${id}`).then(r => r.json()),
  });

  if (isLoading) return <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />;
  if (!data?.product) return <p>Product not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      <ProductForm product={data.product} onSuccess={() => router.push('/admin/products')} />
    </div>
  );
}
