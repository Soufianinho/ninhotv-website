import Pricing from '@/components/Pricing';

// The /pricing page reuses the home-page pricing section so prices,
// device multipliers and savings badges can never drift apart.
export default function PricingPage() {
  return (
    <div className="pt-16">
      <Pricing />
    </div>
  );
}
