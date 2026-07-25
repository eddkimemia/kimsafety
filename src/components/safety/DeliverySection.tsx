import Image from 'next/image';
import { Truck, MapPin, Clock, ShieldCheck } from 'lucide-react';

const features = [
  { icon: Truck, title: 'Free Delivery 2K+', description: 'Free shipping on orders above KSh 2,000' },
  { icon: MapPin, title: 'All 47 Counties', description: 'We deliver to every corner of Kenya' },
  { icon: Clock, title: '24-48 Hours', description: 'Fast delivery to your doorstep' },
  { icon: ShieldCheck, title: 'Certified Quality', description: 'Genuine safety products from trusted brands' },
];

export function DeliverySection() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
            <Image
              src="/deliveryy.jpg"
              alt="KimSafety delivery in Kenya"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              Fast & Reliable Delivery Across Kenya
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              We deliver safety equipment and PPE to your doorstep in all 47 counties. 
              Whether you&apos;re in Nairobi, Mombasa, Kisumu, or rural Kenya, we&apos;ve got you covered.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{f.title}</p>
                    <p className="text-xs text-muted-foreground">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
