import type { Metadata } from 'next';
import { SERVICES } from '@/lib/constants';
import ServicePageLayout from '@/components/services/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Plant Hire | Operated Plant & Machinery Hire, Cumbria',
  description:
    'Operated plant hire with NPORS-qualified operators and modern machinery including tiltrotators and GPS guidance systems across Cumbria.',
};

export default function PlantHirePage() {
  const service = SERVICES.find((s) => s.slug === 'plant-hire')!;
  return <ServicePageLayout service={service} />;
}

