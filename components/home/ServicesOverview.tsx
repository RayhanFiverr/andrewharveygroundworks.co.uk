import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import FadeIn from '@/components/ui/FadeIn';

export default function ServicesOverview() {
  return (
    <section className="bg-white py-20 lg:py-24 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-0.5 bg-[#DF2626]" />
              What We Do
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] tracking-tight font-heading">
              Our Specialist Services
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-[#052334] font-bold text-xs uppercase tracking-wider hover:text-[#DF2626] transition-colors whitespace-nowrap"
          >
            View All Services
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.08}>
              <Link
                href={`/${service.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-[#F7F8FA] border border-gray-200 hover:border-[#DF2626]/40 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                <div className="h-56 relative overflow-hidden bg-[#052334]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052334]/95 via-[#052334]/25 to-transparent" />

                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-xs font-bold">
                    0{index + 1}
                  </div>

                  <div className="absolute bottom-4 left-5 right-4">
                    <span className="inline-block w-8 h-1 bg-[#F1B129] mb-2 rounded-full group-hover:w-12 transition-all duration-300" />
                    <h3 className="text-white font-bold text-lg font-heading leading-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-[#1A1D20]/75 leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#DF2626] text-xs font-bold uppercase tracking-wider group-hover:gap-2.5 transition-all">
                    Learn More <ArrowRight size={14} />
                  </span>
                </div>

                {/* Bottom hover bar */}
                <div className="h-1 w-0 bg-[#DF2626] group-hover:w-full transition-all duration-300" />
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
