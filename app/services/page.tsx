import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone } from 'lucide-react';
import { SERVICES, COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FadeIn from '@/components/ui/FadeIn';
import FinalCTA from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'Our Services | Groundworks, Civil Engineering, Landscaping & Plant Hire',
  description:
    'Andrew Harvey Groundworks offers professional groundworks, civil engineering, landscaping, and operated plant hire across Cumbria and surrounding regions.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-[#052334] py-24 overflow-hidden">
        <Image
          src="/images/groundworks-hero.webp"
          alt="Andrew Harvey Groundworks services"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/75 via-[#052334]/55 to-[#052334]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.1),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Services' }]} />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading mt-6 mb-5 tracking-tight">
            Our Services
          </h1>
          <p className="text-white/75 text-lg max-w-2xl leading-relaxed">
            Professional groundworks, civil engineering, landscaping, and plant hire services across Cumbria.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#DF2626] text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DF2626]/20"
            >
              Request a Quote <ArrowRight size={16} />
            </Link>
            <a
              href={telLink(COMPANY.phone.office)}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all"
            >
              <Phone size={16} />
              {COMPANY.phone.office}
            </a>
          </div>
        </div>
      </div>

      {/* Services grid */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3 justify-center">
              <span className="w-6 h-0.5 bg-[#DF2626]" />
              What We Do
              <span className="w-6 h-0.5 bg-[#DF2626]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] font-heading tracking-tight">
              Our Specialist Services
            </h2>
            <p className="text-[#1A1D20]/65 text-base mt-3 max-w-2xl mx-auto">
              From residential extensions to large-scale civil engineering — we deliver every project with precision and pride.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, index) => (
              <FadeIn key={service.id} delay={index * 0.08}>
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#DF2626]/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  <div className="h-64 relative overflow-hidden bg-[#052334]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#052334]/90 via-[#052334]/20 to-transparent" />

                    {/* Number badge */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-sm font-bold">
                      0{index + 1}
                    </div>

                    <div className="absolute bottom-5 left-6 right-6">
                      <span className="inline-block w-8 h-1 bg-[#F1B129] mb-2.5 rounded-full group-hover:w-12 transition-all duration-300" />
                      <h2 className="text-2xl font-bold text-white font-heading">{service.title}</h2>
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <p className="text-[#1A1D20]/70 leading-relaxed mb-6">{service.description}</p>
                    <ul className="space-y-2.5 mb-7 flex-1">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-[#1A1D20]/70">
                          <span className="w-1.5 h-1.5 bg-[#DF2626] rounded-full shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/${service.slug}`}
                      className="group/btn inline-flex items-center gap-2 bg-[#052334] text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-[#DF2626] transition-all w-fit"
                    >
                      Learn More <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                  {/* Bottom hover bar */}
                  <div className="h-1 w-0 bg-[#DF2626] group-hover:w-full transition-all duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
