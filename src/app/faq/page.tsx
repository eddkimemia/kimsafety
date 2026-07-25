import type { Metadata } from 'next';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'FAQ | KimSafety Kenya',
  description: 'Frequently asked questions about ordering from KimSafety Kenya — delivery, payments, bulk orders, returns, and more.',
};

const faqs = [
  { q: 'How do I place an order?', a: 'Browse our catalog, add items to your cart, proceed to checkout, enter your delivery details, and pay via M-Pesa, card, or bank transfer. For bulk orders, use the Request Quote option.' },
  { q: 'How long does delivery take?', a: 'Same-day delivery within Nairobi for orders placed before 4 PM. Countrywide delivery takes 24-48 hours depending on your location.' },
  { q: 'Is delivery free?', a: 'Free delivery on orders above KSh 2,000. A flat fee of KSh 250 applies to orders below this amount.' },
  { q: 'What payment methods do you accept?', a: 'We accept M-Pesa, Visa, Mastercard, and bank transfers. Corporate accounts can apply for invoice-based payment.' },
  { q: 'Do you offer bulk or wholesale pricing?', a: 'Yes! We offer competitive wholesale pricing for bulk orders. Use the Request Quote feature or contact us directly for a custom quote.' },
  { q: 'Are your products certified?', a: 'All our products meet relevant Kenyan and international safety standards. We source from certified manufacturers and provide quality assurance.' },
  { q: 'Can I cancel or change my order?', a: 'You can cancel within 1 hour of placing the order. Contact us via WhatsApp or phone for changes.' },
  { q: 'What is your return policy?', a: 'We accept returns of unopened, unused products within 14 days of delivery with a valid receipt. Custom orders cannot be returned.' },
  { q: 'Is my personal information secure?', a: 'Yes. We use SSL encryption and comply with Kenyan data protection laws. Your information is confidential.' },
  { q: 'Do you offer business accounts?', a: 'Yes, we offer business accounts with VAT invoices, credit terms for qualifying organisations, and dedicated account management. Contact us to set up your account.' },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-muted-foreground mb-8">Everything you need to know about ordering from KimSafety</p>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-sm font-medium text-left">{f.q}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
