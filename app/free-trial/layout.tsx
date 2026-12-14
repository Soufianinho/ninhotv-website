import { Metadata } from 'next';
import Layout from '@/components/Layout';

export const metadata: Metadata = {
  title: 'Free 24-Hour Trial - NinhoTV',
  description: 'Try NinhoTV free for 24 hours. Pick your device and app, and get your trial access on WhatsApp in minutes. No card required.',
};

export default function FreeTrialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Layout>{children}</Layout>;
}
