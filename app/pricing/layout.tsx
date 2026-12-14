import { Metadata } from 'next';
import Layout from '@/components/Layout';

export const metadata: Metadata = {
  title: 'Pricing - NinhoTV | IPTV Subscription Plans',
  description: 'Choose your perfect IPTV plan. 1, 3, 6, or 12 month subscriptions and save up to 69% on the yearly plan. 33,000+ channels, 150,000+ movies, HD & 4K quality, 24/7 support.',
  keywords: 'IPTV pricing, IPTV subscription, NinhoTV plans, UK IPTV, streaming plans, IPTV service, monthly subscription',
  openGraph: {
    title: 'Pricing - NinhoTV',
    description: 'NinhoTV IPTV pricing - Choose your subscription plan with free trial and premium features.',
    url: 'https://ninhotv.com/pricing',
    siteName: 'NinhoTV'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing - NinhoTV',
    description: 'Choose your IPTV subscription plan - Free trial available.'
  }
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Layout>{children}</Layout>;
}
