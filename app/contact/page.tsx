import type { Metadata } from 'next';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FadeIn from '@/components/ui/FadeIn';
import QuoteForm from '@/components/forms/QuoteForm';
import { COMPANY } from '@/lib/constants';
import { telLink, mailLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact Us | Request a Quote | Andrew Harvey Groundworks',
  description:
    'Contact Andrew Harvey Groundworks for a free, no-obligation quote. Call 01539 722128 or fill in our online enquiry form.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-[#052334] py-24 overflow-hidden">
        <Image
          src="/images/hero-bg.webp"
          alt="Contact Andrew Harvey Groundworks"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/75 via-[#052334]/55 to-[#052334]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.1),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact' }]} />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading mt-6 mb-5 tracking-tight">
            Request a Quote
          </h1>
          <p className="text-white/75 text-lg max-w-2xl leading-relaxed">
            Get in touch to discuss your project. We&apos;ll provide a free, no-obligation quote.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={telLink(COMPANY.phone.office)}
              className="inline-flex items-center gap-2 bg-[#DF2626] text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DF2626]/20"
            >
              <Phone size={16} />
              Call Now: {COMPANY.phone.office}
            </a>
            <a
              href={mailLink(COMPANY.email)}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all"
            >
              <Mail size={16} />
              Email Us
            </a>
          </div>
        </div>
      </div>

      {/* Contact section */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact info */}
            <div className="lg:col-span-5 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
                  <span className="w-6 h-0.5 bg-[#DF2626]" />
                  Contact Details
                </div>
                <h2 className="text-2xl font-extrabold text-[#052334] font-heading mb-6 tracking-tight">
                  Get in Touch
                </h2>
              </FadeIn>

              <FadeIn delay={0.08}>
                <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#052334] rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      <Phone size={18} className="text-[#F1B129]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1A1D20]/50 uppercase tracking-wide font-medium mb-2">Telephone</p>
                      <div className="space-y-1.5">
                        <a
                          href={telLink(COMPANY.phone.office)}
                          className="flex flex-wrap items-center gap-x-2 font-bold text-[#052334] hover:text-[#DF2626] transition-colors text-sm whitespace-nowrap"
                        >
                          <span>{COMPANY.phone.office}</span>
                          <span className="text-xs font-medium text-[#1A1D20]/50">(Office)</span>
                        </a>
                        <a
                          href={telLink(COMPANY.phone.andrew)}
                          className="flex flex-wrap items-center gap-x-2 text-sm text-[#1A1D20]/75 hover:text-[#DF2626] transition-colors whitespace-nowrap"
                        >
                          <span className="font-semibold text-[#052334]">{COMPANY.phone.andrew}</span>
                          <span className="text-xs text-[#1A1D20]/50">(Andrew)</span>
                        </a>
                        <a
                          href={telLink(COMPANY.phone.mark)}
                          className="flex flex-wrap items-center gap-x-2 text-sm text-[#1A1D20]/75 hover:text-[#DF2626] transition-colors whitespace-nowrap"
                        >
                          <span className="font-semibold text-[#052334]">{COMPANY.phone.mark}</span>
                          <span className="text-xs text-[#1A1D20]/50">(Mark)</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 pt-5 border-t border-gray-100">
                    <div className="w-10 h-10 bg-[#052334] rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      <Mail size={18} className="text-[#F1B129]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1A1D20]/50 uppercase tracking-wide font-medium mb-1.5">Email</p>
                      <a
                        href={mailLink(COMPANY.email)}
                        className="block text-[13px] sm:text-sm font-bold text-[#052334] hover:text-[#DF2626] transition-colors break-words"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4 pt-5 border-t border-gray-100">
                    <div className="w-10 h-10 bg-[#052334] rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      <MapPin size={18} className="text-[#F1B129]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1A1D20]/50 uppercase tracking-wide font-medium mb-1.5">Address</p>
                      <address className="not-italic text-sm text-[#1A1D20]/75 leading-relaxed space-y-0.5">
                        <div>{COMPANY.address.street}</div>
                        <div>{COMPANY.address.town}</div>
                        <div>{COMPANY.address.county}</div>
                        <div className="font-semibold text-[#052334]">{COMPANY.address.postcode}</div>
                      </address>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4 pt-5 border-t border-gray-100">
                    <div className="w-10 h-10 bg-[#052334] rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      <Clock size={18} className="text-[#F1B129]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1A1D20]/50 uppercase tracking-wide font-medium mb-1.5">Hours</p>
                      <div className="text-sm text-[#1A1D20]/75 leading-relaxed space-y-1">
                        <div className="whitespace-nowrap">{COMPANY.hours.weekdays}</div>
                        <div className="whitespace-nowrap">{COMPANY.hours.sunday}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Service areas */}
              <FadeIn delay={0.12}>
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-4">
                    <MapPin size={12} />
                    Areas We Cover
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {COMPANY.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="inline-flex items-center gap-1.5 bg-[#F7F8FA] text-[#1A1D20]/65 text-xs font-medium px-3 py-1.5 rounded-full border border-gray-200 hover:border-[#DF2626]/30 transition-colors"
                      >
                        <MapPin size={10} className="text-[#DF2626]" />
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Quick CTA */}
              <FadeIn delay={0.15}>
                <div className="bg-[#052334] rounded-2xl p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(241,177,41,0.15),transparent)]" />
                  <h3 className="font-bold text-lg font-heading mb-2 relative">Prefer to Call?</h3>
                  <p className="text-white/65 text-sm mb-4 leading-relaxed relative">
                    Available 7 days a week. Call us directly for a faster response.
                  </p>
                  <a
                    href={telLink(COMPANY.phone.office)}
                    className="group inline-flex items-center gap-2 bg-[#DF2626] text-white px-5 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#052334] transition-all relative shadow-lg shadow-[#DF2626]/20 w-full justify-center"
                  >
                    <Phone size={15} />
                    {COMPANY.phone.office}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-10 border border-gray-200 shadow-sm">
                <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
                  <span className="w-6 h-0.5 bg-[#DF2626]" />
                  Online Enquiry
                </div>
                <h2 className="text-2xl font-extrabold text-[#052334] font-heading mb-2 tracking-tight">
                  Send Us an Enquiry
                </h2>
                <p className="text-[#1A1D20]/60 text-sm mb-8">
                  Fill in the form below and we&apos;ll get back to you as soon as possible.
                </p>
                <QuoteForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
