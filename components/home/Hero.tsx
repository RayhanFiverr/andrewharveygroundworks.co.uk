'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, ClipboardCheck, MapPin, Users, ShieldCheck } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';

const HIGHLIGHTS = [
  {
    icon: ClipboardCheck,
    title: 'FREE SITE VISIT & QUOTATION',
    subtitle: 'Book a convenient site visit and tailored quote with no obligation.',
  },
  {
    icon: MapPin,
    title: 'SURROUNDING AREAS COVERED',
    subtitle: 'Kendal, South Lakes up to Keswick, North Lancashire & North Yorkshire.',
  },
  {
    icon: Users,
    title: 'A FAMILY OWNED & OPERATED BUSINESS',
    subtitle: 'Established in 1997 by Andrew and Clare, joined by Mark in 2019.',
  },
];

export default function Hero() {
  return (
    <section className="relative bg-[#052334]">
      {/* Fixed-position background banner */}
      <div
        className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center overflow-hidden bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
      >
        {/* Balanced gradient overlay so the background photo stays vivid while text remains crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#052334]/55 via-[#052334]/40 to-[#052334]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,35,52,0.32)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.12),transparent_45%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full px-4 py-1.5 mb-7 text-xs font-bold uppercase tracking-widest shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#DF2626] animate-pulse" />
              Established {COMPANY.established} · Kendal, Cumbria
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight font-heading mb-6">
              Groundworks, Civil Engineering &amp;{' '}
              <span className="text-[#F1B129]">Landscaping</span> Contractors
            </h1>

            <div className="space-y-3 text-base sm:text-lg text-white/90 leading-relaxed mb-10 max-w-3xl mx-auto">
              <p>
                Welcome to Andrew Harvey Limited, set up in 1997 by Andrew and Clare, later joined by their son Mark in 2019.
              </p>
              <p className="text-white/75 text-sm sm:text-base">
                We pride ourselves on our outstanding reputation, reliability and exceptionally high standard of work.
                Whether you&apos;re an owner, architect, builder or main contractor — call now to book a free site visit!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#DF2626] text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-xl shadow-[#DF2626]/25 hover:-translate-y-0.5"
              >
                Book a Free Site Visit
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all hover:-translate-y-0.5"
              >
                Explore Our Services
              </Link>
            </div>

            {/* Interactive contact pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <a
                href={telLink(COMPANY.phone.andrew)}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#F1B129]/60 text-white px-4 py-2 rounded-full transition-all font-semibold"
              >
                <Phone size={14} className="text-[#F1B129]" />
                Andrew: {COMPANY.phone.andrew}
              </a>
              <a
                href={telLink(COMPANY.phone.mark)}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#F1B129]/60 text-white px-4 py-2 rounded-full transition-all font-semibold"
              >
                <Phone size={14} className="text-[#F1B129]" />
                Mark: {COMPANY.phone.mark}
              </a>
              <a
                href={telLink(COMPANY.phone.office)}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#F1B129]/60 text-white px-4 py-2 rounded-full transition-all font-semibold"
              >
                <ShieldCheck size={14} className="text-[#F1B129]" />
                Office: {COMPANY.phone.office}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modern Floating 3-Column Feature Strip */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 pb-8">
        <div className="bg-[#052334] border border-white/15 rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {HIGHLIGHTS.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="p-6 sm:p-7 flex items-start gap-4 hover:bg-white/[0.03] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DF2626] flex items-center justify-center shrink-0 shadow-md shadow-[#DF2626]/20">
                  <Icon size={21} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-[#F1B129] tracking-wider uppercase mb-1.5">
                    {title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
