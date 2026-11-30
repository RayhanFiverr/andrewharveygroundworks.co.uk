import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import FadeIn from '@/components/ui/FadeIn';

const METRICS = [
  { value: '1997', label: 'Established' },
  { value: '27+', label: 'Years Experience' },
  { value: '7 Days', label: 'Weekly Availability' },
];

export default function Introduction() {
  return (
    <section className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <FadeIn className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-0.5 bg-[#DF2626]" />
              About Andrew Harvey Limited
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#052334] leading-[1.15] tracking-tight font-heading mb-6">
              Over 27 Years of Excellence Across Cumbria &amp; the South Lakes
            </h2>
            <div className="space-y-4 text-[#1A1D20]/80 leading-relaxed text-base">
              <p>
                Andrew Harvey Limited was set up by Andrew and Clare Harvey in 1997. Over the last 27 years we have
                built up a great client base, some of whom we&apos;re still working with today. In 2019 we were joined
                by our son Mark, continuing our proud family-run tradition.
              </p>
              <p>
                We pride ourselves on our reputation, building long-lasting relationships with our clients alongside
                our modern and unique range of plant and equipment. From concept to completion you will see the
                reliability and exceptionally high standard of work we carry out.
              </p>
              <p>
                Based in Kendal, we cover all surrounding areas — in the South Lakes we work right the way up to
                Keswick, including Grasmere, Ambleside, Langdale, Coniston, Newby Bridge, Windermere, Cartmel,
                Grange-over-Sands, and across North Lancashire and North Yorkshire.
              </p>
            </div>

            {/* Key metrics strip */}
            <div className="grid grid-cols-3 gap-4 my-8 p-5 bg-white rounded-2xl border border-gray-200 shadow-sm">
              {METRICS.map((m) => (
                <div key={m.label} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#052334] font-heading">{m.value}</div>
                  <div className="text-xs font-semibold text-[#2B5672] uppercase tracking-wider mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {COMPANY.serviceAreas.slice(0, 10).map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 bg-white border border-gray-200 hover:border-[#DF2626]/40 text-[#052334] text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                >
                  <MapPin size={11} className="text-[#DF2626]" />
                  {area}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 bg-[#052334] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#DF2626] transition-colors"
            >
              Read More About Our Family Business
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>

          {/* Image Showcase with floating badge */}
          <FadeIn delay={0.12} className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 aspect-[4/4.3] bg-[#052334]">
              <Image
                src="/images/about-showcase.webp"
                alt="Andrew Harvey Limited project in Cumbria"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052334]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="inline-block bg-[#F1B129] text-[#052334] text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded mb-2">
                  Company No. {COMPANY.companyNumber}
                </div>
                <div className="text-white font-bold text-xl font-heading">
                  Andrew, Clare &amp; Mark Harvey
                </div>
                <div className="text-white/75 text-xs mt-1">
                  Kendal, Cumbria · Family-Owned &amp; Operated
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
