'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FileText, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { openWhatsApp } from '@/lib/whatsapp';
import { useSafetyStore } from '@/store/safety-store';

const HERO_IMAGES = ['/hero1y.jpg', '/hero2y.jpg', '/hero3y.jpg', '/hero4y.jpg', '/hero5y.jpg', '/hero6y.jpg'];

export function Hero() {
  const router = useRouter();
  const cart = useSafetyStore((s) => s.cart);
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % HERO_IMAGES.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_IMAGES[current]}
              alt="KimSafety"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white/80 mb-4">
              Kenya&apos;s Trusted Safety Equipment Partner
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4"
          >
            Your Trusted{' '}
            <span className="text-orange-300">Safety Equipment</span> Partner in Kenya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-lg sm:text-xl text-white/80 mb-8 max-w-lg"
          >
            Quality PPE and workplace safety products delivered across all 47 counties
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex flex-wrap gap-3"
          >
            <Button
              size="lg"
              onClick={() => router.push('/')}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 h-12 text-base"
            >
              Shop Now
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              onClick={() => router.push('/request-quote')}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 h-12 text-base"
            >
              <FileText className="mr-2 h-4 w-4" />
              Request Quote
            </Button>
            <Button
              size="lg"
              onClick={() =>
                openWhatsApp(
                  cart.length > 0
                    ? undefined
                    : 'Hello KimSafety! I would like to make an order.'
                )
              }
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 h-12 text-base"
            >
              <WhatsAppIcon className="mr-2 h-4 w-4" />
              Order via WhatsApp
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70"
          >
            <span className="flex items-center gap-1.5">
              <span className="font-semibold text-white">10,000+</span> Products
            </span>
            <span className="text-white/30">&bull;</span>
            <span className="flex items-center gap-1.5">
              Certified Quality
            </span>
            <span className="text-white/30">&bull;</span>
            <span className="flex items-center gap-1.5">
              Free Delivery
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
