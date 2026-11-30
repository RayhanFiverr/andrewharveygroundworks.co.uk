'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Check, ArrowRight, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FadeIn from '@/components/ui/FadeIn';
import FinalCTA from '@/components/home/FinalCTA';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';
import { Service } from '@/types';

interface ServicePageLayoutProps {
  service: Service;
  extraContent?: React.ReactNode;
}

export default function ServicePageLayout({ service, extraContent }: ServicePageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-[#052334] py-24 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/75 via-[#052334]/55 to-[#052334]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.1),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Services', href: '/services' },
              { label: service.title },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading mt-6 mb-5 tracking-tight">
              {service.title}
            </h1>
            <p className="text-white/75 text-lg max-w-2xl mb-8 leading-relaxed">{service.shortDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#DF2626] text-white px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DF2626]/20"
              >
                Request a Quote <ArrowRight size={16} />
              </Link>
              <a
                href={telLink(COMPANY.phone.office)}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white/20 transition-all"
              >
                <Phone size={16} />
                {COMPANY.phone.office}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
                  <span className="w-6 h-0.5 bg-[#DF2626]" />
                  Service Details
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#052334] font-heading mb-5 tracking-tight">
                  About Our {service.title} Service
                </h2>
                <p className="text-[#1A1D20]/75 leading-relaxed text-base">
                  {service.description}
                </p>
              </FadeIn>

              <FadeIn delay={0.08}>
                <h3 className="text-xl font-bold text-[#052334] font-heading mb-5">
                  What&apos;s Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature, i) => (
                    <FadeIn key={feature} delay={i * 0.04}>
                      <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 hover:border-[#DF2626]/30 hover:shadow-md transition-all duration-300">
                        <div className="w-6 h-6 bg-[#DF2626]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={14} className="text-[#DF2626]" />
                        </div>
                        <span className="text-sm text-[#1A1D20]/75 font-medium">{feature}</span>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </FadeIn>

              {extraContent}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <FadeIn delay={0.1}>
                {/* CTA box */}
                <div className="bg-[#052334] rounded-2xl p-7 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(241,177,41,0.15),transparent)]" />
                  <h3 className="font-bold text-lg font-heading mb-2 relative">Get a Free Site Visit</h3>
                  <p className="text-white/65 text-sm mb-6 leading-relaxed relative">
                    Contact us today to discuss your {service.title.toLowerCase()} requirements. We&apos;ll
                    arrange a free site visit and provide a no-obligation quote.
                  </p>
                  <Link
                    href="/contact"
                    className="block text-center bg-[#DF2626] text-white py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all relative shadow-lg shadow-[#DF2626]/20"
                  >
                    Request a Quote
                  </Link>
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                {/* Contact */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-bold text-[#052334] font-heading mb-4">Call Us Directly</h3>
                  <div className="space-y-3">
                    <a
                      href={telLink(COMPANY.phone.office)}
                      className="flex items-center gap-3 text-[#052334] font-semibold text-sm hover:text-[#DF2626] transition-colors p-2.5 rounded-lg hover:bg-[#F7F8FA]"
                    >
                      <div className="w-8 h-8 bg-[#DF2626]/10 rounded-lg flex items-center justify-center shrink-0">
                        <Phone size={14} className="text-[#DF2626]" />
                      </div>
                      {COMPANY.phone.office} (Office)
                    </a>
                    <a
                      href={telLink(COMPANY.phone.andrew)}
                      className="flex items-center gap-3 text-[#1A1D20]/70 text-sm hover:text-[#DF2626] transition-colors p-2.5 rounded-lg hover:bg-[#F7F8FA]"
                    >
                      <div className="w-8 h-8 bg-[#DF2626]/10 rounded-lg flex items-center justify-center shrink-0">
                        <Phone size={14} className="text-[#DF2626]" />
                      </div>
                      {COMPANY.phone.andrew} (Andrew)
                    </a>
                    <a
                      href={telLink(COMPANY.phone.mark)}
                      className="flex items-center gap-3 text-[#1A1D20]/70 text-sm hover:text-[#DF2626] transition-colors p-2.5 rounded-lg hover:bg-[#F7F8FA]"
                    >
                      <div className="w-8 h-8 bg-[#DF2626]/10 rounded-lg flex items-center justify-center shrink-0">
                        <Phone size={14} className="text-[#DF2626]" />
                      </div>
                      {COMPANY.phone.mark} (Mark)
                    </a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                {/* Other services */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-bold text-[#052334] font-heading mb-4">Other Services</h3>
                  <ul className="space-y-2">
                    {['Groundworks', 'Civil Engineering', 'Landscaping', 'Plant Hire']
                      .filter((s) => s.toLowerCase().replace(' ', '-') !== service.slug)
                      .map((s) => (
                        <li key={s}>
                          <Link
                            href={`/${s.toLowerCase().replace(' ', '-')}`}
                            className="flex items-center gap-2.5 text-sm text-[#1A1D20]/70 hover:text-[#DF2626] transition-colors p-2.5 rounded-lg hover:bg-[#F7F8FA] font-medium"
                          >
                            <ArrowRight size={13} className="text-[#DF2626]" />
                            {s}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
