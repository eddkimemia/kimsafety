'use client';

import { ShieldCheck, BadgeCheck, Truck, Clock } from 'lucide-react';

const trusts = [
  {
    icon: ShieldCheck,
    title: 'Certified Quality',
    description: 'All products meet international safety standards',
  },
  {
    icon: BadgeCheck,
    title: 'Genuine Products',
    description: '100% authentic safety equipment from trusted brands',
  },
  {
    icon: Truck,
    title: 'Free Delivery 2K+',
    description: 'Free shipping on orders above KSh 2,000',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer assistance via phone & chat',
  },
];

export function TrustSection() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {trusts.map((item) => (
            <div
              key={item.title}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 rounded-xl border bg-card p-4 sm:p-5 text-center sm:text-left"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}