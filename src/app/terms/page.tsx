import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | KimSafety Kenya',
  description: 'Terms and conditions for using KimSafety Kenya online safety equipment store.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Terms & Conditions</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: January 2025</p>
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>By using KimSafety Kenya website and services, you agree to these terms. Please read them carefully.</p>
        <h2 className="font-semibold text-foreground">Product Disclaimer</h2>
        <p>Product information on this site is for reference only. Always refer to product manuals and safety data sheets for proper usage instructions.</p>
        <h2 className="font-semibold text-foreground">Pricing & Availability</h2>
        <p>Prices are subject to change without notice. We strive to keep all product information accurate but cannot guarantee availability of all items at all times.</p>
        <h2 className="font-semibold text-foreground">Privacy</h2>
        <p>We protect your personal information in accordance with Kenyan data protection laws. We do not share your data with third parties without your consent.</p>
        <h2 className="font-semibold text-foreground">Limitation of Liability</h2>
        <p>KimSafety shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
        <h2 className="font-semibold text-foreground">Contact</h2>
        <p>For questions about these terms, contact us at info@kimsafety.co.ke or +254 700 123 456.</p>
      </div>
    </div>
  );
}
