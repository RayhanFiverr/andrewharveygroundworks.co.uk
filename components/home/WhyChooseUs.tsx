import { CheckCircle2, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';
import FadeIn from '@/components/ui/FadeIn';

const WHY_CHOOSE_POINTS = [
  'Honest and Dependable',
  'Experienced and Passionate',
  'Customer Service',
  'Clear Communication',
  'Loyal And Regular Repeat Client Base',
  'Available 7 Days A Week',
  'High-Quality Work and Attention To Detail',
  'Modern Plant And Machinery',
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative bg-[#052334] py-20 lg:py-24 text-white overflow-hidden bg-cover bg-center bg-no-repeat md:bg-fixed"
      style={{ backgroundImage: "url('/images/plant-hire-hero.webp')" }}
    >
      {/* Balanced overlay so the background photo is visible while keeping text crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/80 via-[#052334]/65 to-[#052334]/75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(223,38,38,0.12),transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Checklist */}
          <FadeIn className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[#F1B129] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-0.5 bg-[#F1B129]" />
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading mb-8">
              Why Choose Andrew Harvey Limited?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 bg-[#052334]/60 backdrop-blur-md hover:bg-[#052334]/80 border border-white/15 hover:border-[#F1B129]/50 rounded-xl px-4 py-3.5 transition-all"
                >
                  <CheckCircle2 size={18} className="text-[#F1B129] shrink-0" />
                  <span className="text-sm font-semibold text-white">{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Available 7 Days a Week Callout Card */}
          <FadeIn delay={0.12} className="lg:col-span-5">
            <div className="bg-[#052334]/80 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
              <span className="inline-block bg-[#DF2626] text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-md mb-5">
                Available 7 Days A Week
              </span>
              <h3 className="text-2xl font-extrabold text-white font-heading mb-4 leading-snug">
                Flexible Scheduling to Keep Your Project on Track
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-7">
                We have a flexible approach to our work and schedule, meaning we&apos;re available 7 days a week to keep your
                project on track. From consultation to carrying out the project, we&apos;re available when you are.
              </p>
              <a
                href={telLink(COMPANY.phone.andrew)}
                className="inline-flex items-center justify-center gap-2.5 w-full bg-[#F1B129] text-[#052334] px-6 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider hover:bg-white transition-all shadow-lg"
              >
                <Phone size={17} />
                Call Us: {COMPANY.phone.andrew}
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
