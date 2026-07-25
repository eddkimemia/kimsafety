'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Message sent! We will get back to you shortly.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast.error('Failed to send. Please try again.');
    }
    setSending(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Contact Us</h1>
      <p className="text-sm text-muted-foreground mb-8">We&apos;re here to help 24/7</p>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div><p className="font-medium text-sm">Phone</p><a href="tel:+254700123456" className="text-sm text-muted-foreground hover:text-primary">+254 700 123 456</a></div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div><p className="font-medium text-sm">Email</p><a href="mailto:info@kimsafety.co.ke" className="text-sm text-muted-foreground hover:text-primary">info@kimsafety.co.ke</a></div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div><p className="font-medium text-sm">Location</p><p className="text-sm text-muted-foreground">Kenyatta Avenue, Nairobi CBD, Kenya</p></div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div><p className="font-medium text-sm">Hours</p><p className="text-sm text-muted-foreground">Mon-Sat: 8AM-9PM · Sun: 9AM-6PM</p></div>
          </div>
          <a
            href="https://wa.me/254700123456?text=Hello%20KimSafety!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 p-4 text-white hover:bg-green-700 transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="font-medium">Chat on WhatsApp</span>
          </a>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6">
          <h2 className="font-semibold">Send Us a Message</h2>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <Button type="submit" disabled={sending} className="w-full">
            <Send className="h-4 w-4 mr-1" /> {sending ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </div>
    </div>
  );
}
