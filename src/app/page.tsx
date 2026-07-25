'use client';

import { PromoBar } from '@/components/safety/PromoBar';
import { Hero } from '@/components/safety/Hero';
import { CategoryGrid } from '@/components/safety/CategoryGrid';
import { FeaturedProducts } from '@/components/safety/FeaturedProducts';
import { DealsSection } from '@/components/safety/DealsSection';
import { AboutSection } from '@/components/safety/AboutSection';
import { HowItWorks } from '@/components/safety/HowItWorks';
import { DeliverySection } from '@/components/safety/DeliverySection';
import { TrustSection } from '@/components/safety/TrustSection';
import { Testimonials } from '@/components/safety/Testimonials';

export default function Home() {
  return (
    <>
      <PromoBar />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <DealsSection />
      <AboutSection />
      <DeliverySection />
      <HowItWorks />
      <TrustSection />
      <Testimonials />
    </>
  );
}
