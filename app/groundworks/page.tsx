import type { Metadata } from 'next';
import { SERVICES } from '@/lib/constants';
import ServicePageLayout from '@/components/services/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Groundworks | Foundations, Drainage & Excavation, Cumbria',
  description:
    'Professional groundworks services including site clearance, excavation, foundations, drainage, and structural concreting across Cumbria.',
};

export default function GroundworksPage() {
  const service = SERVICES.find((s) => s.slug === 'groundworks')!;
  return <ServicePageLayout service={service} />;
}

