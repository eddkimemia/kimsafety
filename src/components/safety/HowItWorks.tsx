import { Search, ShoppingCart, Truck } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Browse & Search',
    description: 'Find safety equipment, PPE, and industrial supplies by category or search for specific products and brands.',
  },
  {
    icon: ShoppingCart,
    title: 'Order & Pay',
    description: 'Add items to your cart, request a quote for bulk orders, and pay securely via M-Pesa, card, or bank transfer.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'We deliver to your doorstep across all 47 counties in Kenya within 24-48 hours. Free delivery for orders above KSh 2,000.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-8 sm:py-12 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold">How It Works</h2>
          <p className="text-sm text-muted-foreground mt-1">Ordering from KimSafety is simple</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center rounded-xl border bg-card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <step.icon className="h-6 w-6" />
              </div>
              <div className="absolute -top-2 -left-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </div>
              <h3 className="font-semibold mb-1.5">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
