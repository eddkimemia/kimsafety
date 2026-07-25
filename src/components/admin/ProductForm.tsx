import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { RichTextEditor } from '@/components/admin/RichTextEditor';
import { Upload, ImageIcon, X, GripVertical, ArrowLeft, ArrowRight } from 'lucide-react';

interface ProductFormProps {
  product?: any;
  onSuccess: () => void;
}

export function ProductForm({ product, onSuccess }: ProductFormProps) {
  const [form, setForm] = useState({
    name: '', slug: '', description: '', shortDescription: '',
    howToUse: '', ingredients: '',
    price: '', originalPrice: '', image: '', images: '', categoryId: '',
    manufacturer: '', brand: '', dosageForm: '', packSize: '',
    activeIngredients: '', requiresPrescription: false, inStock: true,
    stockCount: '50', isFeatured: false, isBestseller: false,
    isNewArrival: false, discount: '', tags: '',
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const { data: categoriesData } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: () => fetch('/api/admin/categories').then(r => r.json()),
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '', slug: product.slug || '',
        description: product.description || '', shortDescription: product.shortDescription || '',
        howToUse: product.howToUse || '', ingredients: product.ingredients || '',
        price: String(product.price || ''), originalPrice: product.originalPrice ? String(product.originalPrice) : '',
        image: product.image || '', images: product.images || '', categoryId: product.categoryId || '',
        manufacturer: product.manufacturer || '', brand: product.brand || '',
        dosageForm: product.dosageForm || '', packSize: product.packSize || '',
        activeIngredients: product.activeIngredients || '',
        requiresPrescription: product.requiresPrescription || false,
        inStock: product.inStock !== false, stockCount: String(product.stockCount || '50'),
        isFeatured: product.isFeatured || false, isBestseller: product.isBestseller || false,
        isNewArrival: product.isNewArrival || false,
        discount: product.discount ? String(product.discount) : '', tags: product.tags || '',
      });
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = product ? `/api/admin/products/${product.id}` : '/api/admin/products';
      const method = product ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) { toast.success(product ? 'Product updated' : 'Product created'); onSuccess(); }
      else toast.error(data.error || 'Error');
    } catch { toast.error('Error saving product'); }
    finally { setLoading(false); }
  };

  const handleUpload = async (file: File, target: 'main' | 'gallery') => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Upload failed'); return; }
      if (target === 'main') {
        setForm(f => ({ ...f, image: data.url }));
      } else {
        const current = galleryList;
        setForm(f => ({ ...f, images: [...current, data.url].join(',') }));
      }
      toast.success('Image uploaded');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  const removeGalleryImage = (index: number) => {
    const urls = galleryList.filter((_, i) => i !== index);
    setForm(f => ({ ...f, images: urls.join(',') }));
  };

  const moveGalleryImage = (index: number, direction: -1 | 1) => {
    const urls = [...galleryList];
    const target = index + direction;
    if (target < 0 || target >= urls.length) return;
    [urls[index], urls[target]] = [urls[target], urls[index]];
    setForm(f => ({ ...f, images: urls.join(',') }));
  };

  const galleryList = form.images ? form.images.split(',').map(u => u.trim()).filter(Boolean) : [];

  const categories = categoriesData?.categories || [];

  const inputClass = "w-full h-10 px-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20";
  const labelClass = "block text-sm font-medium mb-1";
  const gridClass = "grid grid-cols-1 sm:grid-cols-2 gap-4";

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl bg-white rounded-xl border p-6 space-y-6">
      <div className={gridClass}>
        <div>
          <label className={labelClass}>Product Name *</label>
          <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Short Description</label>
        <input value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <RichTextEditor value={form.description} onChange={v => setForm(f => ({ ...f, description: v }))} placeholder="Full product description..." />
      </div>

      <div className={gridClass}>
        <div>
          <label className={labelClass}>How to Use</label>
          <RichTextEditor value={form.howToUse} onChange={v => setForm(f => ({ ...f, howToUse: v }))} placeholder="Dosage instructions, when to take..." minHeight={120} />
        </div>
        <div>
          <label className={labelClass}>Ingredients</label>
          <RichTextEditor value={form.ingredients} onChange={v => setForm(f => ({ ...f, ingredients: v }))} placeholder="Active and inactive ingredients..." minHeight={120} />
        </div>
      </div>

      <div className={gridClass}>
        <div>
          <label className={labelClass}>Price (KSh) *</label>
          <input required type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Original Price (KSh)</label>
          <input type="number" step="0.01" value={form.originalPrice} onChange={e => setForm({ ...form, originalPrice: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Discount (%)</label>
          <input type="number" step="0.01" value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Stock Count</label>
          <input type="number" value={form.stockCount} onChange={e => setForm({ ...form, stockCount: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div className={gridClass}>
        <div>
          <label className={labelClass}>Category *</label>
          <select required value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })} className={inputClass}>
            <option value="">Select category</option>
            {categories.map((cat: any) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Manufacturer</label>
          <input value={form.manufacturer} onChange={e => setForm({ ...form, manufacturer: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Brand</label>
          <input value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Dosage Form</label>
          <input value={form.dosageForm} onChange={e => setForm({ ...form, dosageForm: e.target.value })} className={inputClass} placeholder="e.g. Tablet, Syrup" />
        </div>
        <div>
          <label className={labelClass}>Pack Size</label>
          <input value={form.packSize} onChange={e => setForm({ ...form, packSize: e.target.value })} className={inputClass} placeholder="e.g. 30 tablets" />
        </div>
        <div>
          <label className={labelClass}>Active Ingredients</label>
          <input value={form.activeIngredients} onChange={e => setForm({ ...form, activeIngredients: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Main Image</label>
        <div className="flex items-start gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex gap-2">
              <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className={inputClass} placeholder="/uploads/products/example.jpg" />
              <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading} className="shrink-0 h-10 px-4 rounded-lg border text-sm font-medium hover:bg-gray-50 flex items-center gap-2 disabled:opacity-50">
                <Upload className="h-4 w-4" /> {uploading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) handleUpload(f, 'main'); }} className="hidden" />
            <p className="text-xs text-muted-foreground">Paste a URL or upload an image file</p>
          </div>
          {form.image && (
            <div className="shrink-0 h-20 w-20 rounded-lg border overflow-hidden bg-muted flex items-center justify-center">
              {form.image.startsWith('/') || form.image.startsWith('http') ? (
                <img src={form.image} alt="" className="h-full w-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              ) : (
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass}>Image Gallery</label>
        <div className="flex gap-2 mb-3">
          <button type="button" onClick={() => galleryInputRef.current?.click()} disabled={uploading} className="h-10 px-4 rounded-lg border text-sm font-medium hover:bg-gray-50 flex items-center gap-2 disabled:opacity-50">
            <Upload className="h-4 w-4" /> {uploading ? 'Uploading...' : 'Add Images'}
          </button>
          <input ref={galleryInputRef} type="file" accept="image/*" multiple onChange={e => { const files = Array.from(e.target.files || []); files.forEach(f => handleUpload(f, 'gallery')); }} className="hidden" />
        </div>
        {galleryList.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {galleryList.map((url, i) => (
              <div key={i} className="relative group aspect-square rounded-lg border overflow-hidden bg-muted">
                <img src={url} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                  {i > 0 && (
                    <button type="button" onClick={() => moveGalleryImage(i, -1)} className="h-7 w-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white"><ArrowLeft className="h-3.5 w-3.5" /></button>
                  )}
                  {i < galleryList.length - 1 && (
                    <button type="button" onClick={() => moveGalleryImage(i, 1)} className="h-7 w-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white"><ArrowRight className="h-3.5 w-3.5" /></button>
                  )}
                  <button type="button" onClick={() => removeGalleryImage(i)} className="h-7 w-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"><X className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">No gallery images yet</p>
        )}
      </div>

      <div>
        <label className={labelClass}>Tags (comma separated)</label>
        <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className={inputClass} placeholder="pain, fever, headache" />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.requiresPrescription} onChange={e => setForm({ ...form, requiresPrescription: e.target.checked })} className="rounded" /> Requires Prescription</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.inStock} onChange={e => setForm({ ...form, inStock: e.target.checked })} className="rounded" /> In Stock</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} className="rounded" /> Featured</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isBestseller} onChange={e => setForm({ ...form, isBestseller: e.target.checked })} className="rounded" /> Bestseller</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isNewArrival} onChange={e => setForm({ ...form, isNewArrival: e.target.checked })} className="rounded" /> New Arrival</label>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <button type="submit" disabled={loading} className="h-10 px-6 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
          {loading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
        </button>
        <button type="button" onClick={onSuccess} className="h-10 px-6 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
      </div>
    </form>
  );
}
