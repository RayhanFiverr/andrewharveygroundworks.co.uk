import type { Metadata } from 'next';
import { SERVICES } from '@/lib/constants';
import ServicePageLayout from '@/components/services/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Civil Engineering | Infrastructure & Structural Works, Cumbria',
  description:
    'Civil engineering solutions for complex residential, commercial, and infrastructure projects across Cumbria and the North West.',
};

export default function CivilEngineeringPage() {
  const service = SERVICES.find((s) => s.slug === 'civil-engineering')!;
  return <ServicePageLayout service={service} />;
}

