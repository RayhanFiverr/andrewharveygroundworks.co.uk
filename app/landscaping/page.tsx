import type { Metadata } from 'next';
import { SERVICES } from '@/lib/constants';
import ServicePageLayout from '@/components/services/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Landscaping | Hard & Soft Landscaping, Cumbria',
  description:
    'Professional hard and soft landscaping services across Cumbria and the South Lakes. Patios, driveways, drainage, equine facilities and more.',
};

export default function LandscapingPage() {
  const service = SERVICES.find((s) => s.slug === 'landscaping')!;
  return <ServicePageLayout service={service} />;
}

