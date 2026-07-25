'use client';

import { Star } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Wanjiku Muthoni',
    location: 'Nairobi',
    rating: 5,
    text: 'KimSafety has been a lifesaver for our construction site! We order all our PPE regularly and delivery is always on time. The quality is excellent.',
  },
  {
    name: 'Ochieng Odhiambo',
    location: 'Kisumu',
    rating: 5,
    text: 'Very impressed with the service and product quality. Our factory now gets all safety equipment from KimSafety. Highly recommend to any business in Kenya!',
  },
  {
    name: 'Fatuma Hassan',
    location: 'Mombasa',
    rating: 4,
    text: 'Great selection of safety products and easy to use website. The M-Pesa payment is seamless. Will definitely order again from KimSafety.',
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
  return (
    <div className="flex flex-col rounded-xl border bg-card p-5 sm:p-6 h-full">
      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= testimonial.rating
                ? 'fill-yellow-500 text-yellow-500'
                : 'fill-muted text-muted'
            }`}
          />
        ))}
      </div>

      {/* Review */}
      <p className="text-sm leading-relaxed text-foreground/80 flex-1 mb-4">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-3 border-t">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
            {testimonial.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.location}, Kenya</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-8 sm:py-12 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold">What Our Customers Say</h2>
          <p className="text-sm text-muted-foreground mt-1">Trusted by thousands across Kenya</p>
        </div>

        {/* Mobile: Carousel */}
        <div className="sm:hidden">
          <Carousel opts={{ align: 'start' }} className="w-full">
            <CarouselContent className="-ml-4">
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="pl-4 basis-[85%]">
                  <TestimonialCard testimonial={t} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}