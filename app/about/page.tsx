import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Users, Award, Wrench, ArrowRight, Calendar, Shield, MapPin } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FadeIn from '@/components/ui/FadeIn';
import FinalCTA from '@/components/home/FinalCTA';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us | Established 1997, Kendal, Cumbria',
  description:
    'Learn about Andrew Harvey Groundworks — a family-run contractor established in 1997 by Andrew, Clare and Mark Harvey, based in Kendal, Cumbria.',
};

const values = [
  { icon: Users, title: 'Family-Run', text: 'Run by Andrew, Clare, and Mark Harvey — a team that takes personal pride in every project.' },
  { icon: Award, title: 'Qualified Team', text: 'All operators are NPORS qualified and First Aid trained. We work safely and professionally.' },
  { icon: Wrench, title: 'Modern Equipment', text: 'Our fleet includes specialist machinery with tiltrotators and GPS machine guidance systems.' },
  { icon: Check, title: 'All Sectors', text: 'Residential, commercial, agricultural, and equine projects — we do it all.' },
];

const timeline = [
  { year: '1997', title: 'Founded by Andrew & Clare Harvey', desc: 'Set up as a family groundworks contractor in Kendal, Cumbria.' },
  { year: '2000s', title: 'Growing reputation across Cumbria', desc: 'Expanded services to civil engineering and landscaping, building a loyal client base.' },
  { year: '2019', title: 'Mark Harvey joins the team', desc: 'Son Mark joined the business, bringing fresh expertise and continuing the family tradition.' },
  { year: 'Today', title: '27+ years of excellence', desc: 'Serving residential, commercial, agricultural and equine clients with modern specialist machinery.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero with background image */}
      <div className="relative bg-[#052334] py-24 overflow-hidden">
        <Image
          src="/images/about-showcase.webp"
          alt="Andrew Harvey Groundworks team at work"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/75 via-[#052334]/55 to-[#052334]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.1),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading mt-6 mb-5 tracking-tight">
            About Andrew Harvey Groundworks
          </h1>
          <p className="text-white/75 text-lg max-w-2xl leading-relaxed">
            A family-run groundworks and civil engineering contractor based in Kendal, Cumbria — established in 1997.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#DF2626] text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DF2626]/20"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {[
              { icon: Calendar, value: '1997', label: 'Established' },
              { icon: Users, value: '3', label: 'Family Members' },
              { icon: Shield, value: 'NPORS', label: 'Qualified' },
              { icon: MapPin, value: '13+', label: 'Areas Covered' },
            ].map(({ icon: Icon, value, label }) => (
              <FadeIn key={label} className="py-7 px-6 text-center">
                <Icon size={20} className="text-[#DF2626] mx-auto mb-2" />
                <div className="text-2xl font-extrabold text-[#052334] font-heading">{value}</div>
                <div className="text-xs font-semibold text-[#2B5672] uppercase tracking-wider mt-0.5">{label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Story */}
            <FadeIn className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-6 h-0.5 bg-[#DF2626]" />
                Our Story
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] font-heading mb-6 tracking-tight leading-[1.15]">
                Building Cumbria Since 1997
              </h2>
              <div className="space-y-5 text-[#1A1D20]/75 leading-relaxed text-base">
                <p>
                  Andrew Harvey Groundworks (Andrew Harvey Ltd) was founded in 1997 by Andrew Harvey,
                  who built the business from the ground up with a commitment to quality, reliability,
                  and professional service.
                </p>
                <p>
                  Today, the business is run by Andrew, Clare, and Mark Harvey — a close family team
                  that brings personal dedication to every project. This family-run ethos means our
                  clients always deal with people who care deeply about the quality of their work.
                </p>
                <p>
                  Based in Kendal, Cumbria, we serve clients across a wide region including the South
                  Lakes, North Lancashire, and North Yorkshire. Our experience spans residential, commercial,
                  agricultural, and equine sectors — from small house extensions and new builds through
                  to large-scale site preparations and civil engineering projects.
                </p>
                <p>
                  Our team operates a modern fleet of specialist machinery equipped with advanced technology,
                  including tiltrotators and machine guidance (GPS) systems. All of our operators are
                  NPORS qualified and First Aid trained, ensuring professional, safe delivery on every site.
                </p>
              </div>
            </FadeIn>

            {/* Image & credentials */}
            <FadeIn delay={0.12} className="lg:col-span-5 space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 aspect-[4/3.5] bg-[#052334]">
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

              <div className="bg-white rounded-2xl p-7 border border-[#E5E7EB]">
                <h3 className="font-bold text-[#052334] font-heading text-lg mb-5">Company at a Glance</h3>
                <dl className="space-y-3.5">
                  {[
                    { label: 'Founded', value: '1997' },
                    { label: 'Company Name', value: 'Andrew Harvey Ltd' },
                    { label: 'Principals', value: 'Andrew, Clare & Mark Harvey' },
                    { label: 'Based', value: 'Kendal, Cumbria' },
                    { label: 'Service Area', value: 'Cumbria, South Lakes, N. Lancs, N. Yorks' },
                    { label: 'Sectors', value: 'Residential, Commercial, Agricultural, Equine' },
                    { label: 'Qualifications', value: 'NPORS & First Aid trained' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-4 pb-3.5 border-b border-[#F7F8FA] last:border-0 last:pb-0">
                      <dt className="text-xs text-[#1A1D20]/50 w-32 shrink-0 uppercase tracking-wide font-medium">{label}</dt>
                      <dd className="text-sm font-semibold text-[#1A1D20]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20 lg:py-24 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3 justify-center">
                <span className="w-6 h-0.5 bg-[#DF2626]" />
                Our Journey
                <span className="w-6 h-0.5 bg-[#DF2626]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] font-heading tracking-tight">
                From 1997 to Today
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.08}>
                <div className="relative bg-[#F7F8FA] rounded-2xl p-6 border border-gray-200 hover:border-[#DF2626]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="inline-block bg-[#DF2626] text-white text-xs font-extrabold px-3 py-1.5 rounded-full mb-4">
                    {item.year}
                  </div>
                  <h3 className="font-bold text-[#052334] text-base font-heading mb-2">{item.title}</h3>
                  <p className="text-sm text-[#1A1D20]/65 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3 justify-center">
                <span className="w-6 h-0.5 bg-[#DF2626]" />
                Our Values
                <span className="w-6 h-0.5 bg-[#DF2626]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] font-heading tracking-tight">
                What Sets Us Apart
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, text }, index) => (
              <FadeIn key={title} delay={index * 0.08}>
                <div className="bg-white rounded-2xl p-7 border border-gray-200 hover:border-[#DF2626]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full text-center">
                  <div className="w-14 h-14 bg-[#052334] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-md">
                    <Icon size={24} className="text-[#F1B129]" />
                  </div>
                  <h4 className="font-bold text-[#052334] text-base font-heading mb-2">{title}</h4>
                  <p className="text-sm text-[#1A1D20]/65 leading-relaxed">{text}</p>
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
