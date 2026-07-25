import type { Metadata } from 'next';
import { ShieldCheck, BadgeCheck, Users, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About KimSafety Kenya | Trusted Safety Equipment Partner',
  description: 'Learn about KimSafety Kenya — a leading online supplier of PPE, workplace safety products, and industrial safety equipment serving all 47 counties.',
};

const values = [
  { icon: ShieldCheck, title: 'Certified Quality', desc: 'All products meet international safety standards. We source from trusted, certified manufacturers.' },
  { icon: BadgeCheck, title: 'Genuine Products', desc: 'We guarantee 100% authentic safety equipment from reputable global and local brands.' },
  { icon: Users, title: 'Expert Team', desc: 'Our team of safety professionals provides expert advice on product selection and workplace safety.' },
  { icon: Heart, title: 'Safety First', desc: 'We are committed to helping businesses and individuals create safer work environments.' },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">About KimSafety</h1>
      <p className="text-sm text-muted-foreground mb-8">Your trusted safety equipment partner since 2024</p>
      <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          KimSafety is a leading online supplier of personal protective equipment (PPE), workplace safety products, 
          industrial safety equipment, and emergency response solutions in Kenya. We are committed to making 
          workplace safety accessible to every Kenyan organisation and individual.
        </p>
        <p>
          Our platform offers a wide range of safety helmets, protective gloves, fire safety equipment, first aid 
          supplies, road safety products, and industrial safety solutions. We serve businesses, government agencies, 
          healthcare facilities, construction companies, and individuals across all 47 counties with fast and reliable delivery.
        </p>
        <p>
          We accept M-Pesa, Visa, and Mastercard payments, and offer free delivery on orders above KSh 2,000. 
          Our team of safety professionals ensures you get the right products for your specific needs.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        {values.map((v) => (
          <div key={v.title} className="flex gap-3 rounded-xl border bg-card p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><v.icon className="h-5 w-5" /></div>
            <div><h3 className="font-semibold text-sm">{v.title}</h3><p className="text-xs text-muted-foreground mt-0.5">{v.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
