'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { ProductGrid } from '@/components/safety/ProductGrid';
import type { Product } from '@/lib/types';

const healthConcerns: Record<string, { title: string; desc: string; keywords: string; image?: string }> = {
  'arthritis-joint-pain': { title: 'Arthritis & Joint Pain', desc: 'Find pain relief and anti-inflammatory medications for arthritis, joint pain, and muscle aches.', keywords: 'arthritis,inflammation,joint pain,piroxicam,diclofenac,ibuprofen' },
  'diabetes': { title: 'Diabetes Care', desc: 'Blood glucose monitors, test strips, and diabetes medications for type 1 and type 2 diabetes management.', keywords: 'diabetes,metformin,gliclazide,glucometer,glucose,sugar' },
  'allergies-hayfever': { title: 'Allergies & Hay Fever', desc: 'Antihistamines, nasal sprays, and eye drops for allergy relief.', keywords: 'allergy,antihistamine,cetirizine,hayfever,sneezing,itchy' },
  'cough-cold-flu': { title: 'Cough, Cold & Flu', desc: 'Cough syrups, decongestants, lozenges, and cold remedies for fast relief.', keywords: 'cough,cold,flu,syrup,decongestant,sore throat' },
  'digestive-health': { title: 'Digestive Health', desc: 'Antacids, probiotics, acid reflux relief, and constipation remedies.', keywords: 'digestive,stomach,acid reflux,heartburn,probiotic,antacid' },
  'skin-care': { title: 'Skin Care & Conditions', desc: 'Dermatological products for acne, eczema, fungal infections, and daily skincare.', keywords: 'skin,acne,eczema,cream,antifungal,moisturizer,sunscreen' },
  'blood-pressure': { title: 'Blood Pressure & Heart Health', desc: 'Blood pressure monitors, heart health supplements, and related medications.', keywords: 'blood pressure,hypertension,monitor,heart' },
  'pain-fever': { title: 'Pain & Fever', desc: 'Painkillers, fever reducers, and anti-inflammatory medicines for all types of pain.', keywords: 'pain,fever,headache,paracetamol,ibuprofen,painkiller' },
  'baby-mother': { title: 'Baby & Mother Care', desc: 'Prenatal vitamins, baby care products, and maternal health essentials.', keywords: 'baby,mother,pregnancy,prenatal,baby care,teething' },
  'sexual-health': { title: 'Sexual & Reproductive Health', desc: 'Family planning, contraceptives, and reproductive health products.', keywords: 'contraception,condoms,sexual,reproductive,family planning' },
};

function useProductSearch(keywords: string) {
  const terms = keywords.split(',').map(k => k.trim()).filter(Boolean);

  return useQuery<Product[]>({
    queryKey: ['products', 'health', keywords],
    queryFn: async () => {
      const results = await Promise.all(
        terms.map(term =>
          fetch(`/api/products?search=${encodeURIComponent(term)}&limit=10`).then(r => r.json())
        )
      );
      const merged = results.flatMap(r => r.products || []);
      const seen = new Set<string>();
      return merged.filter(p => {
        if (seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
    },
    enabled: terms.length > 0,
  });
}

export default function HealthConcernPage() {
  const params = useParams();
  const slug = params.slug as string;
  const concern = healthConcerns[slug];

  const { data: products, isLoading } = useProductSearch(concern?.keywords || '');

  if (!concern) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">Health concern not found</p>
        <Link href="/" className="text-primary font-medium hover:underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">{concern.title}</h1>
        <p className="text-sm text-muted-foreground mt-1">{concern.desc}</p>
      </div>
      <ProductGrid products={products || []} isLoading={isLoading} />
    </div>
  );
}
