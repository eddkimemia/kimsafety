import type { Metadata } from 'next';
import { Truck, MapPin, Clock, Package } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Delivery Information | KimSafety Kenya',
  description: 'Learn about KimSafety delivery options, coverage across all 47 counties, delivery times, and free delivery on orders above KSh 2,000.',
};

export default function DeliveryInfoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Delivery Information</h1>
      <p className="text-sm text-muted-foreground mb-8">Fast, reliable delivery across all 47 counties</p>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Truck, title: 'Free Delivery 2K+', desc: 'Free delivery for orders above KSh 2,000. A flat KSh 250 fee applies below that.' },
            { icon: MapPin, title: 'Nationwide Coverage', desc: 'We deliver to all 47 counties in Kenya, including rural and remote areas.' },
            { icon: Clock, title: 'Delivery Times', desc: 'Same-day in Nairobi (order before 4PM). 24-48 hours for other regions.' },
            { icon: Package, title: 'Tracking', desc: 'Receive an order confirmation with tracking number via SMS and email.' },
          ].map((f) => (
            <div key={f.title} className="flex gap-3 rounded-xl border bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><f.icon className="h-5 w-5" /></div>
              <div><h3 className="font-semibold text-sm">{f.title}</h3><p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p></div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border bg-card p-6 text-sm space-y-3 text-muted-foreground">
          <h2 className="font-semibold text-foreground">Delivery Zones & Times</h2>
          <p><strong>Nairobi & Mombasa:</strong> Same-day delivery for orders placed before 4 PM. Next-day for evening orders.</p>
          <p><strong>Major towns (Kisumu, Eldoret, Nakuru, Nyeri, Thika):</strong> Next-day delivery.</p>
          <p><strong>Other counties:</strong> 24-48 hours delivery via our logistics partners.</p>
          <p><strong>Remote areas:</strong> 48-72 hours. We serve all 47 counties — contact us for specific locations.</p>
        </div>
      </div>
    </div>
  );
}
