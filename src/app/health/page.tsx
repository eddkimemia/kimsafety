'use client';

import Link from 'next/link';
import { Shield, Flame, Cross, Triangle, TriangleAlert, ArrowUp, Zap, Wind, Factory, HeartPulse, FlaskConical, Sparkles, Eye } from 'lucide-react';

const concerns = [
  { slug: 'ppe', name: 'Personal Protective Equipment', icon: Shield, count: '50+ products' },
  { slug: 'fire-safety', name: 'Fire Safety', icon: Flame, count: '20+ products' },
  { slug: 'first-aid', name: 'First Aid & Emergency', icon: Cross, count: '15+ products' },
  { slug: 'road-safety', name: 'Road Safety', icon: Triangle, count: '12+ products' },
  { slug: 'workplace-safety', name: 'Workplace Safety', icon: TriangleAlert, count: '20+ products' },
  { slug: 'working-at-height', name: 'Working at Height', icon: ArrowUp, count: '10+ products' },
  { slug: 'electrical-safety', name: 'Electrical Safety', icon: Zap, count: '10+ products' },
  { slug: 'gas-detection', name: 'Gas Detection', icon: Wind, count: '8+ products' },
  { slug: 'industrial-safety', name: 'Industrial Safety', icon: Factory, count: '15+ products' },
  { slug: 'healthcare-safety', name: 'Healthcare Safety', icon: HeartPulse, count: '15+ products' },
  { slug: 'laboratory-safety', name: 'Laboratory Safety', icon: FlaskConical, count: '12+ products' },
  { slug: 'cleaning-hygiene', name: 'Cleaning & Hygiene', icon: Sparkles, count: '10+ products' },
  { slug: 'security-equipment', name: 'Security Equipment', icon: Eye, count: '10+ products' },
];

export default function SafetyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Shop by Safety Category</h1>
        <p className="text-sm text-muted-foreground mt-1">Find safety products for your specific needs</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {concerns.map((c) => (
          <Link
            key={c.slug}
            href={`/health/${c.slug}`}
            className="flex flex-col items-center gap-2.5 rounded-xl border bg-card p-4 sm:p-5 hover:shadow-md hover:border-primary/30 transition-all text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <c.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium leading-tight">{c.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.count}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
