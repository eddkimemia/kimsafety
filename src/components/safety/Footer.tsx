'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon } from '@/components/ui/social-icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Category } from '@/lib/types';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const { data: catData } = useQuery<{ categories: Category[] }>({
    queryKey: ['categories'],
    queryFn: () => fetch('/api/categories').then((r) => r.json()),
  });

  const topCategories = (catData?.categories || []).slice(0, 6);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      toast.success(data.message || 'Subscribed successfully!');
      setEmail('');
    } catch {
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Subscribe to Our Newsletter</h3>
              <p className="text-sm text-white/70 mt-0.5">
                Get safety tips, exclusive deals, and new product updates
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="md:w-72 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus-visible:ring-primary/30"
              />
              <Button
                type="submit"
                disabled={subscribing}
                variant="secondary"
                className="shrink-0"
              >
                {subscribing ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image src="/afya-logo.png" alt="KimSafety" width={32} height={32} className="h-8 w-8" />
              <span className="text-lg font-bold">KimSafety</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed mb-4">
              Your trusted safety equipment partner in Kenya. Quality PPE, workplace safety products, and fast delivery across all 47 counties.
            </p>
            <div className="flex items-center gap-2">
              <a href="https://facebook.com/kimsafetyke" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg text-background/60 hover:text-background hover:bg-white/10 transition-colors" aria-label="Facebook">
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a href="https://twitter.com/kimsafetyke" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg text-background/60 hover:text-background hover:bg-white/10 transition-colors" aria-label="X (Twitter)">
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a href="https://instagram.com/kimsafetyke" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg text-background/60 hover:text-background hover:bg-white/10 transition-colors" aria-label="Instagram">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com/company/kimsafetyke" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg text-background/60 hover:text-background hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {topCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/request-quote"
                  className="text-sm text-background/60 hover:text-background transition-colors"
                >
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-background/60 hover:text-background transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-sm text-background/60 hover:text-background transition-colors">Safety Blog</Link></li>
              <li><Link href="/faq" className="text-sm text-background/60 hover:text-background transition-colors">FAQ</Link></li>
              <li><Link href="/delivery-info" className="text-sm text-background/60 hover:text-background transition-colors">Delivery Info</Link></li>
              <li><Link href="/return-policy" className="text-sm text-background/60 hover:text-background transition-colors">Return Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-background/60 hover:text-background transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/contact" className="text-sm text-background/60 hover:text-background transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span className="text-sm text-background/60">
                  <a href="tel:+254700123456" className="hover:text-background transition-colors">
                    +254 700 123 456
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span className="text-sm text-background/60">
                  <a href="mailto:info@kimsafety.co.ke" className="hover:text-background transition-colors">
                    info@kimsafety.co.ke
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span className="text-sm text-background/60">
                  Kenyatta Avenue, Nairobi CBD,<br /> Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <div className="text-sm text-background/60">
                  <p>Mon - Sat: 8:00 AM - 9:00 PM</p>
                  <p>Sun: 9:00 AM - 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-400" />
                <a href="https://wa.me/254700123456" target="_blank" rel="noopener noreferrer" className="text-sm text-background/60 hover:text-background transition-colors">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-background/50">
          <p>&copy; {new Date().getFullYear()} KimSafety Kenya. All rights reserved.</p>
          <p>Certified safety equipment supplier — Kenya</p>
          <div className="flex items-center gap-3">
            <span className="font-medium text-background/70">M-Pesa</span>
            <span>Visa</span>
            <span>Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
