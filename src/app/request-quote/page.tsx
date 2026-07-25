'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Upload, FileText, Phone, ArrowLeft, Loader2, Send, User, Mail, Building2, Package, FileEdit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function RequestQuotePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    products: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileSelect = (selected: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(selected.type)) {
      toast.error('Invalid file type. Please upload JPG, PNG, or PDF.');
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      toast.error('File too large. Maximum size is 10MB.');
      return;
    }
    setFile(selected);
    setFileName(selected.name);
    setUploaded(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.products) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('company', form.company);
      fd.append('products', form.products);
      fd.append('notes', form.notes);
      if (file) fd.append('file', file);

      const res = await fetch('/api/quotes', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setUploaded(true);
      toast.success('Quote request submitted! Our team will get back to you shortly.');
    } catch (e: any) {
      toast.error(e.message || 'Submission failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileSelect(dropped);
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = () => { setIsDragOver(false); };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) handleFileSelect(selected);
  };

  return (
    <div className="view-transition">
      <div className="mx-auto max-w-3xl px-4 py-4 sm:py-6">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shopping
        </Link>

        {uploaded ? (
          <div className="rounded-xl border bg-card p-8 sm:p-12 text-center">
            <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-green-100 mb-4">
              <Send className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Quote Request Submitted!</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              Thank you! Our team will review your request and get back to you within 24 hours via email or phone.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => { setUploaded(false); setFileName(null); setFile(null); setForm({ name: '', email: '', phone: '', company: '', products: '', notes: '' }); }}>
                Submit Another
              </Button>
              <Link href="/">
                <Button>Continue Shopping</Button>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="rounded-xl border bg-card p-6 sm:p-8">
              <div className="text-center mb-6">
                <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-primary/10 mb-4">
                  <FileText className="h-7 w-7 text-primary" />
                </div>
                <h1 className="text-2xl font-bold">Request a Quote</h1>
                <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
                  Fill in your details and tell us what safety products you need. We will get back to you with a competitive quote.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Kamau"
                      className="w-full h-10 rounded-lg border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full h-10 rounded-lg border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+254 712 345 678"
                      className="w-full h-10 rounded-lg border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Company (Optional)</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      className="w-full h-10 rounded-lg border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-1.5">
                  Products You Need <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Package className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <textarea
                    name="products"
                    value={form.products}
                    onChange={handleChange}
                    placeholder="List the safety products you need, including quantities if known. E.g.: 10x Safety Helmets (blue), 50x Nitrile Gloves (size L), 5x Fire Extinguishers (9kg)..."
                    rows={3}
                    className="w-full rounded-lg border border-input bg-background pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-1.5">Additional Notes (Optional)</label>
                <div className="relative">
                  <FileEdit className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special requirements, delivery instructions, or preferences..."
                    rows={2}
                    className="w-full rounded-lg border border-input bg-background pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-1.5">Attach Document (Optional)</label>
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                    isDragOver
                      ? 'border-primary bg-primary/5'
                      : fileName
                        ? 'border-green-300 bg-green-50'
                        : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    onChange={handleInputChange}
                  />
                  {fileName ? (
                    <div className="flex items-center justify-center gap-2">
                      <FileText className="h-5 w-5 text-green-600" />
                      <p className="text-sm font-medium text-green-700">{fileName}</p>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setFile(null); setFileName(null); }}
                        className="text-xs text-muted-foreground hover:text-red-500 ml-2"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Drag & drop or <span className="text-primary underline">browse</span> a specification document
                      </p>
                      <p className="text-xs text-muted-foreground">JPG, PNG, PDF (max 10MB)</p>
                    </div>
                  )}
                </div>
              </div>

              <Button type="submit" disabled={uploading} size="lg" className="w-full h-12 text-base">
                {uploading ? (
                  <><Loader2 className="h-5 w-5 mr-2 animate-spin" /> Submitting...</>
                ) : (
                  <><Send className="h-5 w-5 mr-2" /> Submit Quote Request</>
                )}
              </Button>
            </div>

            <div className="mt-6 rounded-lg bg-muted/50 p-4 flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Prefer to call or WhatsApp?</p>
                <p className="text-xs text-muted-foreground">
                  Call us at{' '}
                  <a href="tel:+254700123456" className="text-primary hover:underline">
                    +254 700 123 456
                  </a>{' '}
                  or send a message on WhatsApp for a faster response.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
