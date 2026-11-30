import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';
import FadeIn from '@/components/ui/FadeIn';

export default function FinalCTA() {
  return (
    <section className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#052334] via-[#09324A] to-[#2B5672] p-8 sm:p-14 text-center text-white shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.16),transparent_45%)]" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-block bg-[#DF2626] text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-md mb-5">
                Contact Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading mb-5 leading-tight">
                Call Andrew Harvey Limited for All Your Groundwork &amp; Civil Engineering Needs in Kendal, Cumbria Today
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-9">
                Andrew Harvey Ltd are an established name you can trust for groundworks, civil engineering, hard landscaping, concreting, excavation, drainage and so much more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-[#DF2626] text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-lg"
                >
                  Request a Free Quote
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={telLink(COMPANY.phone.office)}
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#052334] px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#F1B129] transition-colors"
                >
                  <Phone size={17} />
                  Tel: {COMPANY.phone.office}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
